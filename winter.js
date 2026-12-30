const page=$('#page'), state=JSON.parse(localStorage.winterUI||'{}')
const save=()=>localStorage.winterUI=JSON.stringify(state)
const ids=[0,1,2,3,4,5,6,14,15,16,17,18,19,20,26]
const library=()=>state.saved||[]
const names=['First snow','A letter in the ice','The last lantern']
const chapters=[
['By the time the first snow reached the academy, every window in the north tower was burning gold.',
'Norvia counted the lights from the bridge. One for the kitchen, three for the library, six for the students who had promised, very solemnly, to stay out of trouble until morning.',
'The seventh window lit up.',
'She closed her eyes. “We don’t have a seventh room.”',
'It had been a long walk back from the village. The paper bag of chestnuts was still warm against her coat, and for a moment she considered taking the long way around the lake. Whatever had happened upstairs could surely wait another ten minutes.',
'Then someone opened the impossible window and waved.',
'Years later, when people asked her how it all began, she would remember the smallest things. The salt on her gloves. The hush of snow settling on water. The extraordinary relief of knowing that someone had been waiting for her.',
'She tucked the chestnuts under one arm and ran.'],
['The staircase ended at a wall of ice. Behind it, a letter floated at eye level, folded into the shape of a bird.',
'Norvia pressed a fingertip to the glassy surface. The bird turned its head.',
'“I suppose you want me to let you out.”',
'It shook itself so vigorously that the ice split down the middle. A shower of tiny crystals landed on her boots. The letter unfolded in her palm.',
'In her own unmistakable handwriting, she had written a single instruction.',
'Keep the last lantern lit.'],
['Six lanterns stood cold on the sill. In the seventh, a flame no bigger than a seed shivered in a pool of oil.',
'She cupped her hands around the glass. Beyond it, somewhere in the dark, a door clicked open.',
'“You came back,” said a familiar voice.',
'“Of course.” She set the bag on the table between them. “I promised you chestnuts.”',
'Outside, the snow began again. Inside, one by one, the lamps woke up.']]
function appearance(){
 document.body.classList.toggle('night',!!state.dark)
 document.documentElement.style.setProperty('--size',(state.size||20)+'px')
 motion(state.snow??!matchMedia('(prefers-reduced-motion: reduce)').matches)
 syncTheme();document.querySelectorAll('.avatar').forEach(showAvatar)

}
$('#snow').onclick=()=>{state.snow=document.body.classList.contains('still');save();appearance()}
const features=$('article').cloneNode(true)
function settings(){
 page.innerHTML=`<div class="panel narrow"><h3>Settings</h3><a class="chapter" href="admin.html">Admin studio <span>Open demo →</span></a>
 <label>Dark mode <input id="dark" type="checkbox" ${state.dark?'checked':''}></label>
 <label>Falling snow <input id="flakes" type="checkbox" ${document.body.classList.contains('still')?'':'checked'}></label>
 <label>Reading size <input type="range" min="16" max="30" value="${state.size||20}"></label>
 <p class="sample">The hush of snow settling on water.</p>
 <a class="read" href="${state.last?'#read/'+state.last:'#home'}">Return to ${state.last?'chapter':'home'}</a> <a href="/register" id="join">Create account ↗</a></div>`
 $('#join').href='#register'
 $('#dark').onchange=e=>{state.dark=e.target.checked;save();appearance()}
 $('#flakes').onchange=()=>$('#snow').click()
 $('[type=range]').oninput=e=>{state.size=+e.target.value;save();appearance()}
}
function profile(){
 page.innerHTML=`<div class="panel narrow profile"><div class="banner"></div><div class="avatar"></div>
 <h3 id="display"></h3><form><label>Display name <input id="username" required maxlength="32"></label>
 <label>Avatar <input type="file" accept="image/*" id="photo"></label><label>Banner <input type="file" accept="image/*" id="banner"></label>
 <button class="read">Save profile</button> <output></output></form>
 <h3>Avatar frames</h3><p>${state.points??9100} demo points · <a href="https://discord.gg/qMENWRcBZF">Claim daily on Discord ↗</a></p>
 <div class="frames"></div>
 <p>Local preview only. No Discord points are spent.</p></div>`
 $('#display').textContent=$('#username').value=state.name||'Snowreader'
 if(state.banner) $('.banner').style.backgroundImage='url("'+state.banner+'")'
 appearance()
 frameRoom()
 $('form').onsubmit=async e=>{
 e.preventDefault()
 try{
 for(const key of ['photo','banner']){
 const f=$('#'+key).files[0];if(!f)continue
 const img=await createImageBitmap(f),c=document.createElement('canvas')
 c.width=key==='photo'?300:1200;c.height=key==='photo'?300:400
 const scale=Math.max(c.width/img.width,c.height/img.height)
 c.getContext('2d').drawImage(img,(c.width-img.width*scale)/2,(c.height-img.height*scale)/2,img.width*scale,img.height*scale)
 state[key]=c.toDataURL('image/jpeg',.85)
 }
 state.name=$('#username').value.trim()||'Snowreader';save();profile();$('output').textContent='Saved on this device'
 }catch{$('output').textContent='Could not save. Try a smaller JPEG or PNG.'}
 }
}
let quoteFile
function stopAudio(){if(player){player.pause();player=null}}
function reader(n){
 state.last=n;save()
 page.innerHTML=`<div class="reader">
 <div class="tools"><button id="chapters">☰ Chapters</button><button id="listen">▶ Listen</button><select aria-label="Narration speed"><option>0.8×</option><option selected>0.92×</option><option>1×</option><option>1.25×</option><option>1.5×</option></select><button id="minus">A−</button><button id="plus">A+</button><button id="moon" aria-label="Switch theme">${state.dark?'☀':'☾'}</button></div>
 <div class="paper"><div class="heading"><img src="cocoa.png" alt=""><small>CHAPTER 0${n}</small><h3>${names[n-1]}</h3><a href="#novel/0">${books[0][0]}</a></div>
 <div id="status" role="status">Select a passage to highlight it or share a quote.</div>
 <div id="prose"></div>
 <div class="orn">❄</div>
 <aside>Thank you so much for reading! If you’d like to support the site’s upkeep, you can now join our membership program here: <button data-support="tiers">Link</button><br><br>If you enjoyed the chapter, feel free to leave a small tip here: <button data-support="">click here</button>. As a thank you, an advanced chapter will be shared once we reach $6 in support. Please don’t forget to mention the series you’re supporting!</aside>
 <div class="turn">${n>1?'<a href="#read/'+(n-1)+'">← Previous</a>':'<a href="#novel/0">← Novel info</a>'}${n<3?'<a class="read" href="#read/'+(n+1)+'">Next chapter →</a>':'<a href="#novel/0">All chapters →</a>'}</div></div>
 <div hidden id="selection"><button id="mark">Highlight</button><button id="share">Share quote</button><button id="annotate" hidden>Note</button><button id="dismiss" aria-label="Close highlight tools">×</button></div>
 <dialog id="card"><button onclick="this.parentNode.close()">×</button><canvas></canvas><a class="read" download="EmberFyre-quote.png">Download PNG</a><button id="send">Share</button></dialog></div>`
 document.querySelectorAll('[data-support]').forEach(b=>b.onclick=()=>window.open(['https:/','ko-fi.com','emberfyre',b.dataset.support].filter(Boolean).join('/'),'_blank','noopener,noreferrer'))
 $('#moon').onclick=e=>{state.dark=!state.dark;save();appearance();e.target.textContent=state.dark?'☀':'☾'}
 for(const [key,d] of [['minus',-1],['plus',1]])$('#'+key).onclick=()=>{state.size=Math.min(30,Math.max(16,(state.size||20)+d));save();appearance()}
 const paragraphs=chapters[n-1],key='marks'+n
 const marks=state[key]??=[]
 function paint(){
 $('#prose').replaceChildren()
 paragraphs.forEach((line,i)=>{
 const p=document.createElement('p')
 let at=0
 marks.filter(m=>m.i===i).sort((a,b)=>a.start-b.start).forEach(m=>{
 const mark=document.createElement('mark');mark.textContent=line.slice(m.start,m.end)
 mark.dataset.tone=m.tone||'honey';mark.title=m.note||'Highlight options';mark.tabIndex=0;mark.onkeydown=e=>{if(e.key==='Enter')mark.click()}
 mark.onclick=()=>{if(!getSelection().isCollapsed)return;selected=mark.textContent;editing=m;openTools(mark.getBoundingClientRect())}
 p.append(line.slice(at,m.start),mark);at=m.end
 })
 p.append(line.slice(at));$('#prose').append(p)
 })
 }
 paint()
 let selected='',ranges=[],editing=null
 function openTools(rect){
 const bar=$('#selection')
 bar.hidden=false;$('#annotate').hidden=!editing;$('#mark').textContent=editing?'Delete':'Highlight'
 bar.style.top=Math.max(10,Math.min(innerHeight-72,rect.top>125?rect.top-63:rect.bottom+10))+'px'
 bar.style.left=Math.max(154,Math.min(innerWidth-154,rect.left+rect.width/2))+'px'
 }
 $('#selection').onpointerdown=e=>e.preventDefault()
 const toolbar=$('#selection')
 document.addEventListener('click',function dismiss(e){
 if(!toolbar.isConnected){document.removeEventListener('click',dismiss);return}
 if(editing&&!e.target.closest('mark,#selection')){$('#dismiss').click()}
 })
 document.onselectionchange=()=>{
 const sel=getSelection()
 if(sel.isCollapsed&&editing)return
 editing=null;if(sel.isCollapsed||!$('#prose').contains(sel.anchorNode)||!$('#prose').contains(sel.focusNode)){ $('#selection').hidden=true;return }
 const range=sel.getRangeAt(0)
 selected=sel.toString().trim();ranges=[]
 document.querySelectorAll('#prose p').forEach((p,i)=>{
 if(!range.intersectsNode(p))return
 const offset=(node,pos,def)=>{if(!p.contains(node))return def;const r=document.createRange();r.selectNodeContents(p);r.setEnd(node,pos);return r.toString().length}
 let start=offset(range.startContainer,range.startOffset,0),end=offset(range.endContainer,range.endOffset,p.textContent.length)
 while(start<end&&/\s/.test(p.textContent[start]))start++
 while(end>start&&/\s/.test(p.textContent[end-1]))end--
 if(end>start)ranges.push({i,start,end})
 })
 if(selected)openTools(range.getBoundingClientRect());else $('#selection').hidden=true
 }
 $('#annotate').onclick=()=>{
 const target=editing,d=document.createElement('dialog')
 d.className='annotation'
 d.innerHTML='<h3>Margin note</h3><blockquote></blockquote><label>Highlight color <select><option value="honey">Honey</option><option value="sky">Sky</option><option value="rose">Rose</option></select></label><textarea aria-label="Margin note" placeholder="Write a thought…" maxlength="800"></textarea><button class="read">Save note</button><button class="cancel">Cancel</button>'
 d.querySelector('blockquote').textContent=selected
 const area=d.querySelector('textarea'),tone=d.querySelector('select')
 area.value=target.note||'';tone.value=target.tone||'honey'
 d.querySelector('.read').onclick=()=>{target.note=area.value.trim();target.tone=tone.value;save();paint();d.close()}
 d.querySelector('.cancel').onclick=()=>d.close()
 d.onclose=()=>d.remove()
 page.append(d);$('#dismiss').click();d.showModal()
 }
 $('#selection').onmousedown=e=>e.preventDefault()
 document.getElementById('prose').onpointerdown=e=>{if(!e.target.closest('mark')){editing=null;$('#selection').hidden=true}}
 document.getElementById('prose').onkeydown=e=>{if(e.key==='Escape')$('#dismiss').click()}
 $('#dismiss').onclick=()=>{editing=null;$('#selection').hidden=true;getSelection().removeAllRanges()}
 $('#mark').onclick=()=>{
 if(editing){marks.splice(marks.indexOf(editing),1);editing=null;save();paint();$('#selection').hidden=true;$('#status').textContent='Highlight removed.';return}
 for(const r of ranges){
 for(const m of [...marks])if(m.i===r.i&&m.start<=r.end&&m.end>=r.start){
 r.note=[r.note,m.note].filter(Boolean).join('\n');r.tone=m.tone;r.start=Math.min(r.start,m.start);r.end=Math.max(r.end,m.end);marks.splice(marks.indexOf(m),1)
 }
 marks.push(r)
 }
 save();paint();$('#selection').hidden=true;hop($('#status'));$('#status').textContent='Highlight saved. Tap it for options.'
 }
 $('#share').onclick=()=>{quote(selected,n);$('#dismiss').click()}
 chapterDrawer(n);discussion("chapter"+n)
}
function quote(text,n){
 const c=$('#card canvas'),ctx=c.getContext('2d'),lines=[]
 ctx.font='42px Georgia'
 let line=''
 for(const word of text.split(/\s+/)){
 if(ctx.measureText(line+' '+word).width>880){lines.push(line);line=''}
 line+=(line?' ':'')+word
 }
 lines.push(line);c.width=1080;c.height=Math.max(720,400+lines.length*65)
 const g=ctx.createLinearGradient(0,0,0,c.height);g.addColorStop(0,'#071a32');g.addColorStop(1,'#294e73');ctx.fillStyle=g;ctx.fillRect(0,0,c.width,c.height)
 ctx.strokeStyle='#ebbc8b';ctx.strokeRect(32,32,1016,c.height-64)
 ctx.textAlign='center';ctx.fillStyle='#ffd199';ctx.font='42px Ice';ctx.fillText('EmberFyre',540,132)
 ctx.fillStyle='white';ctx.font='42px Georgia'
 lines.forEach((l,i)=>ctx.fillText(l,540,(c.height-lines.length*65)/2+65*i+36))
 ctx.font='28px Georgia';ctx.fillStyle='#ffdaaa';ctx.fillText(books[0][0]+' · Chapter '+n,540,c.height-100)
 $('#card a').href=c.toDataURL()
 $('#send').hidden=true
 c.toBlob(b=>{quoteFile=new File([b],'quote.png',{type:'image/png'});if($('#send'))$('#send').hidden=!navigator.canShare?.({files:[quoteFile]})})
 $('#send').onclick=async()=>{try{await navigator.share({files:[quoteFile]})}catch{$('#send').textContent='Use download'}}
 $('#card').showModal()
}
const frameNames=['None','Glacier Crown','Phoenix Fire','Moonlit Wings','Frostfire','Ash • Stargazer','Ash • Hearthkeeper','Ash • Aurora','Bluebell Waltz','Cloud Nine','Starfall','Foxfire','Ink Dragon','First Blossom']
const fonts=['Georgia','Story','Cambria','Palatino Linotype','Segoe UI','Arial']
const options=()=>fonts.map(f=>`<option ${state.font===f?'selected':''}>${f}</option>`).join('')
function changeFont(f){
 state.font=f;save();document.body.style.setProperty('--face','"'+f+'",Georgia')
}
function novelPage(i){
 const first=i===0
 page.innerHTML=`<div class="edition"><div class="jacket">${book(i)}<button id="add" class="read">${library().includes(i)?'✓ In library':'+ Add to library'}</button></div>
 <div class="blurb"><small>${genreNames.filter(g=>tags[g].includes(i)).map(g=>'<a href="#browse/'+g+'">'+g.toUpperCase()+'</a>').join('　 /　 ')}</small>
 <h3>${books[i][0]}</h3>
 <p>${first?features.querySelector('p').textContent:'Sign in on EmberFyre for the full synopsis.'}</p>
 <a class="read" href="${first?'#read/'+(state.last||1):site+books[i][1]}">${first?state.last?'Continue reading':'Start reading':'Open novel ↗'}</a>
 </div>
 <div class="contents"><h3>Chapters</h3>
 ${first?`<button id="sort">Oldest first ↓</button><div id="entries">${names.map((name,j)=>`<a class="entry" href="#read/${j+1}"><em>0${j+1}</em>${name}<sub>${state.last===j+1?'Last opened':''}　 →</sub></a>`).join('')}</div>`:'<p>Sign in on EmberFyre to see this novel’s published chapters.</p><a class="read" href="'+site+books[i][1]+'">View chapter list ↗</a>'}</div></div>`
 $('#add').onclick=()=>{state.saved=library().includes(i)?library().filter(k=>k!==i):[i,...library()];save();novelPage(i)}
 discussion('novel'+i)
 if(first)$('#sort').onclick=()=>{const entries=$('#entries');entries.append(...Array.from(entries.children).reverse());$('#sort').textContent=entries.firstElementChild.hash==='#read/1'?'Oldest first ↓':'Newest first ↑'}
}
function libraryPage(){
 const marks=names.flatMap((name,j)=>(state['marks'+(j+1)]||[]).map(m=>`<a class="chapter" href="#read/${j+1}/${m.i}"><span>“${chapters[j][m.i].slice(m.start,m.end)}”<em>${(m.note||"").replaceAll("&","&amp;").replaceAll("<","&lt;")}</em></span><sub>${name}</sub></a>`))
 page.innerHTML=`<section class="den"><img class="ash" src="svg/ash.svg" alt="Ash the reader"><h3>My library</h3>
 <p>${state.last?'Ash saved your place in <em>'+names[state.last-1]+'</em>.':'Meet Ash, your fireside reading companion.'}</p>
 <a class="read" href="#read/${state.last||1}">${state.last?'Continue reading':'Read a sample'} →</a></section>
 <section class="bookcase"><div class="fireplace"><img src="cocoa.png" alt=""><small>BY THE FIRE</small><h3>Reading journal</h3><p>${state.last?names[state.last-1]:"Your first chapter awaits"}　·　${marks.length} saved passages</p></div><div class="tabs"><button id="mine">My books (${library().length})</button><button id="notes">Highlights (${marks.length})</button></div><div id="collection"></div></section>`
 function tab(notes){
 $('#mine').ariaPressed=!notes;$('#notes').ariaPressed=notes
 $('#collection').innerHTML=notes?marks.join('')||'<p>Select a passage in a chapter to save your first highlight.</p>':`${library().length?'':'<p>Save a story to start your own shelf.</p><h3>Ash’s picks</h3>'}<div class="rack">${(library().length?library():[0,14,15,16,19]).map(i=>book(i)).join('')}</div><a class="read" href="#browse">Browse books →</a>`
 if(notes)noteButtons()
 }
 $('#mine').onclick=()=>{history.replaceState(null,'','#library');tab(false)};$('#notes').onclick=()=>{history.replaceState(null,'','#library/notes');tab(true)};tab(location.hash.endsWith('/notes'))
}
function frameRoom(){
 $('.profile h3:last-of-type').id='wardrobe'
 $('.frames').innerHTML=frameNames.map((name,i)=>`<button data-id="${i}"><div class="avatar" data-frame="${i}"></div>${name}<sub>${(state.frame||0)===i?'Equipped':!i||state['own'+i]?'Equip':'Redeem · '+i*100+' pts'}</sub></button>`).join('')
 $('.frames').insertAdjacentHTML('afterend','<p role="status" id="reward"></p>')
 appearance()
 document.querySelectorAll('.frames button').forEach((btn,i)=>btn.onclick=()=>{
 if(i&&!state['own'+i]){
 if((state.points??9100)<100*i){$('#reward').textContent='You need '+(100*i-(state.points??9100))+' more points.';return}
 state.points=(state.points??9100)-100*i;state['own'+i]=true
 }
 state.frame=i;save();profile();$('#wardrobe').scrollIntoView({block:'center'})
 })
}
function magic(){
 document.body.style.setProperty('--face','"'+(state.font||'Georgia')+'",Georgia')
 if($('#prose'))playback(state.last)
 if($('#flakes')){
 $('#flakes').parentNode.insertAdjacentHTML('afterend',`<label>Reading font<select id="face">${options()}</select></label>`)
 $('#face').onchange=e=>changeFont(e.target.value)
 }
}
document.addEventListener('pointerover',e=>{
 const b=e.target.closest('button,a')
 if(!b||b.contains(e.relatedTarget)||document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const spark=document.createElement('img');spark.src='svg/spark.svg';spark.className='dust';spark.style.left=e.clientX+'px';spark.style.top=e.clientY+'px';document.body.append(spark);setTimeout(()=>spark.remove(),800)
})

function route(){
 window.onscroll=null;stopAudio();document.onselectionchange=null
 $('dialog').close();$('#links').classList.remove('open')
 let [view,arg]=location.hash.slice(1).split('/')
 let home=!['login','register','reset','novel','read','profile','settings','library','rankings','browse'].includes(view)
 $('.hero').hidden=$('#books').hidden=!home;page.hidden=home;page.innerHTML=''
 document.body.dataset.view=home?'home':view
 if(view==='read')reader([1,2,3].includes(+arg)?+arg:1)
 if(view==='novel')novelPage(ids.includes(+arg)?+arg:0)
 if(['login','register','reset'].includes(view))account(view)
 if(view==='profile')profile()
 if(view==='settings')settings()
 if(view==='library')libraryPage()
 if(view==='rankings')leaders()
 if(view==='browse')catalog(arg)
 appearance();magic();scrollTo(0,0);helper();follow()
}
$('#results').onclick=()=>$('dialog').close()
window.onhashchange=route
window.onpagehide=stopAudio
route()

// Fixed irregular margins keep the paper still when switching chapters.
function paperEdge(){
 const points=[]
 for(let side=0;side<4;side++){
  for(let i=0;i<160;i++){
   const t=i*100/160, k=side*160+i
   const depth=(2.4+1.2*Math.sin(k*23)+Math.max(0,Math.sin(k*.37))*(2+1.8*Math.cos(k*7))).toFixed(1)+'px'
   const far='calc(100% - '+depth+')'
   points.push([t+'% '+depth,far+' '+t+'%',(100-t)+'% '+far,depth+' '+(100-t)+'%'][side])
  }
 }
 return 'polygon('+points.join(',')+')'
}
document.documentElement.style.setProperty('--paper-edge',paperEdge())
