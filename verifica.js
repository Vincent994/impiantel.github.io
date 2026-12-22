const comune=document.getElementById('city'),places=document.getElementById('places'),cityStatus=document.getElementById('cityStatus');
const cleanCity=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const towns=comuniItalia.map(([name,province,other])=>({
 label:name+' ('+province+')',province:province.toLowerCase(),keys:[name,other].filter(Boolean).map(cleanCity)
}));
let confirmedCity='', suggestions=[], activeTown=-1;
function matchCity(value){
 const parts=value.match(/^(.+?)\s*\(([a-z]{2})\)$/i);
 const key=cleanCity(parts?parts[1]:value);
 const prov=parts?parts[2].toLowerCase():'';
 const typed=value.match(/^(.+?)[,\s]+([a-z]{2})$/i);
 if(!key)return {matches:[],exact:[]};
 const exact=[],prefix=[];
 for(const town of towns){
  if(prov&&town.province!==prov)continue;
  if(town.keys.includes(key)||(typed&&typed[2].toLowerCase()===town.province&&town.keys.includes(cleanCity(typed[1]))))exact.push(town);
  else if(prefix.length<8&&town.keys.some(k=>k.startsWith(key)||(k+town.province).startsWith(key)))prefix.push(town);
 }
 return {matches:exact.concat(prefix).slice(0,8),exact};
}
function closeCities(){
 places.hidden=true;comune.setAttribute('aria-expanded','false');comune.removeAttribute('aria-activedescendant');activeTown=-1;
}
function chooseCity(town){
 comune.value=town.label;
 document.getElementById('result').replaceChildren();
 comune.focus();checkCity(false);
}
function checkCity(show){
 const value=comune.value.trim(),{matches,exact}=matchCity(value);
 confirmedCity=exact.length===1?exact[0].label:'';
 const invalid=value&&!matches.length,ambiguous=exact.length>1;
 const message=confirmedCity?'✓ '+confirmedCity:!value?'Comuni italiani · Elenco ISTAT del 21/02/2026':ambiguous?'Scegli la provincia del comune.':invalid?'Comune non trovato. Controlla il nome o indica il comune della frazione.':'Continua a scrivere o scegli un comune.';
 comune.setCustomValidity(confirmedCity?'':value?message:'Inserisci il comune dell’intervento.');
 comune.classList.toggle('valid',!!confirmedCity);
 comune.setAttribute('aria-invalid',String(!!invalid||!!value&&!show&&!confirmedCity));
 cityStatus.textContent=message;
 cityStatus.className=confirmedCity?'good':invalid||ambiguous?'bad':'';
 closeCities();suggestions=matches;
 if(show&&matches.length&&!(matches.length===1&&value===confirmedCity)){
  places.replaceChildren();
  matches.forEach((town,i)=>{
   const li=document.createElement('li');li.id='town-'+i;li.setAttribute('role','option');li.textContent=town.label;
   li.onmousedown=e=>e.preventDefault();li.onclick=()=>chooseCity(town);places.append(li);
  });
  places.hidden=false;comune.setAttribute('aria-expanded','true');
 }
 updateRequest();
 return !!confirmedCity;
}
comune.oninput=()=>{document.getElementById('result').replaceChildren();checkCity(true)};
comune.onfocus=()=>checkCity(true);
comune.onblur=()=>{checkCity(false);if(confirmedCity)comune.value=confirmedCity};
comune.onkeydown=e=>{
 if(e.isComposing)return;
 if(e.key==='Escape'){closeCities();return}
 if(e.key==='Enter'&&!places.hidden){
  e.preventDefault();
  if(activeTown>=0)chooseCity(suggestions[activeTown]);
  else if(confirmedCity)chooseCity(suggestions[0]);
  else if(suggestions.length===1)chooseCity(suggestions[0]);
  return;
 }
 if(!['ArrowDown','ArrowUp'].includes(e.key))return;
 if(places.hidden)checkCity(true);
 if(places.hidden)return;
 e.preventDefault();
 const n=suggestions.length;
 activeTown=activeTown<0?(e.key==='ArrowDown'?0:n-1):(activeTown+(e.key==='ArrowDown'?1:-1)+n)%n;
 Array.from(places.children).forEach((li,i)=>li.setAttribute('aria-selected',String(i===activeTown)));
 const selected=places.children[activeTown];comune.setAttribute('aria-activedescendant',selected.id);selected.scrollIntoView({block:'nearest'});
};
