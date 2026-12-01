/* Desca Learning Resources: catalogue-first interface. No productivity state is ever modified. */
(function(){
'use strict';
const legacyKey='desca-os-state-v1',storageKey='desca-learning-resources-v1';
const $=selector=>document.querySelector(selector);
const lib=globalThis.DescaLearningLibrary;
if(!lib){const root=$('#resourceGrid');if(root)root.textContent='The learning catalogue could not be loaded. Reload the page to try again.';return}
const subjects=lib.categories.filter(c=>lib.subjects.includes(c.id));
const extraFilters=lib.categories.filter(c=>['advanced','recent','saved','mine'].includes(c.id));
const labels={all:'All resources',advanced:'Advanced study',recent:'Recently opened',saved:'Favourites',mine:'My resources'};
const escapeHtml=input=>String(input??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const readJSON=key=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}};
const persisted=readJSON(storageKey);
const legacy=readJSON(legacyKey);
const favKeys=['mathFavorites','satFavorites','psikotesFavorites','learningFavorites','quickResourceRecent','learningCustomResources'];
const fallbackSettings=legacy&&typeof legacy.settings==='object'&&legacy.settings?legacy.settings:{};
const sourceSettings=persisted&&typeof persisted.settings==='object'&&persisted.settings?persisted.settings:fallbackSettings;
const settings={};
for(const key of favKeys)settings[key]=Array.isArray(sourceSettings[key])?sourceSettings[key].slice():[];
const state={settings,english:{sites:Array.isArray(legacy?.english?.sites)?legacy.english.sites:[]}};
const englishCatalog=Array.isArray(globalThis.DescaEnglishResources)?globalThis.DescaEnglishResources:[];
let theme=persisted?.theme==='dark'||(!persisted&&fallbackSettings.theme==='dark')?'dark':'light';
let active='all',query='',sort=persisted?.sort==='alphabetical'?'alphabetical':'recommended';
const toastNode=$('#toast'),dialog=$('#addDialog');
let toastTimer=null;
const collection=()=>lib.catalog(state,englishCatalog);
const categoryTitle=id=>lib.categories.find(c=>c.id===id)?.label||labels[id]||'All resources';
const sourceName=item=>categoryTitle(item.category);
function notify(message){
 if(!toastNode)return;
 toastNode.textContent=message;toastNode.hidden=false;
 if(toastTimer)clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>{toastNode.hidden=true},3000);
}
function save(){
 try{
  localStorage.setItem(storageKey,JSON.stringify({theme,sort,settings:state.settings}));
  return true
 }catch{
  notify('Changes could not be saved to this browser.');
  return false
 }
}
function applyTheme(){
 document.documentElement.dataset.theme=theme;
 const toggle=$('#themeToggle');
 toggle.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');
 $('#themeGlyph').textContent=theme==='dark'?'☀':'☾';
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==='dark'?'#0b1526':'#f6f8fc';
}
function catalogueStats(items){
 $('#totalResources').firstChild.textContent=String(items.length);
 $('#totalDisciplines').textContent=String(subjects.length);
 const fav=items.filter(item=>lib.isFavorite(state,item)).length;
 $('#totalFavourites').textContent=String(fav);
 $('#headerSavedCount').textContent=String(fav);
}
function subjectGrid(items){
 const descriptions={
  math:'Proof, theory & discovery',
  english:'Language, fluency & expression',
  sat:'Preparation with purpose',
  psikotes:'Reasoning & cognitive aptitude',
  research:'Literature, ideas & inquiry'
 };
 const symbols={math:'∑',english:'Aa',sat:'S·A·T',psikotes:'Ψ',research:'⌘'};
 $('#disciplineGrid').innerHTML=subjects.map((c,index)=>{
  const count=items.filter(item=>item.category===c.id).length;
  return '<button type="button" class="discipline-card discipline-'+escapeHtml(c.id)+'" data-filter="'+escapeHtml(c.id)+'">'+
   '<span class="discipline-card-top"><span class="discipline-index">0'+(index+1)+' / LEARNING AREA</span><span class="discipline-arrow" aria-hidden="true">↗</span></span>'+
   '<span class="discipline-glyph" aria-hidden="true">'+escapeHtml(symbols[c.id])+'</span>'+
   '<span class="discipline-copy"><strong>'+escapeHtml(c.label)+'</strong><small>'+escapeHtml(descriptions[c.id])+'</small></span>'+
   '<span class="discipline-count">'+count+' curated sources <span aria-hidden="true">↗</span></span></button>';
 }).join('');
}
function filterChips(){
 const all=[lib.categories.find(c=>c.id==='all'),...subjects,...extraFilters].filter(Boolean);
 $('#filterRow').innerHTML=all.map(c=>
  '<button type="button" class="filter-chip" data-filter="'+escapeHtml(c.id)+'" aria-pressed="'+(active===c.id)+'">'+escapeHtml(c.label)+'</button>'
 ).join('');
}
function resourceCard(item){
 const favorite=lib.isFavorite(state,item);
 const fromUser=item.source==='custom';
 const id=escapeHtml(item.id),name=escapeHtml(item.title),url=escapeHtml(item.url);
 const tag=escapeHtml(item.tag||'Resource');
 const access=escapeHtml(item.access||'Check access conditions');
 const initial=escapeHtml((item.title.trim().charAt(0)||'R').toUpperCase());
 const hostname=escapeHtml(new URL(item.url).hostname.replace(/^www\./,''));
 return '<article class="resource-card">'+
  '<div class="resource-top"><div class="resource-identity"><span class="resource-monogram" aria-hidden="true">'+initial+'</span><span class="resource-host">'+hostname+'</span></div>'+
  '<div class="resource-actions"><button type="button" class="favourite-button" data-action="favourite" data-id="'+id+'" aria-pressed="'+favorite+'" aria-label="'+(favorite?'Remove from favourites: ':'Add to favourites: ')+name+'">'+(favorite?'★':'☆')+'</button>'+
  (fromUser?'<button type="button" class="remove-button" data-action="remove" data-id="'+id+'" aria-label="Remove saved resource: '+name+'">×</button>':'')+
  '</div></div>'+
  '<div class="resource-tags"><span class="resource-tag">'+escapeHtml(sourceName(item))+'</span><span class="resource-tag muted">'+tag+'</span></div>'+
  '<h3>'+name+'</h3><p>'+escapeHtml(item.desc||'Explore this learning resource on its original website.')+'</p>'+
  '<div class="resource-bottom"><small>'+access+'</small><a href="'+url+'" target="_blank" rel="noopener noreferrer" data-action="open" data-id="'+id+'" aria-label="Open '+name+' in a new tab">Visit resource <span aria-hidden="true">↗</span></a></div></article>';
}
function updateResults(scroll=false){
 const items=collection(),filtered=lib.filtered(state,items,active,query,sort);
 catalogueStats(items);
 filterChips();
 $('#resultCount').textContent=filtered.length+' '+(filtered.length===1?'resource':'resources');
 $('#activeDescription').textContent=query?'Matching “'+query+'”':categoryTitle(active);
 $('#clearFilters').hidden=(active==='all'&&!query);
 $('#resourceGrid').innerHTML=filtered.length?filtered.map(resourceCard).join(''):
  '<div class="empty-state"><strong>No matching resources</strong><p>Try another subject or clear your search to browse the full collection.</p><button data-action="reset" type="button">Show all resources</button></div>';
 if(scroll)$('#resources').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
}
function updateAll(){
 subjectGrid(collection());
 updateResults(false);
}
function setFilter(id,scroll=true){
 if(!lib.categories.some(c=>c.id===id))id='all';
 active=id;query='';$('#resourceSearch').value='';$('#heroSearch').value='';
 history.replaceState(null,'','#'+(id==='all'?'library':id));
 updateResults(scroll);
}
function currentHash(){
 const id=decodeURIComponent(location.hash.slice(1));
 if(lib.categories.some(c=>c.id===id))return id;
 return 'all';
}
function addResource(form){
 const values=new FormData(form);
 const title=String(values.get('title')||'').trim();
 const url=lib.normalizeUrl(String(values.get('url')||''));
 const category=String(values.get('category')||'math');
 const error=$('#formMessage');
 error.hidden=true;
 if(title.length<2||!url||!lib.subjects.includes(category)){
  error.textContent='Enter a valid resource name, website address and discipline.';error.hidden=false;return
 }
 if(collection().some(item=>item.url===url)){
  error.textContent='This website is already in your collection.';error.hidden=false;return
 }
 const id='user_'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,9));
 state.settings.learningCustomResources.push({id,title,url,category});
 save();dialog.close();form.reset();setFilter('mine');notify('Resource saved to your collection.');
}
function removeResource(id){
 if(!id.startsWith('custom:'))return;
 const item=collection().find(x=>x.id===id&&x.source==='custom');
 if(!item)return;
 if(!confirm('Remove “'+item.title+'” from your personal resources?'))return;
 state.settings.learningCustomResources=state.settings.learningCustomResources.filter(x=>'custom:'+x.id!==id);
 state.settings.learningFavorites=state.settings.learningFavorites.filter(x=>x!==id);
 state.settings.quickResourceRecent=state.settings.quickResourceRecent.filter(x=>x!==id);
 save();updateAll();notify('Resource removed.');
}
document.addEventListener('click',event=>{
 const target=event.target.closest('[data-filter],[data-action]');
 if(!target)return;
 if(target.dataset.filter){
  event.preventDefault();setFilter(target.dataset.filter);return
 }
 const action=target.dataset.action,id=target.dataset.id;
 if(action==='open'){
  const list=state.settings.quickResourceRecent;
  state.settings.quickResourceRecent=[id,...list.filter(x=>x!==id)].slice(0,24);
  save();
  if(active==='recent')updateResults();
  return
 }
 event.preventDefault();
 if(action==='add'){
  $('#formMessage').hidden=true;
  dialog.showModal();dialog.querySelector('[name="title"]').focus();
 }else if(action==='close'){
  dialog.close();
 }else if(action==='reset'){
  setFilter('all');
 }else if(action==='favourite'){
  const item=collection().find(x=>x.id===id);
  if(!item)return;
  lib.toggleFavorite(state,item);save();updateResults();
  notify(lib.isFavorite(state,item)?'Added to favourites.':'Removed from favourites.');
 }else if(action==='remove'){
  removeResource(id);
 }
});
$('#themeToggle').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';applyTheme();save()});
$('#resourceSearch').addEventListener('input',event=>{query=event.target.value.trim();$('#heroSearch').value=query;updateResults()});
$('#heroSearch').addEventListener('input',event=>{
 query=event.target.value.trim();
 active='all';
 $('#resourceSearch').value=query;
 updateResults();
});
$('#heroSearch').addEventListener('keydown',event=>{
 if(event.key==='Enter'){event.preventDefault();$('#resources').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
});
$('#heroSearchSubmit').addEventListener('click',()=>$('#resources').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));
$('#sortResources').addEventListener('change',event=>{sort=event.target.value==='alphabetical'?'alphabetical':'recommended';save();updateResults()});
$('#clearFilters').addEventListener('click',()=>setFilter('all',false));
$('#addResourceForm').addEventListener('submit',event=>{event.preventDefault();addResource(event.target)});
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
window.addEventListener('hashchange',()=>{
 const requested=currentHash();
 if(requested!==active){active=requested;query='';$('#resourceSearch').value='';$('#heroSearch').value='';updateResults()}
});
document.addEventListener('keydown',event=>{
 if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!(event.target instanceof HTMLInputElement)&&!(event.target instanceof HTMLTextAreaElement)&&!dialog.open){
  event.preventDefault();$('#resourceSearch').focus();$('#resources').scrollIntoView({block:'start'});
 }
});
active=currentHash();$('#sortResources').value=sort;applyTheme();updateAll();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
