#!/usr/bin/env python3
"""Build password-encrypted Miwa gallery. No plaintext images or passphrase in public output.

Usage:
  python tools/build_miwa_gallery.py --source /private/source-photos \
      --output private/miwa --metadata selection.json

Required: pip install pillow cryptography
Password: set IKONTA_GALLERY_PASSWORD environment variable or enter with getpass.
"""
from __future__ import annotations
import argparse
import base64
import getpass
import hashlib
import io
import json
import os
import secrets
from pathlib import Path
from PIL import Image, ImageOps
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

ITERATIONS = 600_000
ALLOWED = {'.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff'}

def b64(b: bytes) -> str:
    return base64.b64encode(b).decode('ascii')

def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--source', required=True, type=Path, help='Private source directory, outside Git repo')
    ap.add_argument('--output', required=True, type=Path, help='Public gallery output directory')
    ap.add_argument('--metadata', type=Path, help='Optional private JSON with ordered photos and captions')
    args = ap.parse_args()
    if args.metadata:
        data = json.loads(args.metadata.read_text(encoding='utf-8'))
        entries = data.get('photos')
        if not isinstance(entries, list): raise ValueError('metadata.photos must be a list')
        sources = [(args.source / item['file'], item) for item in entries]
        title = data.get('title', 'Miwa Tanaka')
        description = data.get('description', 'Portraits by Anders Blomqvist. Tokyo, August 2026.')
    else:
        sources = [(p,{}) for p in sorted(args.source.iterdir()) if p.suffix.lower() in ALLOWED and p.is_file()]
        title = 'Miwa Tanaka'
        description = 'Portraits by Anders Blomqvist. Tokyo, August 2026.'
    if not sources: raise SystemExit('No images selected. Nothing written.')
    for p,item in sources:
        if not p.is_file() or p.suffix.lower() not in ALLOWED:
            raise SystemExit('Image missing/unsupported: '+str(p))
        if p.resolve().parent != args.source.resolve():
            raise SystemExit('Only images directly inside --source are allowed')
    password = os.environ.get('IKONTA_GALLERY_PASSWORD') or getpass.getpass('Gallery access phrase (min. 20 characters): ')
    if len(password) < 20: raise SystemExit('Access phrase must have at least 20 characters')
    salt = secrets.token_bytes(16)
    key = hashlib.pbkdf2_hmac('sha256',password.encode('utf-8'),salt,ITERATIONS,dklen=32)
    aes = AESGCM(key)
    out = args.output.resolve()
    protected = out / 'protected'
    protected.mkdir(parents=True,exist_ok=True)
    photo_data=[]
    produced=set()
    for i,(src,entry) in enumerate(sources,1):
        srcbytes=src.read_bytes()
        with Image.open(io.BytesIO(srcbytes)) as original:
            preview=ImageOps.exif_transpose(original)
            if preview.mode != 'RGB': preview=preview.convert('RGB')
            preview.thumbnail((1250,1500),Image.Resampling.LANCZOS)
            buffer=io.BytesIO()
            preview.save(buffer,format='JPEG',quality=84,optimize=True)
        n=secrets.token_hex(12)
        files=[]
        for kind,body,mime in [('preview',buffer.getvalue(),'image/jpeg'),('full',srcbytes,'image/jpeg' if src.suffix.lower() in ('.jpg','.jpeg') else {'png':'image/png','webp':'image/webp','tif':'image/tiff','tiff':'image/tiff'}[src.suffix.lower().lstrip('.')])]:
            iv=secrets.token_bytes(12)
            filename=f'{n}-{kind}.bin'
            (protected/filename).write_bytes(aes.encrypt(iv,body,None))
            produced.add(filename)
            files.append({'path':'protected/'+filename,'iv':b64(iv),'mime':mime})
        photo_data.append({'label':entry.get('label',f'Frame {i:02}'),
                           'alt':entry.get('alt',f'Miwa portrait photograph {i}'),
                           'filename':src.name,'preview':files[0],'full':files[1]})
    payload={'title':title,'description':description,'photos':photo_data}
    piv=secrets.token_bytes(12)
    manifest={'version':1,'kdf':{'type':'PBKDF2','hash':'SHA-256','iterations':ITERATIONS,'salt':b64(salt)},
              'payload':{'iv':b64(piv),'data':b64(aes.encrypt(piv,json.dumps(payload,ensure_ascii=False,separators=(',',':')).encode('utf-8'),None))}}
    temp=out/'manifest.json.tmp'
    temp.write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8')
    temp.replace(out/'manifest.json')
    for old in protected.glob('*.bin'):
        if old.name not in produced: old.unlink()
    print(f'Encrypted {len(photo_data)} photographs. Only ciphertext + manifest in {out}')
    print('No access phrase saved to disk.')

if __name__=='__main__':
    main()
