const $ = id => document.getElementById(id);

import {colleges} from './catalog.js';
const saved = new Set(JSON.parse(localStorage.getItem('cf.picks') || '[]'));
let onlySaved = false;
const money = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
function render(){
  const query = $('q').value.toLowerCase().trim();
  const rows = colleges.filter(c => (!onlySaved || saved.has(c.name)) &&
    (! $('type').value || c.type===$('type').value) &&
    (!$('fees').value || c.fees<=Number($('fees').value)) &&
    (c.name+' '+c.location).toLowerCase().includes(query));
  if ($('sort').selectedIndex===1) rows.sort((a,b)=>a.fees-b.fees);
  if ($('sort').selectedIndex===2) rows.sort((a,b)=>a.name.localeCompare(b.name));
  $('saved').setAttribute('aria-pressed',String(onlySaved));
  $('saved').textContent = onlySaved ? 'Show all' : 'Shortlist ('+saved.size+')';
  $('count').textContent = rows.length ? rows.length+(rows.length===1?' college':' colleges') : onlySaved?'No saved matches':'No matches · try a wider search';
  $('list').replaceChildren(...rows.map(c=>{
    const item = document.createElement('article');
    item.className='card';
    item.innerHTML='<div class="over"></div><div><h3></h3><p></p></div><div class="row"><strong></strong><button></button></div>';
    const set=(s,v)=>item.querySelector(s).textContent=v;
    set('.over',c.type);set('h3',c.name);set('p',c.location);set('strong',money.format(c.fees));
    const btn=item.querySelector('button');
    const paint=()=>{
      btn.textContent=saved.has(c.name)?'✓ Saved':'+ Save';
      btn.setAttribute('aria-pressed',String(saved.has(c.name)));
      btn.setAttribute('aria-label',(saved.has(c.name)?'Remove ':'Save ')+c.name);
    };
    paint();
    btn.onclick=()=>{
      if(saved.has(c.name)) saved.delete(c.name);else saved.add(c.name);
      localStorage.setItem('cf.picks',JSON.stringify([...saved]));
      if(onlySaved) render();
      else { paint(); $('saved').textContent='Shortlist ('+saved.size+')'; }
    };
    return item;
  }));
}
for(const id of ['q','type','fees','sort']) $(id).oninput=render;
$('saved').onclick=()=>{onlySaved=!onlySaved;render()};
$('reset').onclick=()=>{
  $('q').value='';
  for(const id of ['type','fees','sort']) $(id).selectedIndex=0;
  onlySaved=false; render();
};
render();

