
'use strict';
const assets={"measuring-geometry":"/assets/images/editorial-v3/measuring-geometry.webp","1299-19":"/assets/images/editorial-v3/1299-19.jpg","datamax-01-printer-and-strip":"/assets/images/editorial-v3/datamax-01-printer-and-strip.webp","1295-29":"/assets/images/editorial-v3/1295-29.jpg","object-interpretation":"/assets/images/editorial-v3/object-interpretation.webp","1295-19":"/assets/images/editorial-v3/1295-19.jpg","abeku45":"/assets/images/editorial-v3/abeku45.jpg","gunnar-smoliansky-anders-blomqvist":"/assets/images/editorial-v3/gunnar-smoliansky-anders-blomqvist.jpg","aika-tila-record-cover":"/assets/images/editorial-v3/aika-tila-record-cover.jpg","datamax-02-printed-film-strip":"/assets/images/editorial-v3/datamax-02-printed-film-strip.webp","1298-2":"/assets/images/editorial-v3/1298-2.jpg","P1180438":"/assets/images/editorial-v3/P1180438.jpg","filmdevtimer-running-2026":"/assets/images/editorial-v3/filmdevtimer-running-2026.jpg","lowlands-record-cover":"/assets/images/editorial-v3/lowlands-record-cover.jpg","P1090927m":"/assets/images/editorial-v3/P1090927m.jpg","lowlands-concrete-original":"/assets/images/editorial-v3/lowlands-concrete-original.jpg","laptopogram-android-015":"/assets/images/editorial-v3/laptopogram-android-015.webp","pica135-open":"/assets/images/editorial-v3/pica135-open.webp","1299-18":"/assets/images/editorial-v3/1299-18.jpg","1229-9":"/assets/images/editorial-v3/1229-9.jpg","1295-27":"/assets/images/editorial-v3/1295-27.jpg","aika-203-original":"/assets/images/editorial-v3/aika-203-original.jpg","hasselblad-film-magazine":"/assets/images/editorial-v3/hasselblad-film-magazine.jpg","1229-5":"/assets/images/editorial-v3/1229-5.jpg","1155_30":"/assets/images/editorial-v3/1155_30.jpg","686_22":"/assets/images/editorial-v3/686_22.webp","P1170250":"/assets/images/editorial-v3/P1170250.webp","vue0317":"/assets/images/editorial-v3/vue0317.jpg","manana":"/assets/images/editorial-v3/manana.webp","P1090929m":"/assets/images/editorial-v3/P1090929m.webp","P1090925m":"/assets/images/editorial-v3/P1090925m.webp","P1090923m":"/assets/images/editorial-v3/P1090923m.webp","diptych-1A":"/photography/diptychs/1A.webp","diptych-1B":"/photography/diptychs/1B.webp","diptych-2A":"/photography/diptychs/2A.webp","diptych-2B":"/photography/diptychs/2B.webp","diptych-3A":"/photography/diptychs/3A.webp","diptych-3B":"/photography/diptychs/3B.webp","diptych-4A":"/photography/diptychs/4A.webp","diptych-4B":"/photography/diptychs/4B.webp","pica-detail-closed":"/assets/images/pica135-closed.webp","pica-detail-cassettes":"/assets/images/pica135-cassettes.webp","pica-detail-wire-gate":"/assets/images/pica135-wire-gate.webp","pica-detail-shift-board":"/assets/images/pica135-shift-board.webp","pica-detail-shift-components":"/assets/images/pica135-shift-components.webp","pica-detail-formats":"/assets/images/pica135-formats.webp","pica-detail-principle":"/assets/images/pica135-principle.svg","copy-stand-imgp9812":"/assets/images/copy-stand/imgp9812.webp","copy-stand-imgp9820":"/assets/images/copy-stand/imgp9820.webp","copy-stand-imgp9824":"/assets/images/copy-stand/imgp9824.webp","copy-stand-imgp9827":"/assets/images/copy-stand/imgp9827.webp","praktica-p1110146":"/assets/images/camera-adapters/p1110146.webp","praktica-p1110142":"/assets/images/camera-adapters/p1110142.webp","film-clips-p1140284":"/assets/images/film-clips/p1140284.webp","film-clips-p1140283":"/assets/images/film-clips/p1140283.webp","film-clips-p1100016mm":"/assets/images/film-clips/p1100016mm.webp","film-clips-p1090988m":"/assets/images/film-clips/p1090988m.webp","film-clips-p1090987m":"/assets/images/film-clips/p1090987m.webp","sedia-1-2025":"/assets/images/furniture/IMG_20250729_081422.webp","mirror-1":"/photography/mirror/1.webp","mirror-2":"/photography/mirror/2.webp","mirror-3":"/photography/mirror/3.webp","reflection-a-sense-of-belonging-1":"/photography/reflections/dalarna.webp","reflection-a-sense-of-belonging-2":"/photography/reflections/todoroki.webp","reflection-memory-and-the-photograph-1":"/photography/reflections/memory-film-original.webp"};
const root="https://ikonta.github.io/";
const project=s=>root+"projects/"+s+"/";
const sectionNames={photography:"Photography",make:"Makerspace",research:"Research"};
const makerBranches=[{"id":"physical","title":"Physical design","description":"3D printing · Woodworking","image":"pica135-open","caption":"PiCa135","groups":[["Cameras & optics",["pica","magazine","escura","adapters","copy-stand"]],["Darkroom equipment",["film-clips"]],["Furniture & objects",["sedia-1"]]]},{"id":"software","title":"Software","description":"Applications · Utilities","image":"laptopogram-android-015","caption":"Laptopogram","groups":[["Photographic tools",["laptopogram","timer"]],["Technical applications",["datamax"]]]},{"id":"generative","title":"Generative design","description":"Creative coding · Visual experiments","image":null,"caption":"","groups":[["Screensavers",[]],["Patterns & forms",[]]]}];
const researchBranches=[{"id":"japan","title":"Japan","period":"2026","description":"Swedish–Japanese collaboration in mathematics and science education, including classroom studies, shared workshops and geographical data models.","image":"object-interpretation","caption":"A model in a mathematics workshop, Japan, 2026","project":"contrast","groups":[["Data visualisation",["data"]],["Comparative education",["contrast","steam"]]]},{"id":"vh","title":"Vetenskapens Hus","period":"2007–","description":"Educational and organisational development, with a focus on chemistry, the life sciences and collaboration.","image":"measuring-geometry","caption":"Exploring the geometry of a physical model","project":"objects","groups":[["Science education",["vh-development","touch","objects"]]]},{"id":"earlier","title":"Earlier research","period":"–2006","description":"Pharmaceutical research and development at Medivir, following doctoral and postdoctoral research in medical sciences.","image":null,"groups":[["Pharmaceutical and medical research",["industry","medical"]]]}];
const sections={
 photography:[
  ["Sequences",["japan","berlin","mirror","diptychs","monochrome"]],
  ["Single photographs",["interactions","lith","tokyo","manana"]],
  ["Published work",["concrete","twenty"]],
  ["Writing & conversations",["smoliansky","landscape","gruppo"]]
 ],
 make:makerBranches.flatMap(b=>b.groups.filter(([,ids])=>ids.length)),
 research:researchBranches.flatMap(b=>b.groups)
};
const areas = ["photography","make","research"];
const berlinCaptions={"berlin-842-30":"Messehalle, View · 842–30","berlin-842-41":"Motorenprüfstand · 842–41","P1090929m":"Großer Windkanal · 842–43","P1090925m":"Messehalle, Detail · 842–36","P1090923m":"Trudelturm · 842–39"};
const book={
 mirror:[["mirror-1","mirror-2","mirror-3"]],
 japan:[["1295-29"],["1295-19","1295-27"],["1298-2"],["1299-19","1299-18"]],
 berlin:[["berlin-842-30","P1090925m","P1090923m","berlin-842-41","P1090929m"]],
 monochrome:[["1229-5"],["1229-9"],["1155_30"],["abeku45"],["P1090927m"],["P1180438"]]
};
const alt={
 "mirror-1":"Pinhole photograph 1 from The Mirror",
 "mirror-2":"Pinhole photograph 2 from The Mirror",
 "mirror-3":"Pinhole photograph 3 from The Mirror",
 "P1090929m":"A wide pipe recedes towards the right. A drain grate lies in the foreground.",
 "P1090925m":"A row of tall windows faces an empty yard. A board leans against the wall on the left.",
 "P1090923m":"A staircase curves up the stained surface of a concrete tower to a small landing.",
 "manana":"Seen from above, a figure in a white hat walks along a pavement. A car with a light roof appears at the lower edge of the print.",
 "vue0317":"Pale circles of paving stones seen from above, with a tree and its shadow.",
 "686_22":"A dark figure with one foot lifted and a single pine against a pale sky. The edges of the warm-toned print are visible.",
 "P1170250":"In Tokyo, a man carrying a closed umbrella crosses an open expanse of gravel. Trees and tall buildings fill the background.",
 "1295-29":"A figure with a pale parasol on a dune above the sea.",
 "1295-19":"Two figures with parasols on a slope descending to the right.",
 "1295-27":"Figures scattered along a ridge rising to the right.",
 "1298-2":"A narrow break in a concrete wall, with the sea and sky beyond.",
 "1299-19":"A dark hat silhouetted against a distant mountain, with water below.",
 "1299-18":"A rounded black shape in the foreground facing the mountain.",
 "1229-5":"Reeds at the edge of a lake in fog.",
 "1229-9":"Branches crossing a pale sky.",
 "1155_30":"A curved road and a large sphere in the night fog.",
 "abeku45":"A horse in silhouette by a line of trees.",
 "P1090927m":"An empty square and the rounded corner of an apartment building.",
 "P1180438":"Two metal cabinets on a brick wall.",
 "lowlands-concrete-original":"Layered vertical forms and an opening in a concrete structure.",
 "lowlands-record-cover":"Lowlands by Pål Nyberg with the photograph Concrete on the sleeve.",
 "aika-203-original":"Triangles of light and shadow across a purple wall.",
 "aika-tila-record-cover":"AIKA: Tila by Sulkunen & Toivanen with the photograph 20.3 on the sleeve.",
 "pica135-open":"PiCa135 with the shutter open and the pinhole visible.",
 "datamax-02-printed-film-strip":"A curling strip of photographs printed on thermal paper.",
 "datamax-01-printer-and-strip":"A strip of photographs emerging from a label printer.",
 "object-interpretation":"Hands turning a small three-dimensional object in a classroom.",
 "measuring-geometry":"An angle gauge and ruler above a curved model.",
 "gunnar-smoliansky-anders-blomqvist":"Gunnar Smoliansky at a café, in a black-and-white photograph.",
 "hasselblad-film-magazine":"A Hasselblad film magazine fitted with a pinhole front.",
 "laptopogram-android-015":"Exposure controls on the Android version of Laptopogram.",
 "filmdevtimer-running-2026":"Remaining development time on the film timer.",
 "kyoto-patterns-5-3-preview":"An arrangement of repeated geometric lines on a dark field.",
 "phosphor-studio-rack-v05":"Level meters and oscilloscope traces on a sound display.",
 "rainfield-mobile-views":"Three studies for displaying simulated rainfall on a phone."
};
const diptychWorks=[{"title":"Aftermath","en":"A concrete bridge curves to the right, its path seamlessly extended by a slender branch stretching over a quiet creek in the forest. The transition between the two frames is subtle yet profound—one world flowing into another. \"Aftermath\" speaks of contrasts and connections. The built and the natural, the structured and the organic, the past and what follows. It’s about the traces we leave behind, the way roads end but journeys continue, and how nature always finds a way to weave itself back in.","sv":"En betongbro kröker sig åt höger och dess sträckning fortsätter sömlöst i en tunn gren som sträcker sig över en stilla bäck i skogen. Övergången mellan de två bilderna är subtil men djupgående – en värld flyter in i en annan. \"Aftermath\" handlar om kontraster och samband. Det byggda och det naturliga, det strukturerade och det organiska, det förflutna och det som följer. Om de spår vi lämnar efter oss, hur vägar tar slut men resor fortsätter och hur naturen alltid finner ett sätt att väva sig tillbaka in.","ja":"コンクリートの橋が右へとカーブし、その軌跡を、森の静かな小川に伸びる細い枝が自然に引き継いでいる。二つの画面の間の移行はさりげなくも深い。一つの世界がもう一つの世界へと流れ込む。「Aftermath」は対比とつながりについての作品だ。人工と自然、構造と有機的なもの、過去とその先。私たちが残す痕跡、道が終わっても旅は続くこと、そして自然がいつも再び入り込む道を見つけることについて。","images":["diptych-1A","diptych-1B"]},{"title":"Self Encounter","en":"A quiet yet curious moment—a boy standing still, gazing to the right, where he sees himself in motion, kicking a ball along a winding path through the forest or garden. One frame holds reflection, the other, movement. \"Self Encounter\" is about seeing oneself from a different perspective. It’s about past and future, thought and action, the quiet pause before stepping forward. In this fleeting moment, the boy meets himself—not just as he is, but as he’s becoming.","sv":"Ett stilla men nyfiket ögonblick – en pojke står stilla och blickar åt höger, där han ser sig själv i rörelse, sparkande en boll längs en slingrande stig genom en skog eller trädgård. Den ena bilden rymmer eftertanke, den andra rörelse. \"Self Encounter\" handlar om att se sig själv ur ett annat perspektiv. Om dåtid och framtid, tanke och handling, den stilla pausen innan man tar nästa steg. I detta flyktiga ögonblick möter pojken sig själv – inte bara den han är, utan också den han håller på att bli.","ja":"静かでありながら好奇心に満ちたひととき。少年は立ち止まり、右を見つめる。その先には、森や庭の曲がりくねった小道でボールを蹴る、自分自身の姿がある。一方の画面には思索が、もう一方には動きがある。「Self Encounter」は、異なる視点から自分自身を見ることについての作品だ。過去と未来、思考と行動、一歩を踏み出す前の静かな間。この束の間に、少年は今の自分だけでなく、これからの自分にも出会う。","images":["diptych-2A","diptych-2B"]},{"title":"The Taste of Reaching","en":"A simple story—a child reaching for a ripe blackberry, fingers just shy of their goal. In the first frame, there’s the stretch, the effort, the almost. In the second, the reward—a tiny hand finally grasping the fruit. \"The Taste of Reaching\" isn’t just about the berry’s sweetness. It’s about the joy of trying, the thrill of finally getting there, and the little victories that make childhood (and life) so special.","sv":"En enkel berättelse – ett barn sträcker sig efter ett moget björnbär, med fingrarna nästan framme vid målet. I den första bilden finns sträckningen, ansträngningen, det som nästan lyckas. I den andra finns belöningen – en liten hand som slutligen griper tag i bäret. \"The Taste of Reaching\" handlar inte bara om bärets sötma. Den handlar om glädjen i att försöka, spänningen i att till sist nå fram och de små segrar som gör barndomen (och livet) så speciell.","ja":"素朴な物語。熟したブラックベリーに手を伸ばす子ども。その指は、あと少しで実に届く。最初の画面には、手を伸ばすこと、努力すること、もう少しという瞬間がある。次の画面には、その報いがある。小さな手がついに実をつかむ。「The Taste of Reaching」は、実の甘さだけについての作品ではない。挑戦する喜び、ようやく届いたときの高揚感、そして子ども時代（そして人生）を特別なものにする小さな勝利について。","images":["diptych-3A","diptych-3B"]},{"title":"Vanishing Point","en":"A snow-covered landmass emerges from the fog in the first frame, grounding the viewer in an uncertain but tangible place. Birds drift on the water, the faint sun barely piercing through the mist. In the second frame, the land has disappeared—only water, birds, and endless fog remain. What was once a fragile certainty has slipped away, leaving only vast openness. \"Vanishing Point\" is about the fine line between being lost and being free. The land in the first image offers reassurance, a reference point in the unknown. But once it fades, perspective shifts—are we adrift, or simply somewhere new? It’s a quiet meditation on uncertainty, solitude, and the ever-changing nature of the horizon.","sv":"I den första bilden träder ett snötäckt landområde fram ur dimman och förankrar betraktaren på en osäker men påtaglig plats. Fåglar driver på vattnet och en blek sol tränger nätt och jämnt genom diset. I den andra bilden har land försvunnit – bara vatten, fåglar och ändlös dimma återstår. Det som nyss var en bräcklig visshet har glidit undan och lämnat en vidsträckt öppenhet. \"Vanishing Point\" handlar om den fina gränsen mellan att vara vilse och att vara fri. Landet i den första bilden ger trygghet, en referenspunkt i det okända. Men när det försvinner förändras perspektivet – är vi på drift eller helt enkelt på en ny plats? En stilla betraktelse över ovisshet, ensamhet och horisontens ständiga föränderlighet.","ja":"最初の画面では雪に覆われた陸地が霧の中から現れ、不確かながらも確かに存在する場所に見る者をつなぎとめる。水面には鳥たちが漂い、かすかな太陽の光が霧をわずかに透かしている。次の画面では陸地が消え、水と鳥と果てしない霧だけが残る。かつてのはかない確かさは失われ、広大な開放感だけが残った。「Vanishing Point」は、道に迷うことと自由であることの微妙な境界についての作品だ。最初の画面の陸地は、未知の中での目印となり、安心感を与える。しかしそれが消えると、視点が変わる。私たちは漂流しているのか、それともただ新しい場所にいるのか。不確かさ、孤独、そして絶えず変化する地平線についての静かな思索。","images":["diptych-4A","diptych-4B"]}];
const adapterModels=[{"title":"Praktica B 50/2.4 → M42","url":"https://www.printables.com/model/168684-praktica-b-mount-lens-5024-to-m42-conversion-focus","en":["This is a non-destructive conversion of a Praktica B mount lens (50/2.4) to M42 screw mount. The converted lens will allow you to focus to infinity.","Glue the two parts 1 and 2 together with Loctite Super Glue Precision.","There are two version of the M42 screw mount, try them out to see which one fits best. In my hands, the M42 version aligned the distance marker perfectly on my Spotmatic but with the Contax/Yashica M42 adapter I needed to adjust the mount a little bit in order to get a good alignment."],"sv":["En reversibel konvertering av ett Praktica B-objektiv (50/2,4) till M42-gänga med bibehållen oändlighetsfokus.","Del 1 och 2 limmas ihop med Loctite Super Glue Precision.","Två versioner av M42-fästet finns. Den ena gav korrekt avståndsmarkering på min Spotmatic; med Contax/Yashica-adaptern behövdes en mindre justering."],"ja":["Praktica Bマウントの50mm F2.4レンズを、元の部品を損なわずにM42スクリューマウントへ変換する。無限遠までピントを合わせることができる。","部品1と2をLoctite Super Glue Precisionで接着する。","M42マウントは2種類。Spotmaticでは距離指標が正確に合ったが、Contax/Yashica用M42アダプターでは微調整が必要だった。"],"facts":[["Layer height","0.2 mm"],["Infill","25%"],["Supports","Yes"]],"images":[["praktica-p1110146","Praktica B lens with the M42 conversion"],["praktica-p1110142","Converted lens mounted on a Contax camera"]]},{"title":"Camera battery cases","url":"https://www.printables.com/model/168677-camera-battery-cases-sport-drink-lid","en":["Remix of the Sports Drink Lid Pill Case by Wheehom.","I've created cases for: 8× LR44; 1× CR2 + 2× LR44; 1× CR123A + 2× LR44; 1× 4LR44 + 2× LR44; 9× zinc-air type 13 batteries, and a waste case marked for used batteries.","I've added some grey foam (2mm) to the lid."],"sv":["En vidareutveckling av Wheehoms Sports Drink Lid Pill Case.","Fodral för 8× LR44, CR2 + 2× LR44, CR123A + 2× LR44, 4LR44 + 2× LR44 och 9× zinkluftbatterier typ 13, samt ett märkt fodral för förbrukade batterier.","Locket har försetts med 2 mm grått skum."],"ja":["WheehomのSports Drink Lid Pill Caseを改良したもの。","LR44、CR2、CR123A、4LR44、タイプ13の空気亜鉛電池用のケースと、使用済み電池用のケースを作成した。","蓋に厚さ2mmのグレーのフォームを取り付けた。"],"facts":[["Material","PETG / PLA"],["Infill","20%"],["Supports","No"]]},{"title":"Battery boxes with a reused coverslip lid","url":"https://www.printables.com/model/248269-battery-boxes-using-the-lid-from-cover-slip-box-vw","en":["Just a follow up to keep track on all the batteries I have. Handy to have when you travel too.","This is specially made for the cover glass lid made by VWR (cat no 631-0120)."],"sv":["Ett sätt att hålla ordning på batterierna, även under resor.","Anpassat till ett återanvänt täckglashölje från VWR, artikelnummer 631-0120."],"ja":["電池を整理するためのケース。旅行にも便利。","VWR製カバーガラス容器の蓋（品番631-0120）に合わせて設計した。"],"facts":[["Reused component","VWR 631-0120"]]}];
const copyStandInstructions={"en":{"materials":["8 screws 40x6 mm (hex head)","1 screw 15x6 mm (hex head)","9 hexnuts for the screws above","Optional: Thin shims","A pole with a 25 mm diameter, in my case, a pole from the Dremel workstation but this <a href=\"https://www.biltema.se/bygg/byggbeslag/stalror/stalror-25-mm-2000050440\" target=\"_blank\" rel=\"noopener noreferrer\">one</a> from Biltema should work as well.","Cutting board, in my case, bought at <a href=\"https://www.clasohlson.com/se/Skarbrada-tra,-FSC/p/44-4684\" target=\"_blank\" rel=\"noopener noreferrer\">Clas Ohlson</a>, with dimensions 34.5 x 24.5 x 1.5 cm","Tripod screw","Arca-Swiss plate","4 screws 4x20 mm and 4 hexnuts","4 x furniture feet","22 mm coach/wood screw"],"print":["All parts can be printed in draft mode and without support.","PETG was used."],"steps":["Attach the tripod screw to the red part and mount it to the grey part using the 4x20mm screws and nuts.","Attach the feet to cutting board by using the coach/wood screws, put on furniture feet.","Drill holes for the copy stand in the cutting board. Attach the pole holder.","The lower screw (black ring) is a safety stop for your camera. The lower screw on the grey part should add some friction to the pole and the upper screw is the one use to adjust the height of the camera."]},"sv":{"materials":["8 skruvar 40 × 6 mm (sexkantsskalle)","1 skruv 15 × 6 mm (sexkantsskalle)","9 sexkantsmuttrar till skruvarna ovan","Valfritt: tunna mellanlägg","En pelare med 25 mm diameter, i mitt fall från ett Dremel-stativ, men <a href=\"https://www.biltema.se/bygg/byggbeslag/stalror/stalror-25-mm-2000050440\" target=\"_blank\" rel=\"noopener noreferrer\">denna</a> från Biltema bör också fungera.","Skärbräda, i mitt fall från <a href=\"https://www.clasohlson.com/se/Skarbrada-tra,-FSC/p/44-4684\" target=\"_blank\" rel=\"noopener noreferrer\">Clas Ohlson</a>, 34,5 × 24,5 × 1,5 cm","Stativskruv","Arca-Swiss-platta","4 skruvar 4 × 20 mm och 4 sexkantsmuttrar","4 möbelfötter","22 mm fransk träskruv"],"print":["Alla delar kan skrivas ut i utkastläge utan stödmaterial.","PETG användes."],"steps":["Fäst stativskruven i den röda delen och montera den på den grå delen med skruvarna 4 × 20 mm och muttrarna.","Fäst fötterna på skärbrädan med träskruvarna och sätt dit möbelfötterna.","Borra hål för reprostativet i skärbrädan. Montera pelarfästet.","Den nedre skruven (den svarta ringen) fungerar som säkerhetsstopp för kameran. Den nedre skruven på den grå delen ska ge viss friktion mot pelaren. Den övre skruven används för att justera kamerans höjd."]},"ja":{"materials":["六角頭ボルト 40 × 6 mm：8本","六角頭ボルト 15 × 6 mm：1本","上記ボルト用六角ナット：9個","必要に応じて薄いシム","直径25 mmの支柱。私はDremelのワークステーションの支柱を使用したが、<a href=\"https://www.biltema.se/bygg/byggbeslag/stalror/stalror-25-mm-2000050440\" target=\"_blank\" rel=\"noopener noreferrer\">Biltemaの製品</a>も使用できると思う。","まな板。私は<a href=\"https://www.clasohlson.com/se/Skarbrada-tra,-FSC/p/44-4684\" target=\"_blank\" rel=\"noopener noreferrer\">Clas Ohlson</a>の34.5 × 24.5 × 1.5 cmの製品を使用した。","三脚用ねじ","Arca-Swissプレート","4 × 20 mmのねじ4本と六角ナット4個","家具用脚4個","22 mmの木ねじ"],"print":["すべての部品はドラフトモードで、サポートなしで出力できる。","PETGを使用した。"],"steps":["赤い部品に三脚用ねじを取り付け、4 × 20 mmのねじとナットで灰色の部品に固定する。","木ねじでまな板に脚を固定し、家具用の脚を取り付ける。","まな板に複写スタンド用の穴を開け、支柱ホルダーを取り付ける。","下部のねじ（黒いリング）はカメラの安全ストッパー。灰色の部品の下側のねじは支柱に適度な摩擦を与え、上側のねじでカメラの高さを調整する。"]}};
const filmClipDetails={"variants":[{"title":"Universal film clip","desc":"Universal film clip that can be used for 135, 120 and equivalent film.","files":["film clip universal_1.stl","film clip universal_2.stl"],"image":"film-clips-p1140283","caption":"Weighted clips at the lower end of the film"},{"title":"135 film clip","desc":"The other one is made for 135 film and will hold the film by the sprocket holes.","files":["film clip 135_1.stl","film clip 135_2.stl"],"image":"film-clips-p1090987m","caption":"Spring-loaded clip engaging the perforations"},{"title":"Film hanger","desc":"The third version is a film hanger than has minimal contact with your film, e.g. suitable if you are treating film strips. You may use it as hanger and/or as a weight (just make it heavier by adding a heavy screw and nut or equivalent). It may look a bit weak bit but, in my hands, the hooks are robust enough to hold a film and a weight.","files":["film hanger.stl"],"image":"film-clips-p1090988m","caption":"Hanger with a screw and nut as a weight"},{"title":"Film squeegee","desc":"As a bonus I’ve provided a film squeegee. Glue the parts together and fit in a mini windshield wiper. You may alter the height of \"film squeegee_3\" so it holds the wiper firmly.","files":["film squeegee_1.stl","film squeegee_2.stl","film squeegee_3.stl"],"image":"film-clips-p1100016mm","caption":"The film clips, hanger and squeegee"}],"materials":[{"title":"For the clips","items":[{"text":"You need the spring from a clothespin to put the two halves together."},{"text":"Weight, e.g. 16 mm screw/M8","url":"https://www.ebay.co.uk/itm/221301853865"}]},{"title":"For the squeegee","items":[{"text":"Loctite Super Glue"},{"text":"Mini windshield wiper","url":"https://www.biltema.se/bil---mc/bilreservdelar/torkarutrustning/stralkastartorkarblad/torkarbladsats-stralkastare-2000029603"}]}],"settings":[["Printer","Prusa i3 MK3"],["Rafts","Doesn't matter"],["Supports","No"],["Layer height","0.2 mm"],["Infill","20%"],["Material","PETG"]]};
const mirrorPoem=["Mirror's depths reveal,","Reflections guide self within,","Growth blooms through its gaze."];
const contents={
 "vh-development":{"name":"Educational and organisational development","title":"Vetenskapens Hus","note":"2007–","meta":"Science education and leadership","lead":"From science education to organisational development","body":["Since joining Vetenskapens Hus in 2007, my work has centred on developing science education in chemistry and the life sciences, including molecular biology, microbiology and bioinformatics. Drawing on my background in medical and pharmaceutical research, I have developed educational activities that bring contemporary science into the classroom through experimental work and scientific reasoning.","Alongside educational development, my responsibilities have increasingly involved organisational development, strategic planning and collaboration with schools, universities and industry. Since December 2025, I have served as Deputy Director, combining these responsibilities with continued involvement in educational development and international collaboration."],"links":[["Vetenskapens Hus","https://www.vetenskapenshus.se/"],["Learning through touch","#touch"],["Objects for thinking","#objects"]]},
 mirror:{name:"The Mirror",note:"Pinhole Fest, 2023",festival:"6th Pavlovka Pinhole Fest · Kyiv, Ukraine · 2023",festivalLink:"https://pinholefest.wordpress.com/autors/"},

 "sedia-1":{"name":"Sedia 1 and a small table","note":"Woodworking","art":"sedia-1-2025","caption":"The chair and table in use","meta":"2025 · Wood","lead":"A chair built in 2025, following Enzo Mari’s Sedia 1.","body":["The small table was made from reclaimed timber."],"links":[["Sedia 1 by Enzo Mari for Artek · Dezeen","https://www.dezeen.com/2010/04/16/sedia-1-chair-by-enzo-mari-for-artek/"],["Sedia 1 · Interpretations at Krabbesholm","https://krabbesholm.dk/en/Linjefag/Design/Spring-2019/Sedia-1"]]},
 "film-clips":{"name":"Film clips, hangers & squeegee","note":"Film drying","art":"film-clips-p1140284","caption":"Film clips in use","meta":"Version 2 · Darkroom equipment","lead":"Drying a strip of 35 mm film without touching the image area.","body":["The hanger engages the sprocket holes, leaving the image area untouched. This is particularly useful when drying individual strips of film after further treatment.","This version is based on the previous post. These clips are more robust and rigid compared to the previous ones."],"links":[["Model and STL files on Printables","https://www.printables.com/model/168691-filmclip-version-2-incl-film-hanger-and-squeegee"],["Previous version on Thingiverse","https://www.thingiverse.com/thing:3152983"]]},
 "copy-stand":{
 name:"Macro/Copy Stand",note:"Reproduction and macro photography",art:"copy-stand-imgp9812",caption:"The assembled stand",meta:"Photographic equipment · 3D-printed fittings",
 lead:"Macro/copy stand is suitable for any kind of macro photography, including the digitization of negatives/positives.",
 body:[],
 links:[["Model and parts on Printables","https://www.printables.com/model/840048-macrocopy-stand"]]
 },
 diptychs:{name:"Diptychs",note:"Four diptychs"},
 interactions:{
  name:"Interactions (lack of)",art:"vue0317",note:"",
  text:{
   en:["Only much later did I recognise something of myself in the photograph."],
   sv:["Först långt senare kände jag igen något av mig själv i bilden."],
   ja:["この写真に自分の一部を見たのは、ずっと後のことだった。"]
  }
 },
 lith:{name:"The Highlands",art:"686_22",credit:"Lith print · 686.22",workLang:"en"},
 tokyo:{name:"Tokyo",art:"P1170250"},
 manana:{name:"La luz de la mañana",art:"manana",note:"Toned print",credit:"Toned darkroom print on Fomatone",workLang:"es"},
 japan:{name:"Japan, 2026",note:"Six photographs",
  text:{
   en:["I’m fond of Japan. I sometimes wonder what that makes me overlook."],
   sv:["Jag tycker om Japan. Ibland undrar jag vad jag just därför går förbi."],
   ja:["日本が好きだ。だからこそ、見過ごしているものもあるのだろうか。"]
  }
 },
 berlin:{name:"Berlin",note:"Five photographs",exhibition:"Five photographs from Berlin were shown in the group exhibition Summan av tiden (The Sum of Time), Galleri Sandelin, Stockholm, 2024.",
  text:{
   en:["A pinhole camera captures the time contained in the exposure. In the Berlin photographs, I am also interested in the time that has left its traces on the buildings."],
   sv:["Hålkameran fångar den tid som ryms i exponeringen. I Berlinbilderna intresserar mig också den tid som lämnat spår i byggnaderna."],
   ja:["ピンホールカメラは、露光の間に流れる時間を捉える。ベルリンの写真では、建物に痕跡を残した時間にも関心がある。"]
  }
 },
 monochrome:{name:"Monochrome studies",note:"Six photographs"},
 concrete:{name:"Concrete",note:"Lowlands",art:"lowlands-concrete-original",cover:"lowlands-record-cover",album:"Lowlands",artist:"Pål Nyberg",link:"https://www.lira.se/skivrecension/lowlands/",source:"Review in Lira"},
 twenty:{name:"20.3",note:"AIKA: Tila",art:"aika-203-original",cover:"aika-tila-record-cover",album:"AIKA: Tila",artist:"Sulkunen & Toivanen",source:"Listen on Bandcamp",link:"https://johannaelinasulkunen.bandcamp.com/album/aika-tila"},
 smoliansky:{
  name:"Gunnar Smoliansky",note:"Interview, 2009",art:"gunnar-smoliansky-anders-blomqvist",
  title:"Om att stå på rätt ställe",caption:"Gunnar Smoliansky",meta:"A conversation with Gunnar Smoliansky",
  body:["When we met in Stockholm in 2008, we talked about the darkroom and about photographs that are set aside for years."], small:"The conversation was revised in consultation with Smoliansky and published on The F Blog in January 2009.",
  links:[["The interview in The F Blog","https://gruppof.blogspot.com/2009/01/meeting-smoliansky_16.html"],["F12 / Gruppo F","#gruppo"]]
 },
 landscape:{
  name:"Hågkomster av det tysta landskapet",note:"2004–2009",meta:"With Joakim Sebring",translation:"Reminiscences of the Silent Landscape",
  body:["In 2004 Joakim Sebring and I began sending each other prints. His were in colour, mine in black and white.",
  "The photographs became a sequence, with texts about places, journeys and childhood."],
  small:"I revisited the work on Gruppo F in January 2009, with Joakim’s agreement.",links:[["F12 / Gruppo F","#gruppo"]]
 },
 gruppo:{
  name:"F12 / Gruppo F",note:"Collective",meta:"Exhibition and editorial work",
  body:["Several photographers from the Gruppo F circle exhibited together at Galleri Korn in Stockholm in 2007. The exhibition was called F12.",
  "For The F Blog I selected photographs and portfolios and interviewed photographers."],
  links:[["Om att stå på rätt ställe","#smoliansky"],["The F Blog","https://gruppof.blogspot.com/"]]
 },
 pica:{
  name:"PiCa135",note:"Pinhole camera",art:"pica135-open",caption:"PiCa135, shutter open",meta:"Pinhole camera with shift, 2020",
  lead:"How can you include more of a building without tilting the camera?",
  body:["The pinhole slides upwards while the film stays vertical. This raises the framing and keeps the vertical lines of the building parallel.",
  "Two ordinary 35 mm cartridges carry the film. A steel wire clicks against the perforations as the film advances. Changing the gate changes the format."],
  links:[["Photographs · Berlin","#berlin"],["Photograph · Concrete","#concrete"],["Assembly manual (PDF)",root+"assets/docs/PiCa135_assembly_manual_v1_2020.pdf"],["Parts on Printables","https://www.printables.com/model/168683-pica135-a-pinhole-camera-with-shift-capabilities"]]
 },
 magazine:{
  name:"Hasselblad film magazine mount",note:"Modular camera",meta:"Hasselblad C12 and C16",art:"hasselblad-film-magazine",caption:"Film magazine with a pinhole front",
  lead:"What remains of a camera when you remove the body?",
  body:["The magazine already holds and transports the film. A printed mount uses the original mechanism to attach a pinhole or an interchangeable optical front. Adjustable hooks secure the two parts.","The interchangeable front accepts a pinhole, a Holga lens or a Pentax 6×7 lens mount. A matte screen holder is available for more precise composition.","The mount is printed in PETG. Adjustable hooks secure the magazine, and worn parts can be replaced individually. The recommended 0.3 mm pinhole gives f/167."],
  links:[["Assembly manual (PDF)",root+"assets/docs/Hasselblad_Film_Magazine_Mount_Assembly_Guide_v5_2026.pdf"],["Parts on Printables","https://www.printables.com/model/247783"]]
 },
 escura:{
  name:"Escura Hasselback",note:"Focus correction",meta:"Focusing screen adapter",
  lead:"When the viewfinder and the film disagree",
  body:["A focusing error with the Escura Hasselback led to a small correction. The adapter changes the position of the focusing screen to account for the difference between the viewing plane and the film plane."],
  links:[["Focusing screen adapter on Printables","https://www.printables.com/model/741415-escura-hasselback-focusing-screen-adapter"]]
 },
 adapters:{
  name:"Camera adapters",note:"Reversible fittings",meta:"Optics and mechanical design",lead:"A reversible conversion",
  body:["A Praktica B 50 mm f/2.4 lens can be adapted to a camera with an M42 mount while keeping the original parts intact. The same collection includes small fittings and battery cases."],
  links:[["Designs on Printables","https://www.printables.com/@Spotmatic/models"]]
 },
 laptopogram:{
  name:"Laptopogram",note:"Exposure",meta:"Photographic paper and a screen",art:"laptopogram-android-015",caption:"Laptopogram on Android",
  lead:"Can a screen expose photographic paper?",
  body:["A phone or computer screen is the light source. Test strips help establish the exposure before making a print on black-and-white photographic paper. The controls adjust orientation, brightness and time."],
  links:[["Open Laptopogram",root+"laptopogram/"],["Downloads and notes",project("laptopogram")]]
 },
 timer:{
  name:"Film Developer Timer",note:"Processing",meta:"Film development",art:"filmdevtimer-running-2026",caption:"During development",
  lead:"What do you need to see once the film is in the tank?",
  body:["Film, developer, dilution and temperature belong to preparation. Once development begins, the display concentrates on the time left and when to agitate the tank."],
  links:[["Film Developer Timer","https://lovable.dev/products/filmdevtimer"]]
 },
 datamax:{
  name:"Datamax / Studio",note:"Thermal printing",meta:"Thermal printing",art:"datamax-02-printed-film-strip",caption:"Photographs on a continuous paper strip",
  lead:"What could a label printer do with a sequence of photographs?",
  body:["A series of small monochrome images comes out on one continuous strip of thermal paper. The length of the sequence determines the length of the print.",
  "A browser prepares the image data. A local Windows program passes the printer commands to a Datamax–O’Neil MP Compact4 Mark II over USB."],
  links:[["Printer and test prints",project("datamax-thermal")]]
 },
 contrast:{
  name:"Learning through contrast",note:"Sweden and Japan",art:"object-interpretation",caption:"A model in a mathematics workshop, Japan, 2026",meta:"Mathematics education in Japan and Sweden",
  lead:"How can a teacher give a lesson a clear structure and still leave room for students’ own ideas?",
  body:["In four workshops in Japan, students were given a 3D-printed object. They proposed interpretations, decided what to measure and compared their mathematical models.",
  "The activities drew on Structured Problem Solving, in which students’ reasoning becomes part of a shared classroom discussion. Analysis of the workshop material continues."],
  small:"With Dr Kentaro Nagahara, Institute of Science Tokyo. Supported by the Scandinavia–Japan Sasakawa Foundation.",
  links:[["Workshop photographs and project notes",project("japan-learning")],["Objects for thinking","#objects"]]
 },
 touch:{
  name:"Learning through touch",note:"With Björn Hedin",meta:"Research with Björn Hedin",lead:"What becomes easier to reason about when an idea can be held in the hand?",
  body:["This work examines how learners use physical representations in science and mathematics. The focus is on what happens as learners handle an object, measure it and explain their reasoning to one another."],
  links:[["Objects for thinking","#objects"],["Data into objects","#data"]]
 },
 objects:{
  name:"Objects for thinking",note:"Classroom models",meta:"Teaching materials",art:"measuring-geometry",caption:"Exploring the geometry of a physical model",
  lead:"What would you measure first?",
  body:["A printed model can give a group a common starting point. Different choices about where and how to measure it give the class something concrete to discuss."],
  links:[["Mathematics workshops in Japan","#contrast"],["Learning through touch","#touch"]]
 },
 data:{
  name:"Data into objects",note:"Maps and models",meta:"Teaching materials",lead:"How does the map change when population becomes population density?",
  body:["A column can represent the number of people in an area or the number per square kilometre. Keeping the map and changing the quantity gives a class two different ways to compare the same places.",
  "Japan Data to STL describes the method at prefecture level. The local atlases cover municipalities in Fukui, the Kashiwa area and districts of Stockholm."],
  small:"The geographical units differ between the atlases. Their size and administrative role matter when interpreting a comparison.",
  links:[["Japan Data to STL · Method",project("japan-data-stl")],["Fukui in Data",project("fukui-data-stl")],["Kashiwa",root+"local/kashiwa/"],["Stockholm",root+"local/stockholm/"],["Local Perspectives · Comparison",root+"local/"]]
 },
 steam:{
  name:"International STEAM collaboration",note:"2026",meta:"Science Tokyo and Vetenskapens Hus",lead:"Student-led workshops in Japan and Sweden",
  body:["University students developed practical activities involving QR codes and holograms. They brought the activities to Stockholm to work with upper-secondary students at Vetenskapens Hus.",
  "My part in the collaboration included workshop development and coordination of the Swedish programme at Vetenskapens Hus, KTH and Stockholm University."],
  links:[["Report from Science Tokyo","https://www.isct.ac.jp/en/news/pl79kjgbpe3h"]]
 },
 medical:{
  name:"Neuropeptide Y and the Y1 receptor",note:"Medical sciences",meta:"Uppsala University",lead:"Doctoral research in medical sciences",
  body:["My doctoral work concerned the neuropeptide Y family and the Y1 receptor. I completed my PhD at Uppsala University in 1994 and continued with postdoctoral research in Copenhagen and Sydney."],
  links:[["Publications on Google Scholar","https://scholar.google.com/citations?user=bMcW8q4AAAAJ&hl=sv"],["Curriculum vitae",root+"cv/"]]
 },
 industry:{
  name:"Drug discovery at Medivir",note:"1998–2006",meta:"Pharmaceutical research",lead:"From sequencing to drug discovery",
  body:["During my years at Medivir (1998–2006), I was involved in establishing molecular biology capabilities within the company, working on sequencing technology and HIV research. Alongside my scientific work, I contributed to business planning on behalf of the management team.","My research also involved close collaboration with colleagues at Medivir Cambridge, where I spent three weeks working in the laboratory. International collaboration was also a feature of the drug discovery project on chronic obstructive pulmonary disease (COPD), which I led until it resulted in a partnership with the Chinese pharmaceutical company Hengrui."],
  links:[["Curriculum vitae",root+"cv/"]]
 }
};
// Only the selected entries appear on the two overview pages.
// Additional singles can join the archive by setting single:true on their entry.
// Entries tagged digitalColour:true also appear in Digital colour.
for (const [title,keys] of sections.photography) if(["Single photographs","Published work"].includes(title)) for(const k of keys) contents[k].single=true;
for (const c of Object.values(contents)) if(c.single) Object.assign(c,{area:'photography',group:'Single photographs'});
for(const a of areas)for(const [group,keys] of sections[a])for(const k of keys)Object.assign(contents[k],{area:a,group});


const aboutTranslations={"Based in Stockholm.":["Verksam i Stockholm.","ストックホルムを拠点に活動。"],"Self-taught photographer since 1977. Photography is a way of exploring my relationship with the world around me. The meaning of an image is not always apparent when it is made. It changes with time, experience and the viewer.":["Fotograf sedan 1977, autodidakt. Fotografiet är ett sätt att undersöka mitt förhållande till omvärlden. Bildens betydelse är inte alltid uppenbar när den tillkommer. Den förändras med tiden, erfarenheten och betraktaren.","1977年から独学で写真を続けている。写真は、身の回りの世界との関わりを探る一つの方法である。写真の意味は、撮影した時点で必ずしも明らかではない。時間、経験、そして見る人によって変わっていく。"],"My professional background is in medical research, pharmaceutical development and science education. Encounters between different traditions of knowledge and cultural contexts have become increasingly important in my work.":["Min yrkesmässiga bakgrund finns inom medicinsk forskning, läkemedelsutveckling och naturvetenskaplig utbildning. Mötet mellan olika kunskapstraditioner och kulturella sammanhang har fått en allt större betydelse i mitt arbete.","医学研究、医薬品開発、自然科学教育を専門的な背景としている。異なる知の伝統や文化的背景との出会いは、私の仕事においてますます重要な意味を持つようになった。"],"Care in one's work, regardless of the scale of the task, is central to me. Quality does not necessarily lie in the sophisticated or the exclusive. Even the unassuming deserves to be done well. There is a beauty in everyday things that is easily overlooked.":["Omsorgen om arbetet, oavsett uppgiftens omfattning, är central för mig. Kvalitet ligger inte nödvändigtvis i det avancerade eller exklusiva. Även det anspråkslösa förtjänar ett väl utfört arbete. I det vardagliga finns en skönhet som lätt förbises.","仕事の規模にかかわらず、丁寧に取り組むことを大切にしている。質の高さは、必ずしも高度なものや特別なものにあるわけではない。ささやかな仕事にも、丁寧な仕上げがふさわしい。日常の中には、見過ごされがちな美しさがある。"],"Dalarna and Japan are geographically and culturally distinct, yet both evoke in me a similar sense of belonging. The familiar and the unfamiliar need not be opposites.":["Dalarna och Japan är geografiskt och kulturellt åtskilda, men rymmer för mig en besläktad känsla av tillhörighet. Det välbekanta och det främmande behöver inte vara varandras motsatser.","ダーラナと日本は地理的にも文化的にも離れているが、私にとっては通じ合う帰属の感覚がある。親しみのあるものと見知らぬものは、必ずしも対立するものではない。"]};
const translations={"Since joining Vetenskapens Hus in 2007, my work has centred on developing science education in chemistry and the life sciences, including molecular biology, microbiology and bioinformatics. Drawing on my background in medical and pharmaceutical research, I have developed educational activities that bring contemporary science into the classroom through experimental work and scientific reasoning.":["Sedan jag började på Vetenskapens Hus 2007 har mitt arbete kretsat kring utveckling av naturvetenskaplig undervisning inom kemi och livsvetenskaperna, däribland molekylärbiologi, mikrobiologi och bioinformatik. Med utgångspunkt i min bakgrund inom medicinsk forskning och läkemedelsforskning har jag utvecklat undervisningsaktiviteter som för aktuell naturvetenskap in i undervisningen genom experimentellt arbete och vetenskapliga resonemang.","2007年にVetenskapens Husに着任して以来、化学や生命科学（分子生物学、微生物学、バイオインフォマティクスなど）の科学教育の開発に取り組んできた。医学・医薬品研究の経験を生かし、実験と科学的思考を通じて現代の科学を授業に取り入れる教育活動を開発してきた。"],"Alongside educational development, my responsibilities have increasingly involved organisational development, strategic planning and collaboration with schools, universities and industry. Since December 2025, I have served as Deputy Director, combining these responsibilities with continued involvement in educational development and international collaboration.":["Vid sidan av den pedagogiska utvecklingen har mina arbetsuppgifter i allt högre grad omfattat verksamhetsutveckling, strategisk planering och samverkan med skolor, universitet och näringsliv. Sedan december 2025 är jag biträdande föreståndare och kombinerar dessa uppgifter med fortsatt pedagogiskt utvecklingsarbete och internationell samverkan.","教育開発に加え、組織運営の改善、戦略的計画、学校・大学・産業界との連携も次第に重要な業務となった。2025年12月からは副所長を務め、これらの業務と教育開発、国際連携を並行して進めている。"],"From science education to organisational development":["Från naturvetenskaplig undervisning till verksamhetsutveckling","科学教育から組織開発へ"],"Educational and organisational development, with a focus on chemistry, the life sciences and collaboration.":["Pedagogisk utveckling och verksamhetsutveckling med fokus på kemi, livsvetenskaper och samverkan.","化学・生命科学と連携を軸とした教育・組織開発。"],"Educational and organisational development":["Pedagogisk utveckling och verksamhetsutveckling","教育開発と組織開発"],"Science education and leadership":["Naturvetenskaplig utbildning och ledarskap","科学教育とリーダーシップ"],"During my years at Medivir (1998–2006), I was involved in establishing molecular biology capabilities within the company, working on sequencing technology and HIV research. Alongside my scientific work, I contributed to business planning on behalf of the management team.":["Under mina år på Medivir (1998–2006) medverkade jag till att etablera molekylärbiologisk verksamhet inom företaget och arbetade med sekvenseringsteknik och HIV-forskning. Vid sidan av forskningen bidrog jag till verksamhetsplaneringen på uppdrag av ledningen.","Medivir在籍中（1998～2006年）は、社内の分子生物学研究体制の構築に携わり、塩基配列の解析技術やHIV研究に取り組んだ。研究活動と並行して、経営陣の依頼を受けて事業計画の策定にも携わった。"],"My research also involved close collaboration with colleagues at Medivir Cambridge, where I spent three weeks working in the laboratory. International collaboration was also a feature of the drug discovery project on chronic obstructive pulmonary disease (COPD), which I led until it resulted in a partnership with the Chinese pharmaceutical company Hengrui.":["I forskningsarbetet ingick också ett nära samarbete med kollegor vid Medivir i Cambridge, där jag arbetade tre veckor i laboratoriet. Internationellt samarbete präglade även läkemedelsprojektet om kroniskt obstruktiv lungsjukdom (KOL), som jag ledde fram till dess att det resulterade i ett samarbete med det kinesiska läkemedelsföretaget Hengrui.","研究ではMedivir Cambridgeの同僚とも密接に協力し、現地の研究室で3週間実験に取り組んだ。国際協力は慢性閉塞性肺疾患（COPD）を対象とした創薬プロジェクトにも及び、中国の製薬企業Hengruiとの提携が成立するまで、そのプロジェクトを率いた。"],"My responsibilities at Medivir also included HIV research, the establishment of molecular biology capabilities within the company, and work on business planning on behalf of the management team.":["Mina arbetsuppgifter på Medivir omfattade också HIV-forskning, etablering av molekylärbiologisk verksamhet inom företaget samt arbete med verksamhetsplanering på uppdrag av ledningen.","Medivirでは、HIV研究や社内の分子生物学研究体制の構築にも携わり、経営陣の依頼を受けて事業計画の策定にも取り組んだ。"],"Shanghai, November 2003":["Shanghai, november 2003","上海、2003年11月"],"Rainy street in Shanghai":["Regnig gata i Shanghai","雨の上海の街角"],"During my years at Medivir, I worked on sequencing technology and led a drug discovery project on chronic obstructive pulmonary disease (COPD). The project led to a collaboration with the Chinese pharmaceutical company Hengrui, and I was project leader until that collaboration was established.":["Under mina år på Medivir arbetade jag med sekvenseringsteknik och ledde ett läkemedelsprojekt om kroniskt obstruktiv lungsjukdom (KOL). Projektet ledde till ett samarbete med det kinesiska läkemedelsföretaget Hengrui, och jag var projektledare fram till dess att samarbetet etablerades.","Medivirでは、塩基配列の解析技術に携わり、慢性閉塞性肺疾患（COPD）を対象とした創薬プロジェクトを率いた。このプロジェクトは中国の製薬企業Hengruiとの共同研究につながり、その共同研究が始まるまでプロジェクトリーダーを務めた。"],"My work also involved close collaboration with colleagues at Medivir Cambridge, where I spent three weeks working in the laboratory. These years provided valuable experience of pharmaceutical research in an international setting.":["Arbetet innebar också ett nära samarbete med kollegor vid Medivir i Cambridge, där jag tillbringade tre veckor med laboratoriearbete. Dessa år gav mig värdefull erfarenhet av läkemedelsforskning i en internationell miljö.","Medivir Cambridgeの同僚とも密接に協力し、現地の研究室で3週間実験に取り組んだ。これらの経験を通じて、国際的な環境での医薬品研究について多くを学んだ。"],"Open menu":["Öppna meny","メニューを開く"],"Close menu":["Stäng meny","メニューを閉じる"],"Swedish (PDF)":["Svenska (PDF)","スウェーデン語（PDF）"],"English opening, Swedish continuation (PDF)":["Engelsk inledning, fortsatt text på svenska (PDF)","英語の導入部・本文はスウェーデン語（PDF）"],"Reflections":["Reflektioner","考察"],"Notes on seeing, making and understanding.":["Anteckningar om att se, skapa och förstå.","見ること、つくること、理解することについてのノート。"],"Published articles":["Publicerade artiklar","発表記事"],"Contents":["Innehåll","目次"],"Draft":["Utkast","草稿"],"Related work":["Relaterat arbete","関連作品"],"Reading":["Läsning","参考文献"],"General enquiries via LinkedIn":["Allmän kontakt via LinkedIn","一般的なお問い合わせはLinkedInへ"],"Professional enquiries via KTH":["Yrkesrelaterad kontakt via KTH","仕事に関するお問い合わせはKTHへ"],"Image":["Bild","画像"],"Pinhole Fest, 2023":["Pinhole Fest, 2023","ピンホール写真祭、2023年"],"6th Pavlovka Pinhole Fest · Kyiv, Ukraine · 2023":["6:e Pavlovka Pinhole Fest · Kyiv, Ukraina · 2023","第6回 Pavlovka Pinhole Fest・ウクライナ、キーウ・2023年"],"Pinhole photograph 1 from The Mirror":["Hålkamerafotografi 1 ur The Mirror","The Mirrorのピンホール写真1"],"Pinhole photograph 2 from The Mirror":["Hålkamerafotografi 2 ur The Mirror","The Mirrorのピンホール写真2"],"Pinhole photograph 3 from The Mirror":["Hålkamerafotografi 3 ur The Mirror","The Mirrorのピンホール写真3"],"The familiar and the unfamiliar need not be opposites.":["Det välbekanta och det främmande behöver inte vara varandras motsatser.","親しみのあるものと見知らぬものは、必ずしも対立するものではない。"],"Sedia 1 · Interpretations at Krabbesholm":["Sedia 1 · Tolkningar på Krabbesholm","Sedia 1・Krabbesholmでの解釈"],"Swedish–Japanese collaboration in mathematics and science education, including classroom studies, shared workshops and geographical data models.":["Svensk-japanskt samarbete inom matematik och naturvetenskaplig utbildning, med klassrumsstudier, gemensamma workshoppar och geografiska datamodeller.","数学・自然科学教育におけるスウェーデンと日本の共同研究。授業研究、共同ワークショップ、地理データのモデル化。"],"Science education and the role of physical models in learning and reasoning.":["Naturvetenskaplig utbildning och fysiska modellers betydelse för lärande och resonemang.","自然科学教育と、学びや推論における実物モデルの役割。"],"Pharmaceutical research and development at Medivir, following doctoral and postdoctoral research in medical sciences.":["Läkemedelsforskning och utveckling vid Medivir, efter doktorand- och postdoktoral forskning inom medicinsk vetenskap.","医学分野での博士課程・博士研究員としての研究を経て、Medivirで医薬品の研究開発に従事。"],"Pharmaceutical and medical research":["Läkemedelsforskning och medicinsk forskning","医薬品・医学研究"],"Photographs, sequences and writing on looking, time and the everyday.":["Fotografier, bildserier och texter om seendet, tiden och det vardagliga.","見ること、時間、日常をめぐる写真、組写真、文章。"],"Physical design and software, developed in response to practical needs or visual questions.":["Konstruktioner och programvara med utgångspunkt i praktiska behov eller visuella frågeställningar.","実用的な必要性や視覚的な問いから生まれる造形とソフトウェア。"],"Science education, collaboration in Sweden and Japan, and earlier work in medical research and drug development.":["Naturvetenskaplig utbildning, samarbeten i Sverige och Japan samt tidigare medicinsk forskning och läkemedelsutveckling.","自然科学教育、スウェーデンと日本での共同研究、そしてこれまでの医学研究と医薬品開発。"],"Sedia 1 and a small table":["Sedia 1 och ett litet bord","Sedia 1と小さなテーブル"],"Woodworking":["Snickeri","木工"],"2025 · Wood":["2025 · Trä","2025年・木材"],"The chair and table in use":["Stolen och bordet i sin miljö","日常の風景の中の椅子とテーブル"],"A chair built in 2025, following Enzo Mari’s Sedia 1.":["En stol byggd 2025 efter Enzo Maris Sedia 1.","Enzo MariのSedia 1をもとに2025年に製作した椅子。"],"The small table was made from reclaimed timber.":["Det lilla bordet är gjort av återbrukat virke.","小さなテーブルは再利用した木材で製作した。"],"Sedia 1 by Enzo Mari for Artek · Dezeen":["Sedia 1 av Enzo Mari för Artek · Dezeen","Enzo MariによるArtekのSedia 1・Dezeen"],"Physical design":["Fysisk formgivning","ものづくり"],"3D printing · Woodworking":["3D-utskrift · Snickeri","3Dプリント・木工"],"Cameras & optics":["Kameror och optik","カメラ・光学"],"Darkroom equipment":["Mörkrumsutrustning","暗室用品"],"Furniture & objects":["Möbler och föremål","家具・造形物"],"Software":["Programvara","ソフトウェア"],"Applications · Utilities":["Appar · Verktyg","アプリ・ツール"],"Photographic tools":["Fotografiska verktyg","写真用ツール"],"Technical applications":["Tekniska tillämpningar","技術的アプリケーション"],"Generative design":["Generativ formgivning","ジェネラティブデザイン"],"Creative coding · Visual experiments":["Kreativ kodning · Visuella experiment","クリエイティブコーディング・視覚実験"],"Screensavers":["Skärmsläckare","スクリーンセーバー"],"Patterns & forms":["Mönster och former","模様・かたち"],"Explore":["Utforska","見る"],"Film clips, hangers & squeegee":["Filmklämmor, filmhängare och avtorkare","フィルムクリップ・ハンガー・スクイージー"],"Film drying":["Filmtorkning","フィルム乾燥"],"Version 2 · Darkroom equipment":["Version 2 · Mörkrumsutrustning","バージョン2・暗室用品"],"Film clips in use":["Filmklämmor i bruk","使用中のフィルムクリップ"],"Drying a strip of 35 mm film without touching the image area.":["Torka en 135-filmremsa utan att vidröra bildytan.","35mmフィルムの画像部分に触れずに乾燥させる。"],"The hanger engages the sprocket holes, leaving the image area untouched. This is particularly useful when drying individual strips of film after further treatment.":["Filmupphängningen hakar i perforeringshålen utan att vidröra bildytan. Det är särskilt användbart när enskilda filmremsor ska torkas efter efterbehandling.","ハンガーはパーフォレーションに引っ掛けるため、画像部分に触れない。後処理を施したフィルム片の乾燥に特に便利である。"],"This version is based on the previous post. These clips are more robust and rigid compared to the previous ones.":["Denna version bygger på den tidigare konstruktionen. Klämmorna är robustare och styvare än föregångarna.","以前の設計をもとに改良したバージョン。従来よりも丈夫で剛性が高い。"],"Model and STL files on Printables":["Modell och STL-filer på Printables","PrintablesのモデルとSTLファイル"],"Previous version on Thingiverse":["Tidigare version på Thingiverse","Thingiverseの旧バージョン"],"Universal film clip":["Universell filmklämma","汎用フィルムクリップ"],"Universal film clip that can be used for 135, 120 and equivalent film.":["Universell filmklämma för 135-, 120-film och motsvarande filmformat.","135、120および同等のフィルムに使用できる汎用クリップ。"],"Weighted clips at the lower end of the film":["Viktade klämmor i filmens nedre ände","フィルム下端の重り付きクリップ"],"135 film clip":["Filmklämma för 135-film","135フィルム用クリップ"],"The other one is made for 135 film and will hold the film by the sprocket holes.":["Den andra klämman är avsedd för 135-film och håller filmen i perforeringshålen.","135フィルム専用で、パーフォレーションを利用して保持する。"],"Spring-loaded clip engaging the perforations":["Fjäderbelastad klämma som griper i perforeringen","パーフォレーションを保持するばね付きクリップ"],"Film hanger":["Filmhängare","フィルムハンガー"],"The third version is a film hanger than has minimal contact with your film, e.g. suitable if you are treating film strips. You may use it as hanger and/or as a weight (just make it heavier by adding a heavy screw and nut or equivalent). It may look a bit weak bit but, in my hands, the hooks are robust enough to hold a film and a weight.":["Den tredje versionen är en filmhängare med minimal kontakt med filmen, exempelvis vid efterbehandling av filmremsor. Den kan användas som hängare eller vikt genom att förses med en tyngre skruv och mutter eller motsvarande. Krokarna kan se klena ut, men har i min användning varit tillräckligt robusta för både film och vikt.","3種類目はフィルムとの接触を最小限に抑えたハンガーで、フィルム片の後処理などに適している。ハンガーとしても、重いボルトとナットなどを加えて重りとしても使える。細く見えるが、私の使用経験ではフィルムと重りを支える十分な強度がある。"],"Hanger with a screw and nut as a weight":["Filmhängare med skruv och mutter som vikt","ボルトとナットを重りにしたハンガー"],"Film squeegee":["Filmavtorkare","フィルムスクイージー"],"As a bonus I’ve provided a film squeegee. Glue the parts together and fit in a mini windshield wiper. You may alter the height of \"film squeegee_3\" so it holds the wiper firmly.":["Som bonus finns en filmavtorkare. Limma samman delarna och montera ett litet torkarblad. Höjden på \"film squeegee_3\" kan anpassas så att torkarbladet sitter stadigt.","追加でフィルム用スクイージーも用意した。部品を接着し、小型のワイパーブレードを取り付ける。「film squeegee_3」の高さを調整してブレードをしっかり固定できる。"],"The film clips, hanger and squeegee":["Filmklämmor, filmhängare och avtorkare","クリップ、ハンガー、スクイージー"],"For the clips":["Till filmklämmorna","クリップ用"],"You need the spring from a clothespin to put the two halves together.":["En fjäder från en klädnypa för att sätta samman de båda halvorna.","2つの部品を組み合わせるための洗濯ばさみのばね。"],"Weight, e.g. 16 mm screw/M8":["Vikt, exempelvis 16 mm skruv/M8","重り（例：16 mm/M8ボルト）"],"For the squeegee":["Till filmavtorkaren","スクイージー用"],"Mini windshield wiper":["Litet torkarblad","小型ワイパーブレード"],"Printer":["Skrivare","プリンター"],"Rafts":["Rafts","ラフト"],"Doesn't matter":["Valfritt","任意"],"Versions and STL files":["Versioner och STL-filer","各バージョンとSTLファイル"],"Additional material needed":["Övrigt material","追加材料"],"Macro/copy stand is suitable for any kind of macro photography, including the digitization of negatives/positives.":["Makro- och reprostativet lämpar sig för alla typer av makrofotografering, inklusive digitalisering av negativ och positiv.","マクロ・複写スタンドは、ネガ・ポジフィルムのデジタル化を含む、あらゆるマクロ撮影に適している。"],"Materials needed":["Material","必要な材料"],"Print settings":["Utskriftsinställningar","プリント設定"],"Instructions":["Monteringsanvisningar","組み立て手順"],"Original print-settings image":["Originalbild: utskriftsinställningar","元画像：プリント設定"],"Original assembly photograph":["Originalbild: montering","元画像：組み立て"],"Support my work on Ko-fi":["Stöd mitt arbete via Ko-fi","Ko-fiで活動を支援"],"Praktica B lens with the M42 conversion":["Praktica B-objektivet med M42-konverteringen","M42変換後のPraktica Bレンズ"],"Converted lens mounted on a Contax camera":["Det konverterade objektivet monterat på en Contax","Contaxカメラに装着した変換レンズ"],"Macro/Copy Stand":["Makro- och reprostativ","マクロ・複写スタンド"],"Reproduction and macro photography":["Reproduktion och makrofotografering","複写・マクロ撮影"],"The assembled stand":["Det monterade stativet","組み立てたスタンド"],"Photographic equipment · 3D-printed fittings":["Fotografisk utrustning · 3D-utskrivna fästen","写真機材・3Dプリント部品"],"A compact stand for photographing film, prints and small objects.":["Ett kompakt stativ för fotografering av film, fotografiska kopior och små föremål.","フィルム、プリント、小さな物体の撮影に使うコンパクトなスタンド。"],"A wooden base and a metal column form the stand. Printed fittings hold the column and the height-adjustable camera mount in place. A separate collar limits the downward travel of the camera mount.":["En träplatta och en metallpelare bildar stativet. Utskrivna fästen håller pelaren och det höjdjusterbara kamerafästet på plats. En separat stoppring begränsar kamerafästets nedåtgående rörelse.","木製の台座と金属製の支柱で構成される。3Dプリント部品で支柱と高さ調整式のカメラマウントを固定し、別のストッパーリングで下降範囲を制限する。"],"The base can hold a light panel and a film holder for digitising negatives. With the panel removed, the same stand can be used for macro photography and copying prints.":["På bottenplattan ryms en ljuspanel och en filmhållare för digitalisering av negativ. Utan ljuspanelen kan samma stativ användas för makrofotografering och avfotografering av kopior.","台座にライトパネルとフィルムホルダーを置いてネガをデジタル化できる。ライトパネルを外せば、マクロ撮影やプリントの複写にも使える。"],"Height-adjustable camera mount":["Höjdjusterbart kamerafäste","高さ調整式カメラマウント"],"Base and light panel":["Bottenplatta och ljuspanel","台座とライトパネル"],"Base, feet and fasteners":["Bottenplatta, fötter och fästen","台座、脚、固定部品"],"Model and parts on Printables":["Modell och delar på Printables","Printablesのモデルと部品"],"Clicks":["Klick","クリック"],"Layer height":["Lagerhöjd","積層ピッチ"],"Infill":["Fyllnadsgrad","充填率"],"Supports":["Stöd","サポート"],"Reused component":["Återanvänd komponent","再利用部品"],"Yes":["Ja","あり"],"No":["Nej","なし"],"Original description on Printables":["Originalbeskrivning på Printables","Printablesの原文"],"Construction details":["Konstruktionsdetaljer","構造の詳細"],"Shutter closed":["Slutaren stängd","シャッター閉"],"Cartridge arrangement":["Filmkassetternas placering","フィルムカートリッジの配置"],"Film gate and steel-wire feeler":["Bildmask och ståltråd för perforering","画面枠とパーフォレーション検出用鋼線"],"Shift mechanism":["Shiftmekanism","シフト機構"],"Interchangeable formats":["Utbytbara bildformat","交換可能な画面サイズ"],"Centred and shifted pinhole":["Centrerat och förskjutet hål","中心とシフト位置のピンホール"],"Previous diptych":["Föregående diptyk","前の二連作"],"Next diptych":["Nästa diptyk","次の二連作"],"The interchangeable front accepts a pinhole, a Holga lens or a Pentax 6×7 lens mount. A matte screen holder is available for more precise composition.":["Den utbytbara fronten tar ett hål, ett Holga-objektiv eller ett Pentax 6×7-fäste. En mattskivehållare möjliggör noggrannare komposition.","交換式のフロントにはピンホール、Holgaレンズ、Pentax 6×7マウントを装着できる。より正確な構図のためにマットスクリーンホルダーも用意されている。"],"The mount is printed in PETG. Adjustable hooks secure the magazine, and worn parts can be replaced individually. The recommended 0.3 mm pinhole gives f/167.":["Fästet skrivs ut i PETG. Justerbara hakar håller filmmagasinet på plats, och slitna delar kan ersättas separat. Det rekommenderade hålet på 0,3 mm ger f/167.","マウントはPETGで出力する。調整式のフックでマガジンを固定し、摩耗した部品は個別に交換できる。推奨する0.3mmのピンホールはf/167。"],"Diptychs":["Diptyker","二連作"],"Four diptychs":["Fyra diptyker","4組の二連作"],"Select a diptych":["Välj en diptyk","作品を選ぶ"],"Original text":["Originaltext","原文"],"Lith print · 686.22":["Lithkopia · 686.22","リスプリント · 686.22"],"Messehalle, View · 842–30":["Mässhallen, vy · 842–30","展示ホール、全景 · 842–30"],"Motorenprüfstand · 842–41":["Motortestbänk · 842–41","エンジン試験台 · 842–41"],"Five photographs":["Fem fotografier","5点の写真"],"Print reproduction forthcoming":["Reproduktion av originalkopian tillkommer","オリジナルプリントの複写は後日掲載"],"Lith prints. Reproductions of the original prints will replace the current images.":["Lithkopior. Reproduktioner av originalkopiorna ersätter de nuvarande bilderna.","リスプリント。現在の画像はオリジナルプリントの複写に差し替える予定。"],"Großer Windkanal · 842–43":["Vindtunnel · 842–43","大型風洞 · 842–43"],"Messehalle, Detail · 842–36":["Mässhallen, detalj · 842–36","展示ホール、部分 · 842–36"],"Trudelturm · 842–39":["Spinntorn · 842–39","トゥルーデル塔 · 842–39"],"Five photographs from Berlin were shown in the group exhibition Summan av tiden (The Sum of Time), Galleri Sandelin, Stockholm, 2024.":["Fem fotografier från Berlin visades i grupputställningen Summan av tiden, Galleri Sandelin, Stockholm, 2024.","ベルリンで撮影した5点を、2024年にストックホルムのGalleri Sandelinで開催されたグループ展「Summan av tiden（時間の総和）」で展示した。"],"Published work":["Publicerade verk","発表作品"],"Science education":["Naturvetenskaplig undervisning","科学教育"],"Comparative education":["Jämförande utbildning","比較教育"],"Data visualisation":["Datavisualisering","データ可視化"],"Skip to content":["Till innehållet","本文へ"],"Main":["Huvudmeny","メインメニュー"],"Selected work":["Urval","主な作品と研究"],"Index":["Översikt","一覧"],"About":["Om mig","プロフィール"],"Language":["Språk","言語"],"Further information":["Mer information","関連情報"],"CV":["CV","略歴"],"Contact":["Kontakt","連絡先"],"Enlarged photograph":["Förstorad bild","写真の拡大表示"],"Close":["Stäng","閉じる"],"Close enlarged photograph":["Stäng förstoringen","拡大表示を閉じる"],"Previous photograph":["Föregående fotografi","前の写真"],"Next photograph":["Nästa fotografi","次の写真"],"Enlarge":["Förstora","拡大する"],"Related work and sources":["Relaterade arbeten och källor","関連する作品と資料"],"You are here":["Du är här","現在のページ"],"Fields of work":["Områden","分野"],"Japan, 2026. Open the sequence from the first photograph.":["Japan, 2026. Visa serien från första bilden.","「日本、2026年」を最初の写真から見る"],"View sequence":["Visa serien","シリーズを見る"],"Jump to section":["Gå till avsnitt","項目へ移動"],"A pinhole camera with shift.":["En hålkamera med förskjutbart hål.","シフト機構付きのピンホールカメラ。"],"Stockholm, Sweden":["Stockholm, Sverige","スウェーデン、ストックホルム"],"My work has moved between medical research, pharmaceutical development and science education. At Vetenskapens Hus I work with teachers, students and researchers on ways to explore scientific questions in practice.":["Jag har arbetat med medicinsk forskning, läkemedelsutveckling och naturvetenskaplig undervisning. På Vetenskapens Hus utforskar jag tillsammans med lärare, elever, studenter och forskare hur man kan undersöka naturvetenskapliga frågor i praktiken.","医学研究、医薬品開発、理科教育に携わってきた。現在は Vetenskapens Hus で、教員や生徒、学生、研究者とともに、科学の問いを実際に手を動かしながら探究する方法を考えている。"],"I make photographs, build cameras and develop tools for use in the darkroom. I have also worked with other photographers as an editor and interviewer through Gruppo F.":["Jag fotograferar, bygger kameror och utvecklar redskap för mörkrummet. I Gruppo F har jag också arbetat med andra fotografer som redaktör och intervjuare.","写真を撮り、カメラを作り、暗室で使う道具を開発している。Gruppo F では、編集やインタビューを通じてほかの写真家たちとも仕事をしてきた。"],"Presentation":["Visningssätt","表示方法"],"Spreads":["Uppslag","見開き"],"Single frames":["En bild i taget","一枚ずつ"],"Previous":["Föregående","前へ"],"Next":["Nästa","次へ"],"View the full sequence":["Visa hela serien","シリーズ一覧"],"Digital colour":["Digital färg","デジタルカラー"],"Photographic archive":["Bildarkiv","写真アーカイブ"],"Archive":["Bildarkiv","アーカイブ"],"Photographic collections":["Bildsamlingar","写真のコレクション"],"Archive pages":["Sidor i bildarkivet","アーカイブのページ"],"A note":["Anteckning","覚え書き"],"Photographer’s note":["Fotografens anteckning","撮影者の覚え書き"],"Photograph alone":["Visa bara fotografiet","写真のみを表示"],"Record sleeve":["Skivomslag","レコードジャケット"],"Camera · PiCa135":["Kamera · PiCa135","使用カメラ・PiCa135"],"Seen from above, a figure in a white hat walks along a pavement. A car with a light roof appears at the lower edge of the print.":["Sett uppifrån går en person i vit hatt längs en trottoar. I bildens nederkant syns en bil med ljust tak.","上から見下ろした歩道を白い帽子の人物が歩いている。写真の下端には、明るい色の屋根の車が見える。"],"Pale circles of paving stones seen from above, with a tree and its shadow.":["Ljusa cirklar i en stenläggning sedd uppifrån. Ett träd och dess skugga.","上から見た石畳に白っぽい円が並び、木が一本、影を落としている。"],"A dark figure with one foot lifted and a single pine against a pale sky. The edges of the warm-toned print are visible.":["En mörk gestalt med ena foten lyft och en ensam tall mot ljus himmel. Den varmtonade kopians kanter syns.","片足を浮かせた黒い人影と、明るい空を背にした松の木。温かみのあるプリントの縁が見える。"],"In Tokyo, a man carrying a closed umbrella crosses an open expanse of gravel. Trees and tall buildings fill the background.":["En man med ett hopfällt paraply korsar en öppen grusplan i Tokyo. Bakom honom syns träd och höga byggnader.","東京の広い砂利敷きの広場を、閉じた傘を手にした男性が横切る。背後には木々と高層ビルが並ぶ。"],"A figure with a pale parasol on a dune above the sea.":["En person med ett ljust parasoll på en sanddyn ovanför havet.","海を見下ろす砂丘に、明るい色の日傘を差した人が立っている。"],"Two figures with parasols on a slope descending to the right.":["Två gestalter med parasoll på en sluttning som faller åt höger.","右に向かって下る斜面に日傘を差した人が二人。"],"Figures scattered along a ridge rising to the right.":["Människor längs en ås som stiger åt höger.","右に向かって高くなる稜線に、人が点々と並んでいる。"],"A narrow break in a concrete wall, with the sea and sky beyond.":["En smal öppning i en betongmur. Bortom den syns hav och himmel.","コンクリートの壁に細い隙間があり、その向こうに海と空が広がる。"],"A dark hat silhouetted against a distant mountain, with water below.":["En mörk hatt i silhuett mot ett avlägset berg. Vatten nedanför.","遠くの山を背景に浮かぶ黒い帽子のシルエット。その下には水面が広がる。"],"A rounded black shape in the foreground facing the mountain.":["En mörk, rundad form i förgrunden framför berget.","山を望む手前に丸みを帯びた黒い形がある。"],"Reeds at the edge of a lake in fog.":["Vass vid en dimhöljd sjö.","霧のかかった湖のほとりに生える葦。"],"Branches crossing a pale sky.":["Grenar mot en ljus himmel.","明るい空を横切る木の枝。"],"A curved road and a large sphere in the night fog.":["En vägkrök och ett stort klot i nattdimman.","夜霧の中のカーブと大きな球形の構造物。"],"A horse in silhouette by a line of trees.":["En häst i silhuett intill en rad träd.","木立のそばに浮かぶ馬のシルエット。"],"An empty square and the rounded corner of an apartment building.":["Ett tomt torg och ett bostadshus med rundat hörn.","人のいない広場と、角が丸い集合住宅。"],"Two metal cabinets on a brick wall.":["Två plåtskåp på en tegelvägg.","れんがの壁に取り付けられた二つの金属製の箱。"],"Layered vertical forms and an opening in a concrete structure.":["Lodräta former i flera skikt och en öppning i en betongkonstruktion.","何層にも重なる縦の形とコンクリート構造物の開口部。"],"Lowlands by Pål Nyberg with the photograph Concrete on the sleeve.":["Pål Nybergs Lowlands med fotografiet Concrete på omslaget.","Pål Nyberg の『Lowlands』。ジャケットに写真「Concrete」が使われている。"],"Triangles of light and shadow across a purple wall.":["Trianglar av ljus och skugga på en lila vägg.","紫色の壁に光と影がつくる三角形。"],"AIKA: Tila by Sulkunen & Toivanen with the photograph 20.3 on the sleeve.":["Sulkunen och Toivanens AIKA: Tila med fotografiet 20.3 på omslaget.","Sulkunen & Toivanen の『AIKA: Tila』。ジャケットに写真「20.3」が使われている。"],"PiCa135 with the shutter open and the pinhole visible.":["PiCa135 med öppen slutare och synligt hål.","シャッターが開き、ピンホールが見える PiCa135。"],"A curling strip of photographs printed on thermal paper.":["En böjd remsa termopapper med fotografier.","写真を印刷した感熱紙の帯が丸まっている。"],"A strip of photographs emerging from a label printer.":["En remsa fotografier matas ut ur en etikettskrivare.","ラベルプリンターから写真の帯が出てくるところ。"],"Hands turning a small three-dimensional object in a classroom.":["Händer som vänder på ett litet tredimensionellt föremål i ett klassrum.","教室で小さな立体を回している両手。"],"An angle gauge and ruler above a curved model.":["En vinkelmätare och en linjal över en välvd modell.","曲面のある模型の上に置かれた角度計と定規。"],"Gunnar Smoliansky at a café, in a black-and-white photograph.":["Gunnar Smoliansky på ett kafé, fotograferad i svartvitt.","カフェで撮影したグンナル・スモリアンスキーのモノクロ写真。"],"A Hasselblad film magazine fitted with a pinhole front.":["Ett filmmagasin från Hasselblad med hålkamerafront.","ピンホールを取り付けたハッセルブラッドのフィルムマガジン。"],"Exposure controls on the Android version of Laptopogram.":["Inställningar för exponering i Androidversionen av Laptopogram.","Android 版 Laptopogram の露光設定画面。"],"Remaining development time on the film timer.":["Timern visar återstående framkallningstid.","フィルムの現像時間をカウントダウンするタイマー。"],"An arrangement of repeated geometric lines on a dark field.":["Upprepade geometriska linjer mot en mörk bakgrund.","暗い背景に幾何学的な線が繰り返し並んでいる。"],"Level meters and oscilloscope traces on a sound display.":["Nivåmätare och oscilloskopkurvor på en ljudskärm.","音を表示する画面に並んだレベルメーターとオシロスコープの波形。"],"Three studies for displaying simulated rainfall on a phone.":["Tre förslag till hur simulerat regn kan visas på en telefon.","模擬降雨データをスマートフォンに表示する三つの案。"],"Photography":["Fotografi","写真"],"Makerspace":["Makerspace","ものづくり"],"Research":["Forskning","研究"],"Single photographs":["Enskilda fotografier","単写真"],"Sequences":["Bildserier","写真シリーズ"],"Writing & conversations":["Texter och samtal","文章と対話"],"Cameras & adaptations":["Kameror och anpassningar","カメラの製作と改造"],"Darkroom & print":["Mörkrum och utskrifter","暗室とプリント"],"Patterns & signals":["Mönster och signaler","模様と信号"],"Learning & teaching":["Lärande och undervisning","学びと授業"],"Educational development":["Pedagogisk utveckling","教材開発と教育連携"],"Earlier research":["Tidigare forskning","これまでの研究"],"Lith print":["Lithkopia","リスプリント"],"Tokyo":["Tokyo","東京"],"Toned darkroom print on Fomatone":["Tonad mörkrumskopia på Fomatone","Fomatone 印画紙に暗室で焼き付け、調色"],"Toned print":["Tonad kopia","調色プリント"],"Japan, 2026":["Japan, 2026","日本、2026年"],"Six photographs":["Sex fotografier","全6点"],"Monochrome studies":["Monokroma studier","モノクロの習作"],"Review in Lira":["Recension i Lira","『Lira』のレビュー"],"Listen on Bandcamp":["Lyssna på Bandcamp","Bandcampで聴く"],"A conversation with Gunnar Smoliansky":["Ett samtal med Gunnar Smoliansky","グンナル・スモリアンスキーとの対話"],"Interview, 2009":["Intervju, 2009","インタビュー、2009年"],"The conversation was revised in consultation with Smoliansky and published on The F Blog in January 2009.":["Intervjun bearbetades i samråd med Smoliansky och publicerades på The F Blog i januari 2009.","本人と相談しながら原稿に手を入れ、2009年1月に The F Blog に掲載した。"],"The interview in The F Blog":["Läs intervjun på The F Blog","The F Blog でインタビューを読む"],"With Joakim Sebring":["Med Joakim Sebring","ヨアキム・セブリングとの共作"],"Reminiscences of the Silent Landscape":["Ett utbyte av fotografier och texter","静かな風景の記憶"],"Exhibition and editorial work":["Utställning och redaktionellt arbete","展覧会と編集"],"Collective":["Fotografkollektiv","写真家集団"],"A conversation between photographers":["Ett samtal mellan fotografer","写真家同士の対話"],"Pinhole camera with shift, 2020":["Hålkamera med förskjutbart hål, 2020","シフト機構付きピンホールカメラ、2020年"],"Pinhole camera":["Hålkamera","ピンホールカメラ"],"PiCa135, shutter open":["PiCa135 med öppen slutare","シャッターを開けた PiCa135"],"How can you include more of a building without tilting the camera?":["Hur får man med mer av en byggnad utan att luta kameran?","カメラを傾けずに、建物の上のほうまで画面に収めるにはどうすればよいだろう。"],"The pinhole slides upwards while the film stays vertical. This raises the framing and keeps the vertical lines of the building parallel.":["Hålet kan förskjutas uppåt medan filmplanet står kvar lodrätt. Då flyttas utsnittet uppåt och byggnadens lodräta linjer förblir parallella.","フィルム面を垂直に保ったままピンホールを上にずらす。すると、建物の垂直線が平行なまま、写る範囲が上に移る。"],"Two ordinary 35 mm cartridges carry the film. A steel wire clicks against the perforations as the film advances. Changing the gate changes the format.":["Filmen löper mellan två vanliga småbildskassetter. En ståltråd klickar mot perforeringen när filmen dras fram. Bildformatet bestäms av en utbytbar mask.","フィルムは市販の35 mmフィルムのパトローネ2本の間を通る。フィルムを送ると、鋼線の先がパーフォレーションに触れてカチッと鳴る。マスクを交換すれば画面の大きさも変えられる。"],"Photograph · Concrete":["Fotografi · Concrete","写真「Concrete」"],"Assembly manual (PDF)":["Monteringsanvisning (PDF)","組み立て説明書（PDF）"],"Parts on Printables":["Delar på Printables","Printables の部品データ"],"Hasselblad film magazine mount":["Fäste för Hasselblads filmmagasin","ハッセルブラッド用フィルムマガジンの取付枠"],"Hasselblad C12 and C16":["Hasselblad C12 och C16","ハッセルブラッド C12・C16"],"Modular camera":["Modulkamera","組み替え式カメラ"],"Film magazine with a pinhole front":["Filmmagasin med hålkamerafront","ピンホールを取り付けたフィルムマガジン"],"What remains of a camera when you remove the body?":["Hur mycket av en kamera finns kvar när man tar bort kamerahuset?","カメラからボディーを取り去ると、何が残るだろう。"],"The magazine already holds and transports the film. A printed mount uses the original mechanism to attach a pinhole or an interchangeable optical front. Adjustable hooks secure the two parts.":["Magasinet håller redan filmen på plats och sköter frammatningen. Ett 3D-utskrivet fäste utnyttjar den befintliga mekanismen för att ansluta en front med hål eller utbytbar optik. Justerbara hakar håller samman delarna.","フィルムを保持して巻き上げる仕組みは、すでにマガジンに備わっている。3Dプリンターで作った枠を使い、元の機構を生かして、ピンホールや交換式の光学系を取り付けられるようにした。接合部は調節できるフックで固定する。"],"Focusing screen adapter":["Adapter för mattskivan","ピントグラス用アダプター"],"Focus correction":["Fokusjustering","ピント補正"],"When the viewfinder and the film disagree":["När sökarbilden och bilden på filmen har olika skärpeplan","ファインダーで合わせたピントがフィルム上でずれるとき"],"A focusing error with the Escura Hasselback led to a small correction. The adapter changes the position of the focusing screen to account for the difference between the viewing plane and the film plane.":["Med Escura Hasselback hamnade skärpan på fel ställe. Jag korrigerade avvikelsen med en adapter som flyttar mattskivan så att skärpan i sökaren stämmer med skärpan på filmen.","Escura Hasselback で生じたピントのずれを、小さなアダプターで補正した。ピントグラスの位置を変えて、ファインダーで見た像とフィルムに写る像のピントを一致させる。"],"Focusing screen adapter on Printables":["Adaptern på Printables","Printables のピントグラス用アダプター"],"Camera adapters":["Kameraadaptrar","カメラ用アダプター"],"Optics and mechanical design":["Optik och mekanik","光学と機械設計"],"Reversible fittings":["Återställbara ändringar","元に戻せる改造"],"A reversible conversion":["En ombyggnad som går att återställa","元に戻せる改造"],"A Praktica B 50 mm f/2.4 lens can be adapted to a camera with an M42 mount while keeping the original parts intact. The same collection includes small fittings and battery cases.":["Ett Praktica B 50 mm f/2,4 kan anpassas till en kamera med M42-fattning med originaldelarna i behåll. I samma samling finns små fästen och batterihållare.","Praktica B 50 mm F2.4 の元の部品を残したまま、M42マウントのカメラで使えるようにした。同じコレクションには、小さな取付具や電池ケースもある。"],"Designs on Printables":["Konstruktioner på Printables","Printables に公開した設計"],"9 × 12 cm reflex camera":["Spegelreflexkamera för 9 × 12 cm","9 × 12 cm判一眼レフカメラ"],"In progress":["Pågår","作業中"],"Restoring the camera":["Att restaurera kameran","カメラの修復"],"Work on this camera began with the mirror and shutter mechanisms. A separate question is whether a new back could take contemporary sheet-film holders.":["Arbetet började med spegeln och slutarmekanismen. En annan fråga är om ett nytt bakstycke kan göra det möjligt att använda dagens bladfilmskassetter.","まずミラーとシャッターの機構を調べた。新しいバックを作れば、現在のシートフィルムホルダーも使えるだろうか。"],"Restoration in progress.":["Restaureringen pågår.","修復作業は続いている。"],"Camera notes":["Anteckningar om kameran","カメラについての覚え書き"],"Photographic paper and a screen":["Fotopapper och en bildskärm","印画紙とディスプレイ"],"Exposure":["Exponering","露光"],"Laptopogram on Android":["Laptopogram för Android","Android 版 Laptopogram"],"Can a screen expose photographic paper?":["Går det att exponera fotopapper med en bildskärm?","ディスプレイの光で印画紙を露光できるだろうか。"],"A phone or computer screen is the light source. Test strips help establish the exposure before making a print on black-and-white photographic paper. The controls adjust orientation, brightness and time.":["Skärmen på en telefon eller dator fungerar som ljuskälla. Med provremsor bestämmer man exponeringen innan man gör en kopia på svartvitt fotopapper. Det går att justera bildens orientering, skärmens ljusstyrka och exponeringstiden.","スマートフォンやパソコンの画面を光源にする。モノクロ印画紙に焼き付ける前に、テストピースで露光を決める。画像の向き、画面の明るさ、露光時間を調整できる。"],"Open Laptopogram":["Öppna Laptopogram","Laptopogram を開く"],"Downloads and notes":["Hämta programmet och läs mer","ダウンロードと解説"],"Film development":["Filmframkallning","フィルム現像"],"Processing":["Framkallning","現像"],"During development":["Under framkallningen","現像中の画面"],"What do you need to see once the film is in the tank?":["Vad behöver man se när filmen väl ligger i dosan?","フィルムをタンクに入れた後、画面には何が必要だろう。"],"Film, developer, dilution and temperature belong to preparation. Once development begins, the display concentrates on the time left and when to agitate the tank.":["Film, framkallare, spädning och temperatur hör till förberedelserna. När framkallningen börjar visar timern hur lång tid som är kvar och när det är dags att agitera.","フィルムや現像液の種類、希釈率、温度は、準備の段階で決めておく。現像が始まったら、残り時間と次にタンクを攪拌するタイミングを表示する。"],"Thermal printing":["Termoutskrift","感熱印刷"],"Photographs on a continuous paper strip":["Fotografier på en sammanhängande pappersremsa","一本の紙に続けて印刷した写真"],"What could a label printer do with a sequence of photographs?":["Vad kan man göra med en etikettskrivare och en serie fotografier?","ラベルプリンターで一連の写真を印刷したら、どうなるだろう。"],"A series of small monochrome images comes out on one continuous strip of thermal paper. The length of the sequence determines the length of the print.":["De små monokroma bilderna skrivs ut efter varandra på en sammanhängande remsa termopapper. Bildföljden bestämmer hur lång utskriften blir.","小さなモノクロ写真が一本の感熱紙に次々と印刷される。写真の連なりがプリントの長さを決める。"],"A browser prepares the image data. A local Windows program passes the printer commands to a Datamax–O’Neil MP Compact4 Mark II over USB.":["Bilddata förbereds i webbläsaren. Ett lokalt Windowsprogram skickar skrivarkommandona via USB till en Datamax–O’Neil MP Compact4 Mark II.","ブラウザーで画像データを準備し、パソコン上の Windows アプリから USB 経由で Datamax–O’Neil MP Compact4 Mark II に印刷コマンドを送る。"],"Printer and test prints":["Skrivaren och provutskrifterna","プリンターと試し刷り"],"Geometric patterns":["Geometriska mönster","幾何学模様"],"Geometry":["Geometri","幾何学"],"Asanoha":["Asanoha","麻の葉"],"Can a pattern grow from its own lines?":["Kan ett mönster växa fram ur sina egna linjer?","模様を形づくる線から、新たな模様が生まれるだろうか。"],"The transformation begins at the centre of a Japanese geometric pattern. Each step replaces line segments in the existing figure. The original motif gradually changes as the new construction spreads outwards.":["Förändringen börjar i mitten av ett japanskt geometriskt mönster. I varje steg ersätts linjestycken i den befintliga figuren. Det ursprungliga motivet förändras gradvis när konstruktionen breder ut sig.","日本の幾何学模様の中心から変化が始まる。一段階ごとに図形の線分を置き換えていく。変化が外側へ広がるにつれ、元の模様も少しずつ姿を変える。"],"Windows version and notes":["Windowsversion och beskrivning","Windows 版と解説"],"Sound visualisation":["Visualisering av ljud","音の可視化"],"Prototype":["Prototyp","試作"],"Studio Rack interface study":["Ett förslag till gränssnitt för Studio Rack","Studio Rack の画面設計案"],"What changes when the same sound is seen at several time scales?":["Vad händer när man ser samma ljud i flera tidsskalor?","同じ音を異なる時間の尺度で見ると、何が変わるだろう。"],"A stereo signal drives level meters, oscilloscope traces and a frequency spectrum. A scrolling spectrogram lets a sound leave a longer trace.":["En stereosignal visas som nivåer, vågformer och frekvensspektrum. I ett rullande spektrogram dröjer spåren av ljudet kvar längre.","ステレオ信号をレベルメーター、オシロスコープの波形、周波数スペクトルで表示する。スクロールするスペクトログラムには、音の痕跡がより長く残る。"],"Interface prototype.":["Prototyp av gränssnittet.","画面の試作段階。"],"Development notes":["Utvecklingsanteckningar","開発ノート"],"Rainfall and measurement":["Att mäta regn","雨の計測"],"Concept":["Koncept","構想"],"Interface studies using simulated data":["Förslag till gränssnitt med simulerade data","シミュレーションデータを使った画面案"],"Could a surface register the impacts of individual raindrops?":["Kan en yta registrera nedslagen från enskilda regndroppar?","一粒ずつの雨の衝撃を、受け止める面で捉えられるだろうか。"],"A proposed piezoelectric surface would turn impacts into electrical signals. The interface explores how to display their timing and intensity.":["Tanken är att en piezoelektrisk yta ska omvandla nedslagen till elektriska signaler. Gränssnittet visar hur dropparnas tidpunkter och anslagsstyrka skulle kunna återges.","圧電素子を使った面で雨粒の衝撃を電気信号に変える構想。雨粒が当たった時刻と衝撃の強さを画面にどう表すかを試している。"],"The demonstration uses simulated values. Calibration and physical measurements remain open questions.":["Demonstrationen använder simulerade värden. Kalibrering och praktiska mätningar återstår.","デモでは模擬データを使っている。校正と実測は今後の課題。"],"View simulation":["Visa simuleringen","シミュレーションを見る"],"Learning through contrast":["Att lära genom kontraster","違いから学ぶ"],"Mathematics education in Japan and Sweden":["Matematikundervisning i Japan och Sverige","日本とスウェーデンの数学教育"],"Sweden and Japan":["Sverige och Japan","スウェーデンと日本"],"A model in a mathematics workshop, Japan, 2026":["En modell vid en matematikworkshop i Japan, 2026","数学のワークショップで使った模型。日本、2026年"],"How can a teacher give a lesson a clear structure and still leave room for students’ own ideas?":["Hur kan läraren ge lektionen en tydlig struktur och samtidigt lämna utrymme för elevernas egna idéer?","授業の流れを明確に組み立てながら、生徒が自分の考えを育てる余地をどう残せるだろうか。"],"In four workshops in Japan, students were given a 3D-printed object. They proposed interpretations, decided what to measure and compared their mathematical models.":["Vid fyra workshoppar i Japan fick eleverna ett 3D-utskrivet föremål. De föreslog olika tolkningar, bestämde vad de skulle mäta och jämförde sina matematiska modeller.","日本で行った4回のワークショップでは、生徒たちに3Dプリンターで作った立体を渡した。生徒たちはそれぞれの見方を出し合い、何を測るかを決め、考えた数学的モデルを比較した。"],"The activities drew on Structured Problem Solving, in which students’ reasoning becomes part of a shared classroom discussion. Analysis of the workshop material continues.":["Arbetet byggde på strukturerad problemlösning, där elevernas resonemang blir en del av det gemensamma samtalet i klassen. Analysen av materialet från workshopparna fortsätter.","活動の土台にしたのは、生徒一人ひとりの考えを学級全体での話し合いにつなげる問題解決型の授業である。ワークショップの記録は引き続き分析している。"],"With Dr Kentaro Nagahara, Institute of Science Tokyo. Supported by the Scandinavia–Japan Sasakawa Foundation.":["I samarbete med dr Kentaro Nagahara vid Institute of Science Tokyo. Med stöd av Scandinavia–Japan Sasakawa Foundation.","東京科学大学の Kentaro Nagahara 先生との共同研究。Scandinavia–Japan Sasakawa Foundation の助成を受けている。"],"Workshop photographs and project notes":["Fotografier och anteckningar från workshopparna","ワークショップの写真と記録"],"Objects for thinking":["Föremål att tänka med","考えるための道具"],"Learning through touch":["Att lära genom beröring","触れて学ぶ"],"Research with Björn Hedin":["Forskning tillsammans med Björn Hedin","Björn Hedin との共同研究"],"With Björn Hedin":["Med Björn Hedin","Björn Hedin と"],"What becomes easier to reason about when an idea can be held in the hand?":["Vad blir lättare att resonera om när man kan hålla en idé i handen?","考えを手に取れる形にすると、どんなことが話し合いやすくなるだろう。"],"This work examines how learners use physical representations in science and mathematics. The focus is on what happens as learners handle an object, measure it and explain their reasoning to one another.":["Vi undersöker hur elever använder fysiska modeller i naturvetenskap och matematik. Vi intresserar oss särskilt för vad som händer när de hanterar ett föremål, mäter det och förklarar sina resonemang för varandra.","理科や数学を学ぶときに、学習者が具体物をどのように使うかを調べている。特に、手に取って動かしたり、測ったり、考え方を互いに説明したりする場面に注目している。"],"Data into objects":["När data blir föremål","データを立体にする"],"Teaching materials":["Undervisningsmaterial","教材"],"Classroom models":["Modeller för undervisning","授業用の模型"],"Exploring the geometry of a physical model":["Att undersöka en modells geometri","模型の形を測る"],"What would you measure first?":["Vad skulle du mäta först?","あなたなら、まず何を測りますか。"],"A printed model can give a group a common starting point. Different choices about where and how to measure it give the class something concrete to discuss.":["En 3D-utskriven modell kan ge gruppen en gemensam utgångspunkt. När eleverna väljer olika ställen och sätt att mäta på får klassen något konkret att diskutera.","3Dプリンターで作った模型を、グループ全員の共通の出発点にする。どこをどう測るか。生徒によって選択が違えば、その違いがクラスで話し合う具体的な題材になる。"],"Mathematics workshops in Japan":["Matematikworkshoppar i Japan","日本での数学ワークショップ"],"Maps and models":["Kartor och modeller","地図と模型"],"How does the map change when population becomes population density?":["Hur förändras kartan när vi visar befolkningstäthet i stället för folkmängd?","人口の地図を人口密度の地図に替えると、何が変わるだろう。"],"A column can represent the number of people in an area or the number per square kilometre. Keeping the map and changing the quantity gives a class two different ways to compare the same places.":["En stapel kan visa hur många som bor i ett område eller hur många som bor där per kvadratkilometer. Genom att behålla kartan och byta mått får klassen två sätt att jämföra samma platser.","柱の高さで、地域の総人口を表すことも、1平方キロメートル当たりの人口を表すこともできる。同じ地図で指標を替えると、同じ場所を二通りの方法で比べられる。"],"Japan Data to STL describes the method at prefecture level. The local atlases cover municipalities in Fukui, the Kashiwa area and districts of Stockholm.":["Japan Data to STL beskriver metoden på prefekturnivå. De lokala kartorna omfattar kommuner i Fukui, området kring Kashiwa och Stockholms stadsdelsområden.","Japan Data to STL では、都道府県を単位に方法を紹介している。地域別の地図では、福井県内の市町、柏市とその周辺、ストックホルム市の行政地区を取り上げている。"],"The geographical units differ between the atlases. Their size and administrative role matter when interpreting a comparison.":["De geografiska enheterna skiljer sig åt mellan kartorna. Både storlek och administrativ funktion har betydelse för hur jämförelsen kan tolkas.","地図によって地域の区切り方は異なる。比較した結果を読み取るときには、地域の広さや行政上の役割にも目を向けたい。"],"Japan Data to STL · Method":["Japan Data to STL · Metod","Japan Data to STL の方法"],"Kashiwa":["Kashiwa","柏市"],"Stockholm":["Stockholm","ストックホルム"],"Local Perspectives · Comparison":["Local Perspectives · Jämförelse","Local Perspectives で比較する"],"International STEAM collaboration":["Internationellt STEAM-samarbete","STEAM教育の国際連携"],"Science Tokyo and Vetenskapens Hus":["Science Tokyo och Vetenskapens Hus","東京科学大学と Vetenskapens Hus"],"Student-led workshops in Japan and Sweden":["Studentledda workshoppar i Japan och Sverige","日本とスウェーデンでの大学生主導のワークショップ"],"University students developed practical activities involving QR codes and holograms. They brought the activities to Stockholm to work with upper-secondary students at Vetenskapens Hus.":["Universitetsstudenter utvecklade praktiska aktiviteter med QR-koder och hologram. De tog med sig aktiviteterna till Stockholm och genomförde dem med gymnasieelever på Vetenskapens Hus.","大学生がQRコードやホログラムを使った体験型の活動を考案し、ストックホルムの Vetenskapens Hus で高校生と一緒に実施した。"],"My part in the collaboration included workshop development and coordination of the Swedish programme at Vetenskapens Hus, KTH and Stockholm University.":["Jag medverkade i utvecklingen av workshopparna och samordnade det svenska programmet vid Vetenskapens Hus, KTH och Stockholms universitet.","私はワークショップの開発に携わり、Vetenskapens Hus、スウェーデン王立工科大学（KTH）、ストックホルム大学でのプログラムを調整した。"],"Report from Science Tokyo":["Rapport från Science Tokyo","東京科学大学の報告"],"Neuropeptide Y and the Y1 receptor":["Neuropeptid Y och Y1-receptorn","ニューロペプチドYとY1受容体"],"Uppsala University":["Uppsala universitet","ウプサラ大学"],"Medical sciences":["Medicinsk vetenskap","医学"],"Doctoral research in medical sciences":["Avhandlingsarbete i medicinsk vetenskap","医学分野の博士課程での研究"],"My doctoral work concerned the neuropeptide Y family and the Y1 receptor. I completed my PhD at Uppsala University in 1994 and continued with postdoctoral research in Copenhagen and Sydney.":["Mitt avhandlingsarbete handlade om neuropeptid Y-familjen och Y1-receptorn. Jag disputerade vid Uppsala universitet 1994 och fortsatte sedan som postdoktor i Köpenhamn och Sydney.","博士課程ではニューロペプチドYファミリーとY1受容体について研究した。1994年にウプサラ大学で博士号を取得し、その後、コペンハーゲンとシドニーで博士研究員として研究を続けた。"],"Publications on Google Scholar":["Publikationer på Google Scholar","Google Scholar の論文一覧"],"Curriculum vitae":["CV","略歴"],"Drug discovery at Medivir":["Läkemedelsutveckling på Medivir","Medivir での創薬研究"],"Pharmaceutical research":["Läkemedelsforskning","創薬研究"],"From sequencing to drug discovery":["Från sekvensering till läkemedelsutveckling","塩基配列の解析から創薬へ"],"At Medivir I led a drug discovery project on chronic obstructive pulmonary disease and worked on sequencing technology and international research collaborations.":["På Medivir ledde jag ett läkemedelsprojekt om kroniskt obstruktiv lungsjukdom, KOL. Jag arbetade också med sekvenseringsteknik och internationella forskningssamarbeten.","Medivir では、慢性閉塞性肺疾患（COPD）を対象とする創薬プロジェクトを率いた。塩基配列の解析技術や国際共同研究にも携わった。"],"A wide pipe recedes towards the right. A drain grate lies in the foreground.":["Ett grovt rör sträcker sig bort åt höger. I förgrunden syns ett brunnsgaller.","太い管が右奥へと延びている。手前には排水口の格子が見える。"],"A row of tall windows faces an empty yard. A board leans against the wall on the left.":["En rad höga fönster vetter mot en tom gård. Till vänster står en skiva lutad mot väggen.","無人の中庭に面して、縦長の窓が並ぶ。左の壁に板が一枚立てかけてある。"],"A staircase curves up the stained surface of a concrete tower to a small landing.":["En trappa följer betongtornets rundning upp till en liten avsats. Mörka stråk löper nedför väggen.","コンクリートの塔に沿って階段が弧を描き、小さな踊り場へと続く。壁には黒い筋が残っている。"],"Berlin":["Berlin","ベルリン"],"Three photographs":["Tre fotografier","全3点"],"Together":["Tillsammans","三枚を並べて"],"Photographs · Berlin":["Bildserie · Berlin","写真シリーズ「ベルリン」"],"When we met in Stockholm in 2008, we talked about the darkroom and about photographs that are set aside for years.":["När vi sågs i Stockholm 2008 talade vi om mörkrummet och om bilder som blir liggande i åratal.","2008年にストックホルムで会ったとき、暗室のことや、何年も寝かせておく写真のことを話した。"],"In 2004 Joakim Sebring and I began sending each other prints. His were in colour, mine in black and white.":["2004 började Joakim Sebring och jag skicka kopior till varandra. Hans i färg, mina i svartvitt.","2004年、ヨアキム・セブリングと写真のプリントを送り合うようになった。彼はカラー、私はモノクロ。"],"The photographs became a sequence, with texts about places, journeys and childhood.":["Med tiden blev det en bildserie med texter om platser, resor och barndom.","やがて写真は、土地や旅、子どもの頃の記憶を綴った文章とともに、一つのシリーズになった。"],"I revisited the work on Gruppo F in January 2009, with Joakim’s agreement.":["I januari 2009 återkom jag till arbetet på Gruppo F med Joakims medgivande.","2009年1月、ヨアキムの了解を得て、Gruppo F でこの作品を再び取り上げた。"],"Several photographers from the Gruppo F circle exhibited together at Galleri Korn in Stockholm in 2007. The exhibition was called F12.":["Flera av fotograferna kring Gruppo F ställde ut tillsammans på Galleri Korn i Stockholm 2007. Utställningen hette F12.","2007年、Gruppo F にゆかりのある写真家たちがストックホルムの Galleri Korn でグループ展「F12」を開いた。"],"For The F Blog I selected photographs and portfolios and interviewed photographers.":["För The F Blog valde jag ut bilder och portföljer och intervjuade fotografer.","The F Blog では写真やポートフォリオを選び、写真家にインタビューした。"]};

Object.assign(translations,aboutTranslations,{"Copy link":["Kopiera länk","リンクをコピー"],"Link copied":["Länken kopierad","リンクをコピーしました"],"Copy this address":["Kopiera denna webbadress","このアドレスをコピーしてください"]});
Object.assign(translations,{"Full project notes":["Fullständiga projektanteckningar","プロジェクトの詳細"],"Full archive entry":["Hela arkivtexten","アーカイブの全文"],"Geography QA":["Geografisk kvalitetskontroll","地理データの品質確認"]});
for(const [id,path] of Object.entries({pica:"pica135",magazine:"hasselblad-mount",adapters:"camera-adapters",timer:"dev-timer",touch:"tangible-learning",objects:"japan-objects"})) contents[id].links.push(["Full project notes",project(path)]);
for(const [id,path] of Object.entries({smoliansky:"smoliansky",landscape:"hagkomster",gruppo:"gruppo-f"})) contents[id].links.push(["Full archive entry",root+"photography/archive/"+path+"/"]);
contents.data.links.push(["Geography QA",root+"local/geography-qa/"]);

const supported=['en','sv','ja'];
const prefKey='ikonta.v3.language';
let language='en';
try{
 const remembered=sessionStorage.getItem(prefKey);
 if(supported.includes(remembered))language=remembered
}catch{}
function t(source){
 if(language==='en'||!Object.hasOwn(translations,source))return source;
 return translations[source][language==='sv'?0:1]
}
function refreshChrome(){
 document.documentElement.lang=language;
 document.querySelectorAll('[data-ui]').forEach(n=>{n.textContent=t(n.dataset.ui)});
 document.querySelectorAll('[data-label]').forEach(n=>n.setAttribute('aria-label',t(n.dataset.label)));
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)))
}
function chooseLanguage(next){
 if(!supported.includes(next)||next===language)return;
 const noteOpen=$('.reflection')&&!$('.reflection').hidden;
 const y=window.scrollY;
 language=next;
 const [section,article,linkedLanguage]=location.hash.slice(1).split("/");
 if(section==="reflections"&&reflectionAnchor(article)&&supported.includes(linkedLanguage))history.replaceState(null,"","#reflections/"+article+"/"+next);
 try{sessionStorage.setItem(prefKey,next)}catch{}
 refreshChrome();
 render(true);
 if(noteOpen&&$('.reflection')){
  $('.reflection').hidden=false;
  $('.text-toggle').setAttribute('aria-expanded','true')
 }
 window.scrollTo(0,y)
}

const main=document.getElementById('main'), dialog=document.getElementById('zoom');
const $=sel=>document.querySelector(sel);
const arrow='<svg class="arr" width="21" height="14" viewBox="0 0 21 14" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h18m-6-6 6 6-6 6"/></svg>';
const external='<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10 10 2M3 2h7v7"/></svg>';
const escapeAttr=value=>String(value??"").replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const imageLabel=(id,desc)=>t(desc||alt[id]||Object.values(contents).find(c=>c.art===id)?.caption||Object.values(contents).find(c=>c.art===id)?.name||"Image");
const img=(id,desc,lazy=false)=>`<img src="${escapeAttr(assets[id])}" alt="${escapeAttr(imageLabel(id,desc))}" decoding="async"${lazy?' loading="lazy"':''}>`;
const placeholder=()=>`<div class="print-placeholder" role="img" aria-label="${t("Print reproduction forthcoming")}"><span>${t("Print reproduction forthcoming")}</span></div>`;
const zoomer=(id,caption='',list='')=>`<button type="button" class="zoomer" data-zoom="${escapeAttr(id)}" data-note="${escapeAttr(caption)}" data-set="${escapeAttr(list)}" aria-label="${escapeAttr(t('Enlarge')+' · '+imageLabel(id,caption))}">${img(id,alt[id]||caption)}</button>`;
const go=(href,label,cl='')=>`<a class="${cl}" href="${href}">${t(label)} ${arrow}</a>`;
const out=(href,label)=>`<a href="${href.replaceAll('&','&amp;')}" target="_blank" rel="noopener noreferrer">${t(label)} ${external}</a>`;
const ways=links=>`<nav class="ways" aria-label="${t('Related work and sources')}">${links.map(([label,href])=>href.startsWith('#')?go(href,label):out(href,label)).join('')}</nav>`;
const crumb=(a,desc)=>{const b=branchesFor(a)?.find(b=>b.groups.some(([label])=>label===desc));return `<nav class="crumb" aria-label="${t('You are here')}"><a href="#${a}">${t(sectionNames[a])}</a><span aria-hidden="true">/</span>${b?`<a href="#${a}/${b.id}">${t(b.title)}</a><span aria-hidden="true">/</span>`:''}${b&&topicIds[desc]?`<a href="${topicHref(a,b,desc)}">${t(desc)}</a>`:`<span>${t(desc)}</span>`}</nav>`};
const quietHead=label=>`<h1 class="sr">${t(label)}</h1>`;
const areaLink=(a,tag='h2')=>`<${tag} class="area-link">${go('#'+a,sectionNames[a])}</${tag}>`;
const areaPicker=selected=>`<h2 class="section-title">${t(sectionNames[selected])}</h2>`;
function home(){
 return quietHead("Selected work")+`
 <div class="opening"><figure class="home-photographs">
 <div class="pair">${img('1295-19')}${img('1295-27')}</div>
 <figcaption class="legend">${t('Japan, 2026')}</figcaption></figure></div>
 <p class="home-thought">${t("The familiar and the unfamiliar need not be opposites.")}</p>
 `
}
const activeMakerBranches=()=>makerBranches.filter(b=>b.groups.some(([,ids])=>ids.length));
const makerGroup=(label,ids,noted=true,href=null)=>`<section class="group"><h3>${href?`<a href="${href}">${t(label)}</a>`:t(label)}</h3><ul>${ids.map(id=>`<li><a href="#${id}"><span>${t(contents[id].name)}</span>${(noted&&contents[id].note)||contents[id].early?`<span class="note">${t(contents[id].note)}</span>`:''}</a></li>`).join('')}</ul></section>`;
const topicIds={"Cameras & optics":"cameras","Darkroom equipment":"darkroom","Furniture & objects":"furniture","Photographic tools":"photographic-tools","Technical applications":"technical-applications","Screensavers":"screensavers","Patterns & forms":"patterns","Data visualisation":"data","Comparative education":"comparative-education","Science education":"science-education","Pharmaceutical and medical research":"medical-research"};
const topicHref=(a,b,label)=>"#"+a+"/"+b.id+"/"+topicIds[label];
const branchesFor=a=>a==="make"?activeMakerBranches():a==="research"?researchBranches:null;
const groups=(a,noted=true)=>branchesFor(a)?branchesFor(a).map(b=>`<div class="maker-index-branch"><h3><a href="#${a}/${b.id}">${t(b.title)} ${arrow}</a></h3>${b.groups.filter(([,ids])=>ids.length).map(([label,ids])=>makerGroup(label,ids,noted,topicHref(a,b,label))).join('')}</div>`).join(''):sections[a].map(([label,ids])=>makerGroup(label,ids,noted)).join('');
function topicOverview(a,branch,topic){
 const [label,ids]=topic;
 const first=ids.find(id=>contents[id].art);
 return quietHead(label)+`<nav class="crumb topic-crumb" aria-label="${t('You are here')}"><a href="#${a}">${t(sectionNames[a])}</a><span aria-hidden="true">/</span><a href="#${a}/${branch.id}">${t(branch.title)}</a><span aria-hidden="true">/</span><span>${t(label)}</span></nav>
 <div class="topic-overview${first?'':' topic-no-image'}">${first?`<div class="example"><a class="example-link" href="#${first}">${img(contents[first].art,contents[first].caption||contents[first].name)}<div class="legend"><span>${t(contents[first].name)}</span>${arrow}</div></a></div>`:''}<div class="contents"><h2 class="topic-title">${t(label)}</h2><ul class="topic-projects">${ids.map(id=>`<li><a href="#${id}"><span>${t(contents[id].name)}</span>${arrow}</a>${contents[id].note?`<span class="note">${t(contents[id].note)}</span>`:''}</li>`).join('')}</ul></div></div>
 <nav class="topic-siblings" aria-label="${t(branch.title)}"><a href="#${a}/${branch.id}">${t(branch.title)}</a>${branch.groups.filter(([other,keys])=>other!==label&&keys.length).map(([other])=>`<a href="${topicHref(a,branch,other)}">${t(other)}</a>`).join('')}</nav>`
}
function researchOverview(part,topicId){
 const branch=researchBranches.find(b=>b.id===part);
 const header=quietHead(sectionNames.research)+areaPicker("research");
 const topic=branch?.groups.find(([label,ids])=>ids.length&&topicIds[label]===topicId);
 if(topic)return topicOverview("research",branch,topic);
 if(!branch)return header+`<div class="research-branches">${researchBranches.map(b=>`<section class="research-branch-card"><p class="meta">${b.period}</p><h2><a href="#research/${b.id}">${t(b.title)} ${arrow}</a></h2><p>${t(b.description)}</p><div class="research-branch-topics">${b.groups.filter(([,ids])=>ids.length).map(([label])=>`<a href="${topicHref("research",b,label)}">${t(label)}</a>`).join('')}</div></section>`).join('')}</div>`;
 return header+`<nav class="maker-branch-nav" aria-label="${t("Research")}">${researchBranches.map(b=>`<a href="#research/${b.id}" ${branch===b?'aria-current="page"':''}>${t(b.title)}</a>`).join('')}</nav><div class="overview research research-branch-overview"><div class="example research-branch-context"><p class="meta">${branch.period}</p><h2>${t(branch.title)}</h2><p>${t(branch.description)}</p>${branch.image?`<a class="example-link" href="#${branch.project}">${img(branch.image,branch.caption)}<div class="legend"><span>${t(branch.caption)}</span>${arrow}</div></a>`:''}</div><div class="contents">${branch.groups.map(([label,ids])=>makerGroup(label,ids,true,topicHref("research",branch,label))).join('')}</div></div>`
}
function makerOverview(part,topicId){
 const live=activeMakerBranches(),branch=live.find(b=>b.id===part);
 const header=quietHead(sectionNames.make)+areaPicker("make");
 const topic=branch?.groups.find(([label,ids])=>ids.length&&topicIds[label]===topicId);
 if(topic)return topicOverview("make",branch,topic);
 if(!branch)return header+`<div class="maker-branches">${live.map(b=>`<section class="maker-branch-card"><a class="maker-branch-picture" href="#make/${b.id}">${img(b.image,b.caption)}</a><h2><a href="#make/${b.id}">${t(b.title)} ${arrow}</a></h2><p class="meta">${t(b.description)}</p><div class="maker-branch-topics">${b.groups.filter(([,ids])=>ids.length).map(([label])=>`<a href="${topicHref("make",b,label)}">${t(label)}</a>`).join('')}</div></section>`).join('')}</div>`;
 return header+`<nav class="maker-branch-nav" aria-label="${t("Makerspace")}">${live.map(b=>`<a href="#make/${b.id}" ${branch===b?'aria-current="page"':''}>${t(b.title)}</a>`).join('')}</nav><div class="overview make maker-branch-overview"><div class="example"><a class="example-link" href="#${branch.groups.flatMap(([,ids])=>ids)[0]}">${img(branch.image,branch.caption)}<div class="legend"><span>${t(branch.caption)}</span>${arrow}</div></a></div><div class="contents">${branch.groups.filter(([,ids])=>ids.length).map(([label,ids])=>makerGroup(label,ids,true,topicHref("make",branch,label))).join('')}</div></div>`
}
const reflectionEntries=[{"id":"on-the-way-to-hiroshima","date":"2026-12-13","topic":"Japan","title":["On the way to Hiroshima","På väg till Hiroshima","広島へ向かう途中"],"paragraphs":{"sv":["Ett välstädat tåg, en speakerröst som annonserar nästa stopp. Jag ser ljusspelet över sätena och känner tågets rytm och svängningar. En vacker morgon och en förväntan att få uppleva något."],"en":["A clean, well-kept train, a voice announcing the next stop. I watch the play of light across the seats and feel the rhythm and sway of the train. A beautiful morning and a sense of anticipation for what lies ahead."],"ja":["きれいに清掃された車内、次の停車駅を知らせるアナウンス。座席の上で移ろう光を眺めながら、列車のリズムと揺れを感じる。美しい朝。これから何かを体験できるという期待。"]},"refs":[],"links":[],"videos":[{"src":"/photography/reflections/matsuyama-morning.mp4","width":1280,"height":720,"caption":["On the train from Matsuyama to the ferry for Hiroshima, July 2026.","På tåget från Matsuyama till färjan mot Hiroshima, juli 2026.","松山から広島行きのフェリーへ向かう列車の中で、2026年7月。"]}]},{"id":"memory-and-the-photograph","date":"2026-12-11","topic":"Proust · Barthes","title":["Memory and the photograph","Minnet och fotografiet","記憶と写真"],"paragraphs":{"sv":["Att återvända till ett negativ och skanna det på nytt är att återvända till ett givet ögonblick. Jag blev nyligen påmind om en porträttserie där jag vid exponeringen var uppmärksam på exponering och komposition, samtidigt som jag försökte se till att samtalet flöt på med den jag fotograferade. När jag i efterhand tittar på fotografierna framträder andra uttryck. Ett drag av vemod kan bli synligt och andra uttryck träder fram när jag sitter där i lugn och ro. Kanske läser jag in en del som inte alls fanns där.","Prousts skildring av det ofrivilliga minnet liknar denna erfarenhet. I Det ljusa rummet beskriver Barthes också hur en enskild detalj kan beröra betraktaren personligen. De båda tankarna är inte identiska: ett fotografi kan väcka ett minne, men också rikta uppmärksamheten mot något som aldrig medvetet uppfattades vid tillfället. Det får mig att fundera när jag ser bilder som har fått mogna över tid.","Negativet är detsamma, men läsningen är en annan. Jag har inte heller ensam tolkningsrätt till vilket porträtt som är mest representativt för den avbildade, men jag vet vilken bild som tilltalar mig. Att återvända till ett tillfälle, ett föremål eller ett forskningsarbete med nya erfarenheter kan göra något tidigare förbisett synligt. Det är uppenbart när tanken får utrymme."],"en":["Returning to a negative and scanning it again is a way of returning to a particular moment. I was recently reminded of a series of portraits in which, at the time of exposure, I was attentive to exposure and composition while trying to keep the conversation flowing with the person I was photographing. When I look at the photographs afterwards, other expressions emerge. A trace of melancholy may become apparent, and other expressions emerge as I sit there, undisturbed. Perhaps I read into them something that was never there at all.","Proust’s account of involuntary memory resembles this experience. In Camera Lucida, Barthes also describes how a particular detail can affect the viewer personally. The two ideas are not identical: a photograph can evoke a memory, but it can also draw attention to something that was never consciously perceived at the time. This gives me pause for thought when I look at photographs that have been allowed to mature over time.","The negative is the same, but the reading is different. Nor do I have the exclusive right to decide which portrait is most representative of the person photographed, but I know which image appeals to me. Returning to an occasion, an object or a piece of research with new experience can make something previously overlooked visible. This becomes apparent when there is room for thought."],"ja":["ネガに立ち戻り、改めてスキャンすることは、ある一つの瞬間に立ち戻ることでもある。最近、ある一連のポートレートを思い返す機会があった。撮影時には露出や構図といった技術的な面に注意を払いながら、被写体となる人との会話が自然に続くようにも気を配っていた。後になって写真を見返すと、別の表情が浮かび上がってくる。静かに腰を落ち着けて眺めていると、かすかな憂いが見えたり、ほかの表情が浮かび上がったりする。そこにはもともとなかったものを、私が読み込んでいるのかもしれない。","プルーストが描く無意志的記憶は、この経験に似ている。バルトも『明るい部屋』で、ある一つの細部が見る者の心を個人的に動かすことを述べている。二つの考えは同じではない。写真は記憶を呼び起こすこともあれば、その場では意識されなかったものへ注意を向けることもある。時間をかけて熟成した写真を眺めると、そのことについて考えさせられる。","ネガは同じでも、その読み方は異なる。どのポートレートが被写体を最もよく表しているかを決める権利も、私だけにあるわけではない。ただ、どの写真に自分が惹かれるかは分かっている。新たな経験を経て、ある出来事や物、研究に立ち戻ることで、それまで見過ごされていたものが見えてくることがある。考える余地が生まれると、そのことは明らかになる。"]},"refs":["Marcel Proust, À la recherche du temps perdu (1913–1927).","Roland Barthes, La Chambre claire (1980)."],"links":[["Photography","#photography"],["Research","#research"]],"images":[{"id":"reflection-memory-and-the-photograph-1","src":"/photography/reflections/memory-film-original.webp","width":465,"height":452,"caption":["Film negatives","Filmnegativ","フィルムネガ"],"alt":["Detail of film negatives with perforations and frame numbers","Detalj av filmnegativ med perforeringar och bildnummer","パーフォレーションとコマ番号が見えるフィルムネガの細部"]}]},{"id":"a-sense-of-belonging","date":null,"topic":"Heimat · Dalarna · Todoroki","title":["A sense of belonging","En känsla av tillhörighet","帰属の感覚"],"paragraphs":{"sv":["Dalarna och Todoroki är två olika miljöer, långt ifrån varandra. Ändå kan jag känna en slags tillhörighet när jag rör mig i Todorokiravinen i Tokyo. I Dalarna är jag förankrad i ett välbekant landskap och dess historia, där min släkt på moderssidan har sina rötter. Tillhörigheten till Todoroki har vuxit fram genom möten, samhörighet och ett sökande efter estetik och harmoni.","Från en veranda i Dalarna går det att känna igen något av den skönhet som möter en i ett japanskt landskap. Platserna är olika. Känslan av tillhörighet behöver ändå inte vara helt olik. Kanske är det just det jag uppskattar i Dalarna som gör att jag också uppskattar det japanska landskapet. De båda formerna av tillhörighet behöver inte vara varandras motsatser."],"en":["Dalarna and Todoroki are two different environments, far apart. Yet I can feel a sense of belonging when I walk through Todoroki Ravine in Tokyo. In Dalarna I am rooted in a familiar landscape and its history, where my family on my mother’s side has its roots. My sense of belonging to Todoroki has grown through encounters, affinities and a search for beauty and harmony.","From a veranda in Dalarna, it is possible to recognise something of the beauty encountered in a Japanese landscape. The places are different. Yet the sense of belonging need not be entirely different. Perhaps it is precisely what I appreciate about Dalarna that also enables me to appreciate the Japanese landscape. The two forms of belonging need not be opposites."],"ja":["ダーラナと等々力は、遠く離れた異なる環境にある。それでも、東京の等々力渓谷を歩いていると、どこかに自分の居場所があるような感覚を覚える。ダーラナでは、母方の家系が根を持つ、親しみのある風景とその歴史に自分も根ざしている。等々力への帰属の感覚は、出会いや共感、美と調和を求めることを通じて育まれてきた。","ダーラナのベランダから、日本の風景の中で出会う美しさと通じるものを感じることがある。場所は異なる。それでも、帰属の感覚まで全く異なる必要はない。ダーラナで大切に感じていることがあるからこそ、日本の風景にも惹かれるのかもしれない。二つの帰属のあり方は、必ずしも対立するものではない。"]},"refs":[],"links":[["Photography","#japan"],["About","#about"]],"images":[{"src":"/photography/reflections/dalarna.webp","width":1000,"height":750,"caption":["Dalarna","Dalarna","ダーラナ"],"alt":["Sunlit fields and a lake in Dalarna","Solbelysta ängar och en sjö i Dalarna","ダーラナの陽光を浴びた草地と湖"],"id":"reflection-a-sense-of-belonging-1"},{"src":"/photography/reflections/todoroki.webp","width":750,"height":1000,"caption":["Todoroki","Todoroki","等々力"],"alt":["People by the stream beneath the trees in Todoroki","Människor vid bäcken under träden i Todoroki","等々力の木々の下を流れる小川と人々"],"id":"reflection-a-sense-of-belonging-2"}]}];
const reflectionTitle=e=>e.title[language==="sv"?1:language==="ja"?2:0];
const reflectionDate=e=>e.date?new Date(e.date+"T12:00:00Z").toLocaleDateString(language==="sv"?"sv-SE":language==="ja"?"ja-JP":"en-GB",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}):t("Draft");
const publishedArticles=[{id:"smoliansky",publication:"The F Blog · 2009",pdfs:[["Swedish (PDF)","/assets/docs/smoliansky-sv.pdf"],["English opening, Swedish continuation (PDF)","/assets/docs/smoliansky-en.pdf"]]}];
const reflectionAnchor=id=>id==="published-articles"||reflectionEntries.some(e=>e.id===id);
function publishedArticlesSection(){
 return `<section class="reflection-entry published-articles" id="ref-published-articles" tabindex="-1"><h2>${t("Published articles")}</h2>${publishedArticles.map(a=>{const c=contents[a.id];return `<article class="published-article"><p class="meta">${a.publication}</p><h3 lang="sv"><a href="#${a.id}">${c.title}</a></h3><p>${t(c.meta)}.</p><nav class="reflection-related" aria-label="${t("Related work")}">${(a.pdfs||[]).map(([label,href])=>out(href,label)).join("")}${out(c.links[0][1],c.links[0][0])}</nav></article>`}).join('')}</section>`
}
function reflectionImages(e){
 if(!e.images?.length)return "";
 const i=language==="sv"?1:language==="ja"?2:0;
 return `<div class="reflection-diptych${e.images.length===1?" reflection-single-image":""}">${e.images.map(p=>`<figure style="--image-ratio:${p.width/p.height}"><button type="button" class="zoomer reflection-zoom" data-zoom="${escapeAttr(p.id)}" data-reflection="${escapeAttr(e.id)}" aria-label="${escapeAttr(t("Enlarge")+" · "+p.caption[i])}"><img src="${escapeAttr(p.src)}" width="${p.width}" height="${p.height}" alt="${escapeAttr(p.alt[i])}" loading="lazy" decoding="async"></button><figcaption>${p.caption[i]}</figcaption></figure>`).join('')}</div>`
}
Object.assign(translations,{"Play video":["Spela upp","再生"],"Pause video":["Pausa","一時停止"],"Mute video":["Stäng av ljud","消音"],"Unmute video":["Slå på ljud","消音解除"],"Video position":["Position i filmen","再生位置"],"Video unavailable":["Filmen kunde inte spelas upp","動画を再生できません"]});
function reflectionVideos(e){
 const i=language==="sv"?1:language==="ja"?2:0;
 return (e.videos||[]).map(v=>`<figure class="reflection-video"><video playsinline disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" preload="metadata" width="${Number(v.width)}" height="${Number(v.height)}" aria-label="${escapeAttr(v.caption[i])}" src="${escapeAttr(v.src)}"></video><div class="reflection-video-controls"><button type="button" class="rv-play" aria-label="${t("Play video")}">▶</button><input class="rv-seek" type="range" min="0" max="1" step="0.1" value="0" aria-label="${t("Video position")}" disabled><span class="rv-time">0:00</span><button type="button" class="rv-sound" aria-label="${t("Mute video")}" aria-pressed="false"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="rv-sound-on" d="M15 8a6 6 0 010 8m3-11a10 10 0 010 14"/><path class="rv-sound-off" d="m16 9 5 6m0-6-5 6"/></svg></button></div><div class="rv-status" role="status" hidden></div><figcaption>${v.caption[i]}</figcaption></figure>`).join("");
}
function initReflectionVideos(){
 const format=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
 main.querySelectorAll(".reflection-video").forEach(figure=>{
  const video=figure.querySelector("video"),play=figure.querySelector(".rv-play"),seek=figure.querySelector(".rv-seek"),time=figure.querySelector(".rv-time"),sound=figure.querySelector(".rv-sound"),status=figure.querySelector(".rv-status");
  const syncPlay=()=>{const paused=video.paused||video.ended;play.textContent=paused?"▶":"Ⅱ";play.setAttribute("aria-label",t(paused?"Play video":"Pause video"))};
  const syncSound=()=>{sound.setAttribute("aria-pressed",String(video.muted));sound.setAttribute("aria-label",t(video.muted?"Unmute video":"Mute video"))};
  const syncTime=()=>{if(Number.isFinite(video.duration)&&video.duration>0){seek.max=String(video.duration);seek.disabled=false;seek.value=String(video.currentTime);time.textContent=format(video.currentTime)+" / "+format(video.duration)}};
  const showError=()=>{status.hidden=false;status.textContent=t("Video unavailable");syncPlay()};
  play.addEventListener("click",()=>{if(video.paused||video.ended){status.hidden=true;video.play().catch(showError)}else video.pause()});
  sound.addEventListener("click",()=>{video.muted=!video.muted});
  seek.addEventListener("input",()=>{if(Number.isFinite(video.duration))video.currentTime=Number(seek.value)});
  ["play","pause","ended"].forEach(event=>video.addEventListener(event,syncPlay));
  ["loadedmetadata","durationchange","timeupdate"].forEach(event=>video.addEventListener(event,syncTime));
  video.addEventListener("volumechange",syncSound);
  video.addEventListener("error",showError);
  video.addEventListener("contextmenu",event=>event.preventDefault());
  syncPlay();syncSound();syncTime();
 });
}
function reflectionShare(e){
 return `<footer class="reflection-share"><button type="button" data-copy-reflection="${escapeAttr(e.id)}">${t("Copy link")}</button><span role="status" aria-live="polite"></span></footer>`
}
async function copyReflectionLink(button){
 const id=button.dataset.copyReflection;
 if(!reflectionEntries.some(e=>e.id===id))return;
 const address=location.origin+location.pathname+"#reflections/"+id+"/"+language;
 const status=button.parentElement.querySelector('[role="status"]');
 status.textContent="";
 try{
  if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");
  await navigator.clipboard.writeText(address);
  status.textContent=t("Link copied");
 }catch{
  window.prompt(t("Copy this address"),address);
 }
}
function reflectionsPage(part){
 return `<header class="reflections-header"><h1>${t("Reflections")}</h1><p>${t("Notes on seeing, making and understanding.")}</p></header>
 <div class="reflections-layout"><nav class="reflections-toc" aria-label="${t("Contents")}"><h2>${t("Contents")}</h2>${reflectionEntries.map(e=>`<a href="#reflections/${e.id}"${e.id===part?' aria-current="location"':''}>${reflectionTitle(e)}</a>`).join('')}<div class="reflections-published-toc"><a class="reflections-published-label" href="#reflections/published-articles"${part==='published-articles'?' aria-current="location"':''}>${t('Published articles')}</a>${publishedArticles.map(a=>`<a class="reflections-published-item" href="#${a.id}" lang="sv">${contents[a.id].title}</a>`).join('')}</div></nav>
 <div class="reflections-stream">${reflectionEntries.map(e=>`<article id="ref-${e.id}" tabindex="-1" class="reflection-entry"><header><p class="meta">${e.date?reflectionDate(e)+' · ':''}${e.topic}</p><h2>${reflectionTitle(e)}</h2></header>${reflectionImages(e)}${reflectionVideos(e)}${e.paragraphs[language].map(p=>`<p>${p}</p>`).join('')}${e.refs.length?`<div class="reflection-references"><h3>${t("Reading")}</h3>${e.refs.map(r=>`<p>${r}</p>`).join('')}</div>`:''}${reflectionShare(e)}</article>`).join('')}${publishedArticlesSection()}</div></div>`
}
function indexPage(){
 return quietHead('Index')+`<nav class="jump" aria-label="${t('Jump to section')}">${areas.map(a=>`<button data-jump="${a}">${t(sectionNames[a])}</button>`).join('')}</nav><div class="catalog">${areas.map(a=>`<section id="list-${a}" tabindex="-1">${areaLink(a)}${groups(a,false)}${a==='photography'?archiveLink():''}</section>`).join('')}</div><section class="index-reflections"><h2 class="area-link">${go('#reflections','Reflections')}</h2><ul>${reflectionEntries.map(e=>`<li><a href="#reflections/${e.id}">${reflectionTitle(e)}</a></li>`).join('')}<li><a href="#reflections/published-articles">${t('Published articles')}</a></li></ul></section>`
}
const front={photography:['lith','The Highlands',''],make:['pica','PiCa135','A pinhole camera with shift.'],research:['contrast','Learning through contrast','How can a teacher give a lesson a clear structure and still leave room for students’ own ideas?']};
function areaPage(a,part,topicId){
 if(a==='make')return makerOverview(part,topicId);
 if(a==='research')return researchOverview(part,topicId);
 let [key,caption,text]=front[a];
 return quietHead(sectionNames[a])+areaPicker(a)+`<div class="overview ${a}"><div class="example">
 <a class="example-link" href="#${key}">${img(contents[key].art)}<div class="legend"><span>${t(caption)}</span>${arrow}</div></a>
 ${text?`<p>${t(text)}</p>`:''}${a==='photography'?archiveLink():''}
 </div><div class="contents">${groups(a)}</div></div>`
}
const picaDetails=[["pica-detail-closed","Shutter closed"],["pica-detail-cassettes","Cartridge arrangement"],["pica-detail-wire-gate","Film gate and steel-wire feeler"],["pica-detail-shift-board","Shift mechanism"],["pica-detail-formats","Interchangeable formats"],["pica-detail-principle","Centred and shifted pinhole"]];
function adapterPage(){
 const c=contents.adapters;
 return crumb(c.area,c.group)+`<article class="adapter-page"><header><h1>${t(c.name)}</h1><p class="meta">${t(c.meta)}</p><p class="lead">${t(c.lead)}</p></header>
 <div class="adapter-models">${adapterModels.map(m=>`<section class="adapter-model"><div><h2>${m.title}</h2><dl class="maker-facts">${m.facts.map(([k,v])=>`<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join('')}</dl></div><div class="adapter-description">${(m[language]||m.en).map(p=>`<p>${p}</p>`).join('')}${ways([["Original description on Printables",m.url]])}</div>${m.images?`<div class="adapter-gallery">${m.images.map(([k,label])=>`<figure>${zoomer(k,label)}<figcaption>${t(label)}</figcaption></figure>`).join('')}</div>`:''}</section>`).join('')}</div>
 ${ways([["Designs on Printables","https://www.printables.com/@Spotmatic/models"]])}</article>`
}
function makerDetails(id){
 if(id==="film-clips"){
 const d=filmClipDetails;
 return `<section class="maker-details film-clips-details"><h2>${t("Versions and STL files")}</h2><div class="film-clips-variants">${d.variants.map(v=>`<section class="film-clips-variant"><figure>${zoomer(v.image,v.caption)}<figcaption>${t(v.caption)}</figcaption></figure><div><h3>${t(v.title)}</h3><p>${t(v.desc)}</p><ul class="stl-files">${v.files.map(f=>`<li>${f}</li>`).join('')}</ul></div></section>`).join('')}</div><div class="film-clips-materials"><section><h2>${t("Additional material needed")}</h2>${d.materials.map(m=>`<h3>${t(m.title)}</h3><ul>${m.items.map(item=>`<li>${item.url?`<a href="${item.url}" target="_blank" rel="noopener noreferrer">${t(item.text)} ↗</a>`:t(item.text)}</li>`).join('')}</ul>`).join('')}</section><section><h2>${t("Print settings")}</h2><dl class="maker-facts">${d.settings.map(([k,v])=>`<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join('')}</dl></section></div></section>`
 }
 if(id==="copy-stand"){
 const d=copyStandInstructions[language]||copyStandInstructions.en;
 const stepImages=[null,"copy-stand-imgp9827","copy-stand-imgp9824","copy-stand-imgp9820"];
 const settingsUrl="https://media.printables.com/media/prints/840048/rich_content/2101a652-aae6-4d74-abf2-320745455a97/image.png";
 const assemblyUrl="https://media.printables.com/media/prints/840048/rich_content/601f4684-a910-48ef-a357-2647faa50845/thumbs/cover/800x1067/jpg/img_20240411_125157.webp";
 return `<section class="maker-details copy-stand-instructions"><div class="copy-stand-materials"><section><h2>${t("Materials needed")}</h2><ul>${d.materials.map(p=>`<li>${p}</li>`).join('')}</ul></section><section><h2>${t("Print settings")}</h2>${d.print.map(p=>`<p>${p}</p>`).join('')}<p><a href="${settingsUrl}" target="_blank" rel="noopener noreferrer">${t("Original print-settings image")} ↗</a></p></section></div><h2>${t("Instructions")}</h2><ol class="copy-stand-steps">${d.steps.map((p,i)=>`<li><div><span class="step-number">${String(i+1).padStart(2,'0')}</span><p>${p}</p>${i===0?`<p><a href="${assemblyUrl}" target="_blank" rel="noopener noreferrer">${t("Original assembly photograph")} ↗</a></p>`:''}</div>${stepImages[i]?`<figure>${zoomer(stepImages[i],p)}</figure>`:''}</li>`).join('')}</ol><p class="copy-stand-support">${language==='en'?'Do you like it? Please consider to buy me a cup cup of <a href="https://ko-fi.com/andersblomqvist" target="_blank" rel="noopener noreferrer">coffee</a>.':`<a href="https://ko-fi.com/andersblomqvist" target="_blank" rel="noopener noreferrer">${t("Support my work on Ko-fi")}</a>`}</p></section>`
 }
 if(id!=="pica")return '';
 return `<section class="maker-details"><h2>${t("Construction details")}</h2><div class="maker-image-grid">${picaDetails.map(([k,label])=>`<figure>${zoomer(k,label)}<figcaption>${t(label)}</figcaption></figure>`).join('')}</div><dl class="maker-facts pica-formats">${[["24 × 50 mm","11"],["24 × 36 mm","8"],["24 × 24 mm","5"],["18 × 24 mm","4"],["8.5 × 24 mm","2"]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v} ${t("Clicks")}</dd></div>`).join('')}</dl></section>`
}
function essay(id){
 if(id==="adapters")return adapterPage();
 const c=contents[id];
 return crumb(c.area,c.group)+`<article class="article ${c.art?'':'no-image'}">
 ${c.art?`<figure>${zoomer(c.art,c.caption)}<figcaption>${t(c.caption)}</figcaption></figure>`:''}
 <header><h1>${t(c.title||c.name)}</h1><p class="meta">${t(c.meta)}</p></header>
 <div class="words">${c.translation&&language!=='sv'?`<p class="lead">${t(c.translation)}</p>`:''}${c.lead?`<p class="lead">${t(c.lead)}</p>`:''}
 ${id==='industry'?`<figure style="grid-area:auto;margin:1.2rem 0 1.5rem;width:100%" hidden><img src="/assets/images/editorial-v3/shanghai-2003.jpg" alt="${t('Rainy street in Shanghai')}" style="display:block;width:100%;height:auto;max-height:none" onload="this.parentElement.hidden=false"><figcaption>${t('Shanghai, November 2003')}</figcaption></figure>`:''}
 ${c.body.map(p=>`<p>${t(p)}</p>`).join('')}
 ${c.small?`<p class="small">${t(c.small)}</p>`:''}
 ${ways(c.links)}</div>
 ${makerDetails(id)}</article>`
}
const gridMark='<svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" aria-hidden="true"><rect x=".6" y=".6" width="5.3" height="5.3"/><rect x="9.1" y=".6" width="5.3" height="5.3"/><rect x=".6" y="9.1" width="5.3" height="5.3"/><rect x="9.1" y="9.1" width="5.3" height="5.3"/></svg>';
const singleKeys=Object.keys(contents).filter(k=>contents[k].single);
const collections=[
 {key:'singles',name:'Single photographs',items:singleKeys.map(id=>({id,title:contents[id].name,image:contents[id].art}))},
 {key:'colour',name:'Digital colour',items:singleKeys.filter(id=>contents[id].digitalColour).map(id=>({id,title:contents[id].name,image:contents[id].art}))},
 {key:'diptychs',name:'Diptychs',items:diptychWorks.map((w,i)=>({id:'diptychs/'+(i+1),title:w.title,image:w.images[0],pair:w.images[1]}))},
 ...Object.keys(book).map(seq=>({key:seq,name:contents[seq].name,items:book[seq].flat().map((img,i)=>({id:seq+'/'+(i+1),image:img,title:seq==='berlin'?berlinCaptions[img]:undefined}))}))
].filter(c=>c.items.length);
const pageSize=12;
const archiveLink=()=>`<a href="#archive" class="archive-link">${gridMark} ${t('Photographic archive')}</a>`;
function archivePage(key,n){
 const set=collections.find(c=>c.key===key)||collections[0];
 const pageTotal=Math.ceil(set.items.length/pageSize);
 const number=Math.min(Math.max(1,parseInt(n,10)||1),pageTotal);
 const range=set.items.slice((number-1)*pageSize,number*pageSize);
 const entry=it=>set.key==='colour'?it.id+'/colour':it.id;
 const tabs=collections.map(c=>`<a href="#archive/${c.key}" ${c===set?'aria-current="page"':''}>${t(c.name)}<span class="amount">${c.items.length}</span></a>`).join('');
 return quietHead('Photographic archive')+crumb('photography','Archive')+`
 <nav class="archive-sets" aria-label="${t('Photographic collections')}">${tabs}</nav>
 <div class="sheet" data-set="${set.key}">${range.map(it=>`<a class="thumb" href="#${entry(it)}"><figure><div${it.pair?' class="diptych-thumb"':''}>${assets[it.image]?img(it.image,it.title,true):placeholder()}${it.pair?img(it.pair,it.title,true):''}</div>${it.title?`<figcaption>${t(it.title)}</figcaption>`:''}</figure></a>`).join('')}</div>
 ${pageTotal>1?`<nav class="arch-pages" aria-label="${t('Archive pages')}">${number>1?`<a href="#archive/${set.key}/${number-1}">${t('Previous')}</a>`:'<span></span>'}<span>${number} / ${pageTotal}</span>${number<pageTotal?go('#archive/'+set.key+'/'+(number+1),'Next'):'<span></span>'}</nav>`:''}`
}

function setNoteLanguage(lang){
 const content=contents[route].text;
 if(!Object.hasOwn(content,lang))return;

 const copy=$('#copy');
 copy.lang=lang;
 copy.innerHTML=content[lang].map(p=>`<p>${p}</p>`).join('');

}
function initReflection(){
 const button=$('.text-toggle'),panel=$('.reflection');
 setNoteLanguage(language);
 button.addEventListener('click',()=>{
   panel.hidden=!panel.hidden;
   button.setAttribute('aria-expanded',String(!panel.hidden));
   if(!panel.hidden)panel.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 })
}
const noteButton=()=>`<button type="button" class="text-toggle" aria-expanded="false" aria-controls="reflection">${t('A note')} <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" fill="none" aria-hidden="true"><path d="M1 7h12"/><path class="vertical" d="M7 1v12"/></svg></button>`;
const notePanel=()=>`<section class="reflection" id="reflection" aria-label="${t('Photographer’s note')}" hidden>

 <div id="copy" aria-live="polite"></div></section>`;
function browseSingle(step){
 const target=$(step>0?'a.single-next':'a.single-back');
 if(target)location.hash=target.hash
}
function photograph(id,cover,part){
 const c=contents[id];
 const colour=part==='colour'&&c.digitalColour;
 const set=collections.find(s=>s.key===(colour?'colour':'singles'));
 const idx=set.items.findIndex(it=>it.id===id);
 const href='#archive/'+set.key+'/'+(Math.floor(idx/pageSize)+1);
 const prevnext=(step,label,css)=>{
  const item=set.items[idx+step];
  return item?`<a class="${css}" aria-label="${t(label)}" href="#${item.id}${colour?'/colour':''}">${arrow}</a>`:`<span class="${css}" aria-hidden="true">${arrow}</span>`
 };
 const controls=cover?`<a href="#${id}">${t('Photograph alone')}</a>${out(c.link,c.source)}`:
  (c.text?noteButton():c.cover?go('#'+id+'/cover',t('Record sleeve')+' · '+c.album):'');
 return `<nav class="photo-top" aria-label="${t('Photography')}">
  <div class="crumb"><a href="#photography">${t('Photography')}</a><span aria-hidden="true">/</span><a href="${href}">${t(set.name)}</a></div>
  <div class="photo-nav">${cover?'':prevnext(-1,'Previous photograph','single-back')}<a class="grid-link" aria-label="${t('Photographic archive')}" title="${t('Photographic archive')}" href="${href}">${gridMark}</a>${cover?'':prevnext(1,'Next photograph','single-next')}</div></nav>
  <article class="single">
  <div class="still ${cover?'printing':''}">${zoomer(c.art,c.name,id)}${cover?zoomer(c.cover,c.album,id):''}</div>
  <div class="rowname"><h1${c.workLang?' lang="'+c.workLang+'"':''}>${t(c.name)}</h1>
   ${c.credit?`<span class="medium">${t(c.credit)}</span>`:
     (controls||id==='concrete')?`<div class="photo-links">${controls}${id==='concrete'?go('#pica','Camera · PiCa135'):''}</div>`:''}</div>
  ${c.text?notePanel():''}
  ${cover?`<p class="credits"><em>${c.album}</em> &nbsp; ${c.artist} · 2021</p>`:''}</article>`
}

function about(){
 return `<article class="about no-image article"><header><h1>Anders Blomqvist</h1><p class="meta">${t("Based in Stockholm.")}</p></header>
 <div class="words"><p>${t("Self-taught photographer since 1977. Photography is a way of exploring my relationship with the world around me. The meaning of an image is not always apparent when it is made. It changes with time, experience and the viewer.")}</p>
 <p>${t("My professional background is in medical research, pharmaceutical development and science education. Encounters between different traditions of knowledge and cultural contexts have become increasingly important in my work.")}</p>
 <p>${t("Care in one's work, regardless of the scale of the task, is central to me. Quality does not necessarily lie in the sophisticated or the exclusive. Even the unassuming deserves to be done well. There is a beauty in everyday things that is easily overlooked.")}</p>
 <p>${t("Dalarna and Japan are geographically and culturally distinct, yet both evoke in me a similar sense of belonging. The familiar and the unfamiliar need not be opposites.")}</p>
 <section class="about-contact" id="contact" tabindex="-1"><h2>${t("Contact")}</h2><nav aria-label="${t("Contact")}">${out("https://www.linkedin.com/in/andersblomqvist/","General enquiries via LinkedIn")}${out("https://www.kth.se/profile/anblomq","Professional enquiries via KTH")}</nav></section>
 ${ways([["Curriculum vitae",root+"cv/"],["ORCID","https://orcid.org/0000-0002-8250-8152"],["Google Scholar","https://scholar.google.com/citations?user=bMcW8q4AAAAJ&hl=sv"],["Printables","https://www.printables.com/@Spotmatic/models"],["GitHub","https://github.com/Ikonta"],["Instagram","https://www.instagram.com/exposed_material/"]])}</div></article>`
}
let route='work',frame=0,mode='spreads',focusItem=null;
let spreadMemory={};
function spreads(){
 return mode==='spreads'?book[route]:book[route].flat().map(x=>[x])
}
function diptychPage(part){
 const n=Math.min(4,Math.max(1,parseInt(part,10)||1)),w=diptychWorks[n-1];
 const pair=w.images.map((id,i)=>`<img src="${assets[id]}" alt="${w.title} · ${i?'B':'A'}" decoding="async">`).join('');
 return `<article class="diptych-view">
 <div class="booktop"><div class="crumb"><a href="#photography">${t('Photography')}</a><span aria-hidden="true">/</span><h1>${t('Diptychs')}</h1></div><a class="setlink" href="#archive/diptychs">${gridMark} ${t('View the full sequence')}</a></div>
 <nav class="diptych-nav" aria-label="${t('Select a diptych')}">${diptychWorks.map((v,i)=>`<a href="#diptychs/${i+1}" ${n===i+1?'aria-current="page"':''}>${v.title}</a>`).join('')}</nav>
 <figure class="diptych-pair">${pair}</figure>
 <nav class="diptych-pager" aria-label="${t('Select a diptych')}">${n>1?`<a class="diptych-prev" href="#diptychs/${n-1}" aria-label="${t('Previous diptych')}" title="${t('Previous diptych')}">${arrow}</a>`:'<span class="diptych-disabled" aria-hidden="true">' + arrow + '</span>'}<span>${n} / 4</span>${n<4?`<a class="diptych-next" href="#diptychs/${n+1}" aria-label="${t('Next diptych')}" title="${t('Next diptych')}">${arrow}</a>`:'<span class="diptych-disabled" aria-hidden="true">' + arrow + '</span>'}</nav>
 <div class="diptych-copy"><h2 lang="en">${w.title}</h2><p lang="${language}">${w[language]||w.en}</p>${language!=='en'?`<details><summary>${t('Original text')}</summary><p lang="en">${w.en}</p></details>`:''}</div>
 </article>`
}
function bookPage(){
 const c=contents[route],tabs=route==='japan'||route==='berlin'||route==='mirror';
 return `<article class="sequence"><div class="booktop"><div class="crumb"><a href="#photography">${t('Photography')}</a><span aria-hidden="true">/</span><h1>${t(c.name)}</h1></div>
 ${tabs?`<div class="modes" role="group" aria-label="${t('Presentation')}"><button data-mode="spreads">${t(route==='berlin'||route==='mirror'?'Together':'Spreads')}</button><button data-mode="single">${t('Single frames')}</button></div>`:''}</div>
 <div class="plate" id="plate"></div>

 <div class="under">
 <a class="setlink" aria-label="${t('View the full sequence')}" href="#archive/${route}">${gridMark}<span>${t('View the full sequence')}</span></a>
 ${c.text?noteButton():''}
 <div class="pager"><button data-back aria-label="${t('Previous')}">${arrow}</button><span id="count" aria-live="polite"></span><button data-next aria-label="${t('Next')}">${arrow}</button></div></div>
 ${c.exhibition?`<p class="sequence-exhibition">${t(c.exhibition)}<br>${t("Lith prints. Reproductions of the original prints will replace the current images.")}</p>`:''}
 ${route==='mirror'?`<div class="mirror-poem" lang="en">${mirrorPoem.map(line=>`<span>${line}</span>`).join('')}</div><p class="mirror-festival">${out(c.festivalLink,c.festival)}</p>`:''}
 ${c.text?notePanel():''}</article>`
}
function drawBook(){
 const pages=spreads(),ids=pages[frame];
 document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.mode===mode)));
 $('#plate').className='plate '+(ids.length===3?'trio':ids.length===2?'duo':'solo')+(ids[0]==='1299-19'?' upright':'');
 if(route==='berlin'){
  $('#plate').className='plate berlin-plate '+(ids.length===1?'berlin-single':'berlin-all');
  $('#plate').innerHTML=ids.map(k=>`<figure class="berlin-work">${assets[k]?zoomer(k,berlinCaptions[k],route):placeholder()}<figcaption>${t(berlinCaptions[k])}</figcaption></figure>`).join('');
 }else $('#plate').innerHTML=ids.map(k=>zoomer(k,'',route)).join('');
 $('#count').textContent=(frame+1)+' / '+pages.length;
 $('.pager').hidden=pages.length===1;
 $('[data-back]').disabled=frame===0;
 $('[data-next]').disabled=frame===pages.length-1;
 const note=$('.sequence .text-toggle');
 if(note){
  note.hidden=route!=='berlin'&&frame!==pages.length-1;
  if(note.hidden){
    note.setAttribute('aria-expanded','false');
    $('.reflection').hidden=true
  }
 }
 spreadMemory[route]=[mode,frame];
}
function nextPage(step){
 if(!Object.hasOwn(book,route))return;
 let n=frame+step;
 if(n>=0 && n<spreads().length){frame=n;drawBook()}
}
function changeMode(newMode){
 if(mode===newMode)return;
 let first=spreads()[frame][0];mode=newMode;
 frame=spreads().findIndex(s=>s.includes(first));drawBook()
}
let pics=[],names=[],pos=0;
function enlarge(b){
 focusItem=b;
 let k=b.dataset.zoom,set=b.dataset.set,c=contents[route];
 const entry=b.dataset.reflection?reflectionEntries.find(e=>e.id===b.dataset.reflection):null;
 const langIndex=language==='sv'?1:language==='ja'?2:0;
 if(entry?.images?.some(p=>p.id===k)){
  pics=entry.images.map(p=>p.id);names=entry.images.map(p=>p.caption[langIndex]);pos=pics.indexOf(k);
  $('#ztitle').textContent=reflectionTitle(entry);showLarge();dialog.showModal();document.body.classList.add('in-dialog');return;
 }
 if(Object.hasOwn(book,set)){
  pics=book[set].flat().filter(k=>assets[k]);names=pics.map(k=>set==='berlin'?berlinCaptions[k]:'')
 }else if(set&&$('.printing')){
  pics=[c.art,c.cover];names=[c.name,c.album]
 }else{pics=[k];names=[b.dataset.note||'']}
 pos=pics.indexOf(k);
 $('#ztitle').textContent=t(c?.name||'');
 showLarge();dialog.showModal();document.body.classList.add('in-dialog');
}
function showLarge(){
 const reflectionImage=route==='reflections'?reflectionEntries.flatMap(e=>e.images||[]).find(p=>p.id===pics[pos]):null;
 $('#zimg').src=assets[pics[pos]];$('#zimg').alt=reflectionImage?reflectionImage.alt[language==='sv'?1:language==='ja'?2:0]:imageLabel(pics[pos],alt[pics[pos]]||names[pos]);
 $('#zcaption').textContent=t(names[pos])===$('#ztitle').textContent?'':t(names[pos]);
 $('#zcommands').hidden=pics.length===1;
 $('#zpos').textContent=(pos+1)+' / '+pics.length;
 $('#zprev').disabled=pos===0;$('#znext').disabled=pos===pics.length-1
}
function stepLarge(n){if(pos+n>=0 && pos+n<pics.length){pos+=n;showLarge()}}
$('#znext').onclick=()=>stepLarge(1);
$('#zprev').onclick=()=>stepLarge(-1);
$('#zclose').onclick=$('#zframe').onclick=()=>dialog.close();
dialog.onclose=()=>{
 document.body.classList.remove('in-dialog');
 if(Object.hasOwn(book,route)){
  const target=spreads().findIndex(s=>s.includes(pics[pos]));
  if(target!==-1){
   frame=target;drawBook();
   focusItem=$('[data-zoom="'+pics[pos]+'"]')
  }
 }
 if(route==='reflections'&&focusItem?.dataset.reflection){const last=$('[data-zoom="'+pics[pos]+'"]');if(last)focusItem=last;}
 if(focusItem?.isConnected)focusItem.focus({preventScroll:true})
};
function render(changingLanguage=false){
 if(dialog.open)dialog.close();
 if(location.hash==='#main'&&main.dataset.page){main.focus();return}
 let [k,part,page]=location.hash.slice(1).split('/');
 if(k==="reflections"&&reflectionAnchor(part)&&supported.includes(page)&&page!==language){
  language=page;
  try{sessionStorage.setItem(prefKey,page)}catch{}
  refreshChrome();
 }
 if(k==='686_22')k='lith';
 if(k==='P1170250')k='tokyo';
 let known=areas.concat(['work','index','about','archive','reflections',...Object.keys(contents)]);
 route=known.includes(k)?k:'work';
 let c=contents[route],title='',view;
 if(route==='work'){view=home();title='Selected work'}
 else if(route==='index'){view=indexPage();title='Index'}
 else if(route==='archive'){view=archivePage(part,page);title='Photographic archive'}
 else if(route==='about'){view=about();title='About'}
 else if(route==='reflections'){view=reflectionsPage(part);title='Reflections'}
 else if(route==='diptychs'){view=diptychPage(part);title='Diptychs'}
 else if(areas.includes(route)){view=areaPage(route,part,page);title=sectionNames[route]}
 else{
  title=c.name;
  if(Object.hasOwn(book,route)){
   [mode,frame]=spreadMemory[route]||[(route==='mirror'||route==='berlin'&&matchMedia('(max-width: 760px)').matches)?'single':'spreads',0];
   if(changingLanguage!==true&&part){
    const all=book[route].flat();
    const idx=/^[1-9][0-9]*$/.test(part)?Number(part)-1:all.indexOf(part);
    if(idx>=0&&idx<all.length){mode='single';frame=idx}
   }
   view=bookPage()
  } else if(c.single)view=photograph(route,!!c.cover&&part==='cover',part);
  else view=essay(route)
 }
 main.dataset.page=route;main.innerHTML=view;
 if(route==='reflections')initReflectionVideos();
 document.title=t(title)+' — Anders Blomqvist';
 document.querySelectorAll('.mast nav a').forEach(x=>{x.removeAttribute('aria-current');if(x.hash==='#'+route||x.hash==='#'+(c?.area|| (route==="archive"?"photography":"")))x.setAttribute('aria-current','page')});
 if(Object.hasOwn(book,route))drawBook();
 if($('.reflection'))initReflection();
 if(changingLanguage!==true){
  window.scrollTo(0,0);main.focus({preventScroll:true});
  if(route==="reflections"&&part&&reflectionAnchor(part)){const target=$("#ref-"+part);if(target){target.focus({preventScroll:true});target.scrollIntoView({block:"start"})}}
  if(route==="about"&&part==="contact"){const target=$("#contact");if(target){target.focus({preventScroll:true});target.scrollIntoView({block:"start"})}}
 }
}
/* Compact navigation at narrow widths and on touch devices. */
const mastMenu=$('.mast'), menuToggle=$('#menu-toggle');
const compactMenu=matchMedia('(max-width: 1120px), (pointer: coarse) and (max-width: 1400px)');
function setMenu(open,restoreFocus=false){
 const expanded=Boolean(open&&compactMenu.matches);
 mastMenu.classList.toggle('menu-open',expanded);
 menuToggle.setAttribute('aria-expanded',String(expanded));
 const label=expanded?'Close menu':'Open menu';
 menuToggle.dataset.label=label;
 menuToggle.setAttribute('aria-label',t(label));
 if(restoreFocus&&compactMenu.matches)menuToggle.focus({preventScroll:true});
}
menuToggle.addEventListener('click',()=>setMenu(menuToggle.getAttribute('aria-expanded')!=='true'));
compactMenu.addEventListener('change',()=>{
 const focusInMenu=document.activeElement?.closest('#site-navigation');
 setMenu(false,Boolean(focusInMenu));
});
mastMenu.classList.add('menu-ready');
setMenu(false);
window.addEventListener('hashchange',()=>{setMenu(false);render()});
$('.skip').addEventListener('click',e=>{e.preventDefault();main.focus()});
$('.mast nav').addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;setMenu(false);if(a.hash===location.hash){window.scrollTo(0,0);main.focus({preventScroll:true})}});
$('.mast .signature').addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;setMenu(false);if(location.hash==='#work'||!location.hash){window.scrollTo(0,0);main.focus({preventScroll:true})}});
document.addEventListener('click',ev=>{
 if(mastMenu.classList.contains('menu-open')&&!ev.target.closest('.mast'))setMenu(false,Boolean(document.activeElement?.closest('#site-navigation')));
 const sequenceLink=ev.target.closest('a[href^="#"]');
 if(route==="reflections"&&sequenceLink?.hash.startsWith("#reflections/")&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey&&!ev.altKey&&ev.button===0){
  const id=sequenceLink.hash.slice(13);const target=reflectionAnchor(id)?$("#ref-"+id):null;
  if(target){ev.preventDefault();history.replaceState(null,"",sequenceLink.hash);document.querySelectorAll(".reflections-toc a").forEach(a=>{if(a.hash===sequenceLink.hash)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")});target.focus({preventScroll:true});target.scrollIntoView({block:"start"});return}
 }
 if(sequenceLink?.hash==="#about/contact"&&location.hash==="#about/contact"){const target=$("#contact");if(target){target.focus({preventScroll:true});target.scrollIntoView({block:"start"})}}
 if(sequenceLink&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey&&Object.hasOwn(book,sequenceLink.hash.slice(1)))delete spreadMemory[sequenceLink.hash.slice(1)];
 const b=ev.target.closest('button');
 if(!b)return;
 if(b.dataset.copyReflection){copyReflectionLink(b);return}
 if(b.dataset.lang){setMenu(false);chooseLanguage(b.dataset.lang);return}
 if(b.dataset.jump){const dest=$('#list-'+b.dataset.jump);dest.focus({preventScroll:true});dest.scrollIntoView({block:'start'});return}
 if(b.hasAttribute('data-next'))nextPage(1);
 if(b.hasAttribute('data-back'))nextPage(-1);
 if(b.dataset.mode)changeMode(b.dataset.mode);
 if(b.dataset.zoom)enlarge(b)
});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'&&mastMenu.classList.contains('menu-open')&&!dialog.open){ev.preventDefault();setMenu(false,true);return}
 if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey)return;
 if(ev.target.closest("input,textarea,select,[contenteditable=true],.mast,.foot,.maker-branch-nav,.topic-siblings"))return;
 const step=ev.key==='ArrowRight'?1:ev.key==='ArrowLeft'?-1:0;
 if(!step)return;
 if(!dialog.open&&route==='diptychs'){
  const link=$(step>0?'.diptych-next':'.diptych-prev');if(link){ev.preventDefault();location.hash=link.hash}return
 }
 if(!dialog.open&&contents[route]?.single&&!$('.printing')){
  if(ev.target.closest('.reflection')||ev.target.closest('.text-toggle'))return;
  ev.preventDefault();browseSingle(step);return
 }
 if(!dialog.open&&!Object.hasOwn(book,route))return;
 ev.preventDefault();if(dialog.open)stepLarge(step);else nextPage(step)
});
let start;
document.addEventListener('touchstart',ev=>{
 if(ev.touches.length!==1||!ev.target.closest('.plate,#zframe,.single .still:not(.printing),.diptych-pair')){start=null;return}
 const t=ev.touches[0];start=[t.clientX,t.clientY]
},{passive:true});
document.addEventListener('touchend',ev=>{
 if(!start||ev.changedTouches.length!==1)return;
 const t=ev.changedTouches[0],x=t.clientX-start[0],y=t.clientY-start[1];start=null;
 if(Math.abs(x)>54&&Math.abs(x)>2*Math.abs(y)){
   if(dialog.open)stepLarge(x<0?1:-1);else if(route==='diptychs'){const link=$(x<0?'.diptych-next':'.diptych-prev');if(link)location.hash=link.hash}else if(contents[route]?.single)browseSingle(x<0?1:-1);else nextPage(x<0?1:-1)
 }
},{passive:true});
refreshChrome();
render();

