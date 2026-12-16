/* Umami analytics for Ikonta. */
(()=>{
  const WEBSITE_ID = '914d4046-cdbd-48f8-ade7-16da1b90a2ff';
  if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[1-8][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(WEBSITE_ID))return;
  if(location.hostname!=='ikonta.github.io')return;
  const s=document.createElement('script');s.src='https://cloud.umami.is/script.js';s.defer=true;
  s.dataset.websiteId=WEBSITE_ID;s.dataset.domains='ikonta.github.io';s.dataset.doNotTrack='true';s.dataset.excludeSearch='true';
  document.head.appendChild(s);
})();
