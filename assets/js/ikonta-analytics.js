/* Umami tracking is OFF until a Website ID is entered. */
(()=>{
  const WEBSITE_ID = '';
  if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[1-8][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(WEBSITE_ID))return;
  if(location.hostname!=='ikonta.github.io')return;
  const s=document.createElement('script');s.src='https://cloud.umami.is/script.js';s.defer=true;
  s.dataset.websiteId=WEBSITE_ID;s.dataset.domains='ikonta.github.io';s.dataset.doNotTrack='true';s.dataset.excludeSearch='true';
  document.head.appendChild(s);
})();
