const tags={"action":[0,4,6,8,9,10,11,13,16,23,25],"adult":[3,5,15,22,27,31,32],"adventure":[0,4,6,8,9,10,13,16,23,25],"drama":[1,2,3,5,6,7,9,11,12,14,15,17,18,19,20,21,22,24,26,29,30,32],"fantasy":[0,3,5,6,7,8,9,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],"josei":[3,18,20,26,27,28,29,30,31,32],"mature":[15,22,26,27,28,31],"romance":[1,3,5,7,12,14,15,16,17,18,19,20,21,22,23,24,26,27,28,29,30,31,32],"smut":[1,3,5,27,31,32]}
const genreNames=Object.keys(tags).sort()
function catalog(arg){
 const active=genreNames.includes(arg)?arg:''
 let list=active?ids.filter(i=>tags[arg].includes(i)):arg==='popularity'?ids.slice(1,7):arg==='newest'?[14,15,16,17,0,26]:arg==='latest_updated'?[0,14,15,16,17,18,19,20]:ids
 page.innerHTML=`<section class="catalog"><h3>${({popularity:'Popular novels',newest:'Newly added',latest_updated:'Recent updates'})[arg]||'Books'}</h3><div class="filter" aria-label="Filter by genre">${['',...genreNames].map(g=>`<a href="#browse${g?'/'+g:''}" aria-current="${active===g&&!(!g&&arg)}">${g||'All books'}</a>`).join('')}</div><p>${list.length} titles${active?' in '+active:''}</p><div class="grid">${list.map(i=>book(i)).join('')}</div></section>`
}
function leaders(){
 const list=ids.slice(1,7)
 page.innerHTML=`<section class="leaders"><div class="summit"><small>EMBERFYRE　 ✧　 POPULARITY</small><h3>Novel rankings</h3><div class="top3">${[1,0,2].map(j=>`<div class="place rank${j+1}"><b>${j+1}</b>${book(list[j])}</div>`).join('')}</div></div>
 <div class="ladder">${list.slice(3).map((i,j)=>`<div><em>0${j+4}</em>${book(i,genreNames.filter(g=>tags[g].includes(i)).slice(0,3).join(' · '))}<span>→</span></div>`).join('')}</div></section>`
}
function noteButtons(){
 const rows=names.flatMap((_,j)=>(state['marks'+(j+1)]||[]).map(m=>[j,m]))
 document.querySelectorAll('#collection .chapter').forEach((link,i)=>{
 const [j,m]=rows[i],wrap=document.createElement('div'),btn=document.createElement('button')
 wrap.className='savedNote';link.replaceWith(wrap);wrap.append(link,btn)
 btn.textContent='Delete';btn.setAttribute('aria-label','Delete highlight '+(i+1))
 btn.onclick=()=>{const a=state['marks'+(j+1)];a.splice(a.indexOf(m),1);save();libraryPage()}
 })
}
function syncTheme(){
 const button=$('#theme')
 button.setAttribute('aria-label',state.dark?'Use light mode':'Use dark mode')
 button.title=button.getAttribute('aria-label')
 button.innerHTML=state.dark?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M20.7 14.3A9 9 0 0 1 9.7 3.4a9 9 0 1 0 11 10.9Z"/></svg>'
 if($('#dark'))$('#dark').checked=!!state.dark
 if($('#moon'))$('#moon').textContent=state.dark?'☀':'☾'
}
$('#theme').onclick=()=>{state.dark=!state.dark;save();appearance();helper();hop($('#theme'))}
function showAvatar(a){
 a.style.backgroundPosition=state.photo?'center':'85% center'
 a.style.backgroundImage='url("'+(state.photo||'winter.png')+'")'
 if(!a.closest('.frames'))a.dataset.frame=state.frame||''
}
let lastInput=Date.now(),celebrate=0,watcher
function mood(){
 const icon=$('#buddy img')
 const elapsed=Date.now()-lastInput
 const mode=celebrate>Date.now()?'cheer':elapsed>45000?'sleep':elapsed>15000||!$('#prose')?'cocoa':'reading'
 if(icon.dataset.mode!==mode){icon.dataset.mode=mode;icon.src='svg/ash-'+mode+'.svg'}
}
function follow(){
 watcher?.disconnect()
 celebrate=0;lastInput=Date.now();mood()
 if(!$('#prose'))return
 watcher=new IntersectionObserver(entries=>{
 if(entries.some(e=>e.isIntersecting)){
 celebrate=Date.now()+6500;mood();watcher.disconnect()
 }
 },{threshold:.4})
 watcher.observe($('.tip'))
}
;['pointerdown','scroll','keydown','pointermove'].forEach(ev=>window.addEventListener(ev,()=>{lastInput=Date.now()},{passive:true}))
setInterval(mood,700)

