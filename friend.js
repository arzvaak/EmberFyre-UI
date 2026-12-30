let player
function playback(n){
 const controls=$('.tools')
 controls.insertAdjacentHTML('afterend',`<div class="separate"><details><summary>Aa　Reading font</summary><select id="face" aria-label="Reading font">${options()}</select></details>
 <details><summary>♫　Narration</summary><select id="voices" aria-label="Narrator"><option value="af_heart">Heart · Soft</option><option value="af_bella">Bella · Bright</option></select> <button id="try">Preview</button></details></div>`)
 $('#face').onchange=e=>changeFont(e.target.value)
 const voices=$('#voices'),listen=$('#listen'),speed=$('.tools select')
 voices.value=state.narrator||'af_heart'
 speed.value=state.rate||'1×'
 $('.separate').insertAdjacentHTML('afterend','<div id="transport" hidden><button id="backTen" aria-label="Rewind ten seconds">−10s</button><input id="progress" aria-label="Narration time" type="range" min="0" max="100" value="0" step=".1"><output id="clock"></output><button id="forwardTen" aria-label="Skip ten seconds">+10s</button></div>')
 const line=$('#progress'),transport=$('#transport')
 const stamp=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0')
 line.oninput=()=>{if(player)player.currentTime=Number(line.value)}
 $('#backTen').onclick=()=>{if(player)player.currentTime=Math.max(0,player.currentTime-10)}
 $('#forwardTen').onclick=()=>{if(player)player.currentTime=Math.min(player.duration,player.currentTime+10)}
 const reset=()=>{transport.hidden=true;if(player){player.pause();player=null}listen.textContent='▶ Listen';$('#try').textContent='Preview'}
 function start(sample){
 if(player&&player.sample!==sample)reset()
 if(player&&!player.paused){player.pause();(sample?$('#try'):listen).textContent='▶ Resume';return}
 if(!player){
 player=new Audio('audio/'+voices.value+(sample?'-sample':n)+'.wav');player.sample=sample
 const track=player
 const key='audio-'+voices.value+n
 track.onended=()=>{if(track!==player)return;if(!sample){state[key]=0;save()}reset()}
 if(!sample){
 track.onloadedmetadata=()=>{if(track!==player)return;line.max=track.duration;track.currentTime=state[key]||0;transport.hidden=false}
 track.ontimeupdate=()=>{
 if(track!==player||!track.duration)return
 line.value=track.currentTime
 $('#clock').textContent=stamp(track.currentTime)+' / '+stamp(track.duration)
 if(Math.abs((state[key]||0)-track.currentTime)>1){state[key]=track.currentTime;save()}
 }
 }
 }
 player.playbackRate=parseFloat(speed.value)
 const active=player
 player.play().catch(()=>{if(active===player){reset();$('#status').textContent='Audio unavailable. Try another narrator.'}})
 ;(sample?$('#try'):listen).textContent='Ⅱ Pause'
 }
 listen.onclick=()=>start(false)
 $('#try').onclick=()=>start(true)
 speed.onchange=()=>{state.rate=speed.value;save();if(player)player.playbackRate=parseFloat(speed.value)}
 voices.onchange=()=>{reset();state.narrator=voices.value;save()}
}
function discussion(key){
 const div=document.createElement('section')
 div.className='talk'
 const rows=state[key]??=[]
 div.innerHTML=`<h3>Comments <span></span></h3><form><textarea required maxlength="1500" placeholder="What stayed with you?" aria-label="Comment"></textarea><button class="read">Post comment</button> <small>Saved on this device</small></form><div></div>`
 const list=div.querySelector('div')
 function show(){
 div.querySelector('span').textContent='('+rows.length+')'
 list.replaceChildren()
 for(const item of rows){
 const row=document.createElement('div')
 row.innerHTML='<button>Delete</button><strong></strong><p></p>'
 const who=document.createElement('div');who.className='who'
 const pic=document.createElement('div');pic.className='avatar';showAvatar(pic)
 const name=row.querySelector('strong');name.textContent=state.name||item.name
 who.append(pic,name);row.prepend(who)
 row.querySelector('p').textContent=item.body
 row.querySelector('button').onclick=()=>{rows.splice(rows.indexOf(item),1);save();show()}
 const reply=document.createElement('button')
 reply.textContent='Reply';reply.className='answer'
 row.append(reply)
 for(const [idx,response] of (item.replies||[]).entries()){
 const p=document.createElement('blockquote');const face=document.createElement('div');face.className='avatar';showAvatar(face)
 const erase=document.createElement('button');erase.textContent='Delete';erase.onclick=()=>{item.replies.splice(idx,1);save();show()}
 const content=document.createElement('span');content.textContent=(state.name||'Snowreader')+' · '+response.split(' · ').slice(1).join(' · ');p.append(face,content,erase);row.append(p)
 }
 reply.onclick=()=>{
 if(row.querySelector('form'))return
 const editor=document.createElement('form')
 editor.innerHTML='<textarea maxlength="1000" required aria-label="Reply"></textarea><button class="read">Post reply</button>'
 editor.onsubmit=e=>{e.preventDefault();const content=editor.querySelector('textarea').value.trim();if(!content)return;(item.replies??=[]).push((state.name||'Snowreader')+' · '+content);save();show()}
 row.append(editor);editor.querySelector('textarea').focus()
 }
 list.append(row)
 }
 }
 div.querySelector('form').onsubmit=e=>{e.preventDefault();const input=div.querySelector('textarea');if(!input.value.trim())return;rows.unshift({name:state.name||'Snowreader',body:input.value.trim()});save();input.value='';show()}
 show();page.append(div)
}
function chapterDrawer(n){
 const d=document.createElement('dialog');d.className='drawer'
 d.innerHTML=`<button aria-label="Close chapters">×</button><h3>Chapters</h3><a href="#novel/0">${books[0][0]}</a>${names.map((name,j)=>`<a class="chapter" aria-current="${j===n-1}" href="#read/${j+1}">0${j+1}　${name}</a>`).join('')}`
 page.append(d);d.onclick=e=>{if(e.target.closest('button,a'))d.close()}
 $('#chapters').onclick=()=>d.showModal()
 $('aside').insertAdjacentHTML('afterbegin','<div class="tip"><img src="svg/ash-cheer.svg" alt="Ash"><h3>Keep the fire glowing</h3></div>')
}
function account(view){
 const sign=view==='register',reset=view==='reset'
 page.innerHTML=`<div class="account"><img src="svg/ash.svg" alt="Ash"><h3>${reset?'Reset password':sign?'Create an account':'Welcome back'}</h3><p>Design preview · No credentials are sent</p>
 ${reset?'':`<div class="providers">${['Google','Discord','Apple','Facebook','Microsoft'].map(name=>`<button>Continue with ${name}</button>`).join('')}</div>`}
 <form autocomplete="off">${sign?'<label>Display name<input placeholder="Snowreader"></label>':''}<label>Email<input type="email" placeholder="reader@example.com"></label>
 ${reset?'':'<label>Password<input type="password" autocomplete="new-password" placeholder="Demo only"></label>'}<button class="read">${reset?'Send reset link':sign?'Sign up':'Sign in'}</button></form>
 <output></output><p><a href="${sign||reset?'#login':'#register'}">${sign||reset?'Return to sign in':'Create account'}</a>　${reset?'':'<a href="#reset">Forgot password?</a>'}</p></div>`
 $('.account form').onsubmit=e=>{e.preventDefault();e.target.reset();$('.account output').textContent='Preview only. No account changes or emails were made.'}
 document.querySelectorAll('.providers button').forEach(b=>b.onclick=()=>$('.account output').textContent=b.textContent+' requires provider setup.')
}
function hop(target){
 if(!target||document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const a=$('#buddy'),b=a.getBoundingClientRect(),t=target.getBoundingClientRect()
 const dx=t.left+t.width/2-b.left-b.width/2,dy=t.top-b.top
 a.animate([{transform:'none'},{transform:`translate(${dx/2}px,${dy/2-90}px) rotate(-14deg)`},{transform:`translate(${dx}px,${dy}px) scale(.66)`},{transform:'none'}],{duration:850,easing:'ease-in-out'})
}
function helper(){
 const buddy=$('#buddy')
 buddy.setAttribute('aria-expanded','false')
 const box=$('#help')
 box.hidden=true
 box.innerHTML=`<h3>Hi, I’m Ash!</h3><a id="resume" href="#read/${state.last||1}">${state.last?'Resume '+names[state.last-1]:'Read the first chapter'}</a>
 <a href="#library/notes">My highlights</a><button id="lamp">${state.dark?'Switch to daylight':'Switch to night'}</button><a href="#settings">Reading settings</a><a href="#profile">My avatar frames</a><a href="#login">Sign in or register</a><a href="https://discord.gg/qMENWRcBZF">Join Discord ↗</a>`
 buddy.onclick=()=>{box.hidden=!box.hidden;buddy.setAttribute('aria-expanded',String(!box.hidden))}
 box.onclick=e=>{if(e.target.closest('a'))box.hidden=true}
 $('#lamp').onclick=()=>{hop($('#lamp'));state.dark=!state.dark;save();appearance();if($('#moon'))$('#moon').textContent=state.dark?'☀':'☾';setTimeout(helper,480)}
 if($('#moon'))$('#moon').addEventListener('click',()=>{hop($('#moon'));helper()})
 if($('#dark'))$('#dark').addEventListener('change',()=>{hop($('#dark'));helper()})
 if($('#prose')){
 const ps=[...document.querySelectorAll('#prose p')]
 const para=+location.hash.split('/')[2]
 const go=Number.isInteger(para)?para:state['place'+state.last]
 if(go>=0&&ps[go])requestAnimationFrame(()=>{ps[go].scrollIntoView({block:'center'});ps[go].classList.add('located')})
 $('#resume').onclick=()=>{ps[state['place'+state.last]||0]?.scrollIntoView({block:'center'})}
 window.onscroll=()=>{if(scrollY<100){state['place'+state.last]=0;save();return}let index=ps.findIndex(p=>p.getBoundingClientRect().bottom>innerHeight*.35);state['place'+state.last]=index<0?ps.length-1:index;save()}
 }
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#help').hidden=true})
document.addEventListener('click',e=>{if(!e.target.closest('#buddy,#help')){$('#help').hidden=true;$('#buddy').setAttribute('aria-expanded','false')}})
