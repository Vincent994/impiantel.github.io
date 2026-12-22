(()=>{
 const cover=document.getElementById('inizio');
 const day=document.getElementById('dayMode'),night=document.getElementById('nightMode');
 const image=document.getElementById('nightImage'),status=document.getElementById('lightError');
 const key='impiantel.villa';
 function show(isNight){
  cover.classList.toggle('is-night',isNight);
  day.setAttribute('aria-pressed',String(!isNight));
  night.setAttribute('aria-pressed',String(isNight));
  try{localStorage.setItem(key,isNight?'night':'day')}catch{}
 }
 function failed(){
  show(false);
  night.disabled=true;
  status.textContent='Vista notturna non disponibile. Ricarica la pagina per riprovare.';
 }
 image.onerror=failed;
 day.onclick=()=>show(false);
 night.onclick=()=>show(true);
 if(image.complete&&!image.naturalWidth)failed();
 else if(new URLSearchParams(location.search).get('vista')==='giorno')show(false);
 else try{if(localStorage.getItem(key)==='night')show(true)}catch{}
})();
