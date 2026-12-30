const ofTitle=id=>demo.Chapters.filter(c=>c.id===id)
const volumeOf=c=>Number(c.volume)||0
const nextNo=(id,v)=>ofTitle(id).filter(c=>volumeOf(c)===+v).reduce((a,c)=>Math.max(a,Math.floor(+c.number)+1),1)
const conflict=(id,v,n,except)=>ofTitle(id).some(c=>c!==except&&volumeOf(c)===+v&&+c.number===+n)
const desc=c=>(c.volume?'Vol. '+c.volume+' · ':'')+'Ch. '+c.number+' · '+esc(c.name)
const draftList=id=>ofTitle(id).filter(c=>c.status==='Draft')
function persist(change){
 const prior=structuredClone(demo)
 change()
 try{localStorage.adminDemo=JSON.stringify(demo)}
 catch{Object.assign(demo,prior);alert('Browser storage is full. No changes saved. Try fewer files.');return}
 dialog.close();render()
 $('#toast').textContent='Saved on this device';clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2300)
}
function popup(label,html,wide=false){
 dialog.classList.toggle('wide',wide)
 $('#content').innerHTML=`<h2>${label}</h2>${html}`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
document.querySelector('dialog').addEventListener('close',()=>dialog.classList.remove('wide'))
function confirmLocal(label,text,action){
 popup(label,`<p>${text}</p><button onclick="dialog.close()">Cancel</button><button class="primary" id="accept">${label}</button>`)
 $('#accept').onclick=()=>persist(action)
}
function titlesTable(){
 return `<section><div class="row tools"><div class="tabs">${['All','Published','Featured'].map(k=>`<a aria-current="${filter===k}" href="#Titles/${k}">${k}</a>`).join('')}</div><input type="search" placeholder="Search title or author" aria-label="Find a title" oninput="findRows(this.value)"></div>
 <div class="bookrow columns"><span>Title / Author</span><span>Status</span><span>Published</span><span>Featured</span><span>Actions</span></div>
 ${demo.titles.map((t,i)=>filter==='Published'&&!t.live||filter==='Featured'&&!t.star?'':`<div class="bookrow record"><a class="bookname" href="#Titles/${t.id}">${cover(t)}<span>${esc(t.name)}<sub>${esc(t.author||'Novel')} · ${ofTitle(t.id).length} chapter${ofTitle(t.id).length===1?"":"s"}</sub></span></a><span>${t.status||'Ongoing'}</span><span>${t.live?'Published':'Draft'}</span><button class="star" aria-label="Toggle featured for ${esc(t.name)}" onclick="persist(()=>demo.titles[${i}].star=!demo.titles[${i}].star)">${t.star?'★':'☆'}</button><div class="actions"><a class="chip" href="#Titles/${t.id}">${icon('Chapters')} Chapters</a><button onclick="editTitle(${i})">Edit</button><button class="danger" onclick="removeTitle(${i})">Delete</button></div></div>`).join('')}</section>`
}
function findRows(value){document.querySelectorAll('.record').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(value.toLowerCase()))}
function removeTitle(i){
 const t=demo.titles[i]
 confirmLocal('Delete title','Remove '+esc(t.name)+' and its '+ofTitle(t.id).length+' local chapters?',()=>{demo.titles.splice(i,1);demo.Chapters=demo.Chapters.filter(c=>c.id!==t.id)})
}
function editTitle(i){
 const t=demo.titles[i]||{}
 popup(i==null?'Add title':'Edit title',`<form><label>Title<input required name="name" value="${esc(t.name||'')}"></label>
 <div class="pair"><label>Author<input name="author" value="${esc(t.author||'')}"></label><label>Alternate title<input name="alt" value="${esc(t.alt||'')}"></label></div>
 <label>Synopsis<textarea name="summary">${esc(t.summary||'')}</textarea></label>
 <label>Cover image<input type="file" accept="image/png,image/jpeg,image/webp" id="picture"></label>
 <label>Status<select name="status">${['Ongoing','Completed','Hiatus','Cancelled'].map(v=>`<option ${selected(v,t.status)}>${v}</option>`).join('')}</select></label>
 ${['Genres','Tags'].map(v=>`<details><summary>${v}</summary>${demo[v].map(x=>`<label><input type="checkbox" name="${v}" value="${esc(x)}" ${t[v]?.includes(x)?'checked':''}> ${esc(x)}</label>`).join('')}</details>`).join('')}
 ${[['live','Published'],['star','Featured'],['adult','Mature content']].map(([k,v])=>`<label><input type="checkbox" name="${k}" ${t[k]?'checked':''}> ${v}</label>`).join('')}
 <button class="primary">Save title</button></form>`)
 $('#content form').onsubmit=async e=>{
 e.preventDefault()
 const d=new FormData(e.target),file=$('#picture').files[0]
 let image=t.image
 if(file){
 try{
 const bmp=await createImageBitmap(file),c=document.createElement('canvas')
 c.width=240;c.height=360;c.getContext('2d').drawImage(bmp,0,0,240,360);image=c.toDataURL('image/jpeg',.84)
 }catch{return alert('Choose a valid cover image.')}
 }
 const id=t.id??Math.max(99,...demo.titles.map(x=>x.id))+1
 persist(()=>{demo.titles[i??demo.titles.length]={...Object.fromEntries(d),id,image,Genres:d.getAll('Genres'),Tags:d.getAll('Tags')};filter='All'})
 }
}
function chapterPage(t){
 const chapters=ofTitle(t.id).sort((a,b)=>volumeOf(a)-volumeOf(b)||a.number-b.number)
 return `<a class="back" href="#Titles">← All titles</a><section class="bookhead"><div class="bookname">${cover(t)}<div><small>NOVEL　 /　 ${chapters.length} CHAPTERS</small><h1>${esc(t.name)}</h1></div></div>
 <div class="actions"><button class="primary" onclick="editChapter(null,${t.id})">＋ Add chapter</button><button class="chip" onclick="batch(${t.id},true)">Bulk upload</button><button class="chip" onclick="batch(${t.id},false)" ${draftList(t.id).length?'':'disabled'}>Bulk publish (${draftList(t.id).length})</button></div></section>
 <section><div class="row tools"><h2>Chapters</h2><input type="search" aria-label="Find chapter" placeholder="Find chapter" oninput="findRows(this.value)"></div>
 <div class="tabs">${['All','Draft','Scheduled','Published'].map(k=>`<button aria-pressed="${filter===k}" onclick="filter='${k}';render()">${k} (${chapters.filter(c=>k==='All'||k===c.status).length})</button>`).join('')}</div>
 ${chapters.filter(c=>filter==='All'||filter===c.status).map(c=>{const i=demo.Chapters.indexOf(c);return `<div class="line record"><button class="title" onclick="editChapter(${i},${t.id})">${desc(c)}<sub>${c.price?'Early access · '+c.price+' Embers':'Free'}${c.status==='Scheduled'?' · '+c.date+' '+c.time:''}</sub></button><span class="pill ${c.status}">${c.status}</span><button onclick="editChapter(${i},${t.id})">Edit</button><button class="danger" onclick="dropChapter(${i})">Delete</button></div>`}).join('')||'<p>No chapters in this view. Add a chapter or upload files above.</p>'}</section>`
}
function dropChapter(i){confirmLocal('Delete chapter',desc(demo.Chapters[i])+' will be removed from this device.',()=>demo.Chapters.splice(i,1))}
function editChapter(i,locked){
 if(!demo.titles.length)return editTitle()
 const old=demo.Chapters[i],c=old||{},id=locked??c.id??demo.titles[0].id
 popup(old?'Edit chapter':'Add chapter',`<form>
 <label>Novel<select id="novel" ${locked!=null?'disabled':''}>${demo.titles.map(t=>`<option value="${t.id}" ${selected(t.id,id)}>${esc(t.name)}</option>`).join('')}</select></label>
 <div class="pair"><label>Volume (optional)<input type="number" name="volume" min="1" max="99999999" value="${c.volume||''}"></label><label>Chapter number<input type="number" name="number" min="0" step="any" required value="${c.number??nextNo(id,0)}"></label></div>
 <label>Chapter title<input name="name" maxlength="240" value="${esc(c.name||'')}"></label>
 <div class="row"><b>Chapter text</b><button id="preview" type="button">Preview</button></div>
 <textarea name="body" aria-label="Chapter text" placeholder="Write or paste chapter text">${esc(c.body||'')}</textarea><pre hidden></pre>
 <label>Release<select name="status"><option value="Draft">Save draft</option><option value="Published">Publish now</option><option value="Scheduled">Schedule release</option></select></label>
 <div class="pair" id="timing"><label>Release date<input type="date" name="date" value="${c.date||focus||day(today)}"></label><label>Time<input type="time" name="time" value="${c.time||'18:00'}"></label></div>
 <label><input type="checkbox" id="paid" ${c.price?'checked':''}> Early access</label><div id="priceFields" class="pair"><label>Ember price<input name="price" type="number" min="1" value="${c.price||''}"></label><label>Free from (optional)<input name="free" type="datetime-local" value="${c.free||''}"></label></div>
 <p role="alert"></p><button class="primary">Save</button></form>`,true)
 const form=$('#content form'),f=form.elements
 f.status.value=c.status||'Draft'
 function update(){
 const timed=f.status.value==='Scheduled'
 $('#timing').hidden=!timed;f.date.required=f.time.required=timed
 $('#priceFields').hidden=!f.paid.checked;f.price.required=f.paid.checked
 $('.wide .primary').textContent=f.status.selectedOptions[0].text
 }
 f.status.onchange=f.paid.onchange=update;update()
 if(!old)f.volume.oninput=f.novel.onchange=()=>f.number.value=nextNo(+f.novel.value,f.volume.value)
 $('#preview').onclick=()=>{const p=$('#content pre');p.textContent=f.body.value;p.hidden=!p.hidden;f.body.hidden=!p.hidden;$('#preview').textContent=p.hidden?'Preview':'Write'}
 form.onsubmit=e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(form));data.id=+f.novel.value
 if(!f.paid.checked)data.price=data.free=''
 const error=$('#content [role=alert]')
 if(conflict(data.id,data.volume,data.number,old))return error.textContent='This chapter number already exists in this volume.'
 if(data.status==='Scheduled'&&new Date(data.date+'T'+data.time)<=new Date())return error.textContent='Choose a future release time.'
 if(!data.body.trim()&&!old?.name)return error.textContent='Enter chapter text before saving.'
 persist(()=>{demo.Chapters[i??demo.Chapters.length]={...c,...data};filter='All';focus=''})
 }
}

function batch(id,upload){
 const title=demo.titles.find(t=>t.id===id),drafts=draftList(id)
 let rows=[],request=0
 popup(upload?'Bulk upload':'Bulk publish',`<h4>${esc(title.name)}</h4>
 <div id="configure">${upload?`<p>One UTF-8 .txt, .md or .html file per chapter. Up to 100 files, 2 MB total.</p>
 <input id="files" type="file" multiple accept=".txt,.md,.html" aria-label="Chapter files">
 <div class="pair"><label>Start at chapter<input id="start" type="number" value="${nextNo(id,0)}" min="0" max="99999"></label><label>Volume (optional)<input type="number" id="volume" min="1" max="99999999"></label></div>`:`<p>Choose up to 100 drafts. Scheduled chapters keep their release dates.</p><label><input type="checkbox" id="allDrafts"> Select all</label>`}
 <div id="batchRows"></div></div><div id="summary" hidden></div><p role="alert"></p>
 <div class="actions"><button id="cancel">Cancel</button>${upload?'<button class="chip" id="draft">Save as drafts</button>':''}<button class="primary" id="publish">Publish</button></div>`,true)
 const pane=$('#batchRows'),issue=$('#content [role=alert]'),publish=$('#publish'),draft=$('#draft'),summary=$('#summary'),config=$('#configure'),cancel=$('#cancel')
 let failure=''
 function validate(){
 const first=upload?+$('#start').value:0,vol=upload?$('#volume').value:''
 let problem=failure
 if(upload){
 if(!$('#start').value||!Number.isInteger(first)||first<0||first+rows.length-1>99999||!$('#volume').validity.valid)problem='Use whole chapter numbers from 0 to 99999 and a positive volume of up to 8 digits.'
 else{
 const duplicate=rows.findIndex((_,j)=>conflict(id,vol,first+j))
 if(duplicate>=0)problem='Chapter '+(first+duplicate)+' already exists. Change the start or volume.'
 if(rows.some(r=>r.name.length>240))problem='Shorten chapter titles to 240 characters.'
 }
 draft.textContent='Save '+rows.length+' as drafts'
 draft.disabled=!!problem||!rows.length
 }
 issue.textContent=problem
 publish.disabled=!!problem||!rows.length
 publish.textContent='Publish '+rows.length+'…'
 }
 function draw(){
 if(upload){
 pane.innerHTML=rows.map((r,i)=>`<div class="fileRow"><label>Ch. ${+$('#start').value+i} · ${esc(r.file)}<input aria-label="Chapter title ${i+1}" value="${esc(r.name)}"></label><div>${['↑','↓','×'].map((v,k)=>`<button aria-label="${['Move up','Move down','Remove'][k]} ${esc(r.file)}" data-i="${i}" data-action="${k}" ${k===0&&!i||k===1&&i===rows.length-1?'disabled':''}>${v}</button>`).join('')}</div></div>`).join('')
 pane.querySelectorAll('input').forEach((el,i)=>el.oninput=()=>{rows[i].name=el.value;validate()})
 pane.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.i,a=+btn.dataset.action;const r=rows.splice(i,1)[0];if(a!==2)rows.splice(i+(a?1:-1),0,r);draw()})
 }else{
 pane.innerHTML=drafts.map((c,i)=>`<label><input type="checkbox" ${rows.includes(c)?'checked':rows.length>=100?'disabled':''}> ${desc(c)}${c.price?' · Paid':''}</label>`).join('')
 pane.querySelectorAll('input').forEach((el,i)=>el.onchange=()=>{if(el.checked)rows.push(drafts[i]);else rows.splice(rows.indexOf(drafts[i]),1);draw()})
 $('#allDrafts').checked=rows.length===Math.min(100,drafts.length)
 }
 validate()
 }
 if(upload){
 $('#start').oninput=draw
 $('#volume').oninput=e=>{$('#start').value=nextNo(id,e.target.value);draw()}
 $('#files').onchange=async e=>{
 const seq=++request
 const files=Array.from(e.target.files)
 failure='Reading files…';rows=[];draw()
 try{
 if(!files.length||files.length>100||files.reduce((a,f)=>a+f.size,0)>2000000)throw Error('Choose 1–100 files totaling up to 2 MB.')
 const sortKey=f=>f.name.replace(/^ch(?:apter)?[. _-]*(?=\d)/i,'')
 files.sort((a,b)=>sortKey(a).localeCompare(sortKey(b),'en',{numeric:true}))
 const parsed=[]
 for(const f of files){
 if(!/\.(txt|md|html)$/i.test(f.name))throw Error('Unsupported file: '+f.name)
 let body
 try{body=new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer())}catch{throw Error('Save '+f.name+' as UTF-8.')}
 if(!body.trim()||body.includes('\0')||body.length>500000)throw Error('Check '+f.name+'. Each chapter needs 1–500,000 characters of text.')
 parsed.push({file:f.name,name:f.name.replace(/\.[^.]+$/,'').replace(/^(?:ch(?:apter)?[. _-]*)?\d+[. _-]+/i,'').replaceAll('_',' ').trim(),body})
 }
 if(seq!==request||!pane.isConnected)return
 rows=parsed;failure=''
 }catch(err){if(seq!==request||!pane.isConnected)return;failure=err.message}
 draw()
 }
 }else $('#allDrafts').onchange=e=>{rows=e.target.checked?drafts.slice(0,100):[];draw()}
 function result(){
 return upload?rows.map((r,j)=>({...r,id,number:+$('#start').value+j,volume:$('#volume').value,date:day(today),time:new Date().toTimeString().slice(0,5)})):rows
 }
 function finish(status){
 persist(()=>{
 if(upload)demo.Chapters.push(...result().map(c=>({...c,status})))
 else rows.forEach(c=>{c.status=status;c.date=day(today);c.time=new Date().toTimeString().slice(0,5)})
 filter='All'
 })
 }
 if(draft)draft.onclick=()=>finish('Draft')
 publish.onclick=()=>{
 if(!summary.hidden)return finish('Published')
 summary.hidden=false;config.hidden=true;cancel.textContent='Back';if(draft)draft.hidden=true
 summary.innerHTML='<p>Publish these chapters in the local demo?</p>'+result().map(c=>'<p>'+desc(c)+(c.price?' · Paid':'')+'</p>').join('')
 publish.textContent='Publish now'
 }
 cancel.onclick=()=>{if(summary.hidden)return dialog.close();summary.hidden=true;config.hidden=false;if(draft)draft.hidden=false;cancel.textContent='Cancel';validate()}
 draw()
}


function picker(){
 return `<section class="picker"><h2>Manage by title</h2><p>Choose a novel to add, upload or publish chapters.</p><div class="actions"><select id="choose" aria-label="Choose novel">${demo.titles.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select>${demo.titles.length?`<button class="chip" onclick="location.hash='Titles/'+$('#choose').value">Chapters →</button><button class="primary" onclick="batch(+$('#choose').value,true)">Bulk upload</button>`:'<a href="#Titles">Add a title first</a>'}</div></section>`
}
function taxonomy(v){
 const meta=demo.meta?.[v]||{}
 return `<section><h2>${v} · ${demo[v].length}</h2>${demo[v].map((x,i)=>`<div class="line"><span class="title">${esc(x)}<sub>/${esc(meta[x]?.slug||x.toLowerCase().replaceAll(' ','-'))}${v==='Genres'?' · sort '+(meta[x]?.order||0):''}</sub></span><button onclick="term(${i})">Edit</button><button class="danger" onclick="removeTerm(${i})">Delete</button></div>`).join('')}</section>`
}
function removeTerm(i){
 const v=view,old=demo[v][i]
 confirmLocal('Delete entry',esc(old),()=>{demo[v].splice(i,1);demo.titles.forEach(t=>t[v]=(t[v]||[]).filter(x=>x!==old))})
}
function term(i){
 const v=view,old=demo[v][i],data=demo.meta?.[v]?.[old]||{}
 popup(v,`<form><label>Name<input name="name" value="${esc(old||'')}" required></label><label>Slug<input name="slug" value="${esc(data.slug||'')}"></label>${v==='Genres'?`<label>Description<textarea name="description">${esc(data.description||'')}</textarea></label><label>Sort order<input name="order" type="number" value="${data.order||0}"></label>`:''}<button class="primary">Save</button></form>`)
 $('#content form').onsubmit=e=>{
 e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),name=d.name.trim()
 if(!name||demo[v].some((x,j)=>j!==i&&x.toLowerCase()===name.toLowerCase()))return alert('Enter a unique name.')
 persist(()=>{demo.meta??={};demo.meta[v]??={};demo.meta[v][name]=d;demo[v][i??demo[v].length]=name
 demo.titles.forEach(t=>t[v]=(t[v]||[]).map(x=>x===old?name:x))
 if(v==='Genres')demo[v].sort((a,b)=>(demo.meta[v][a]?.order||0)-(demo.meta[v][b]?.order||0))})
 }
}
function team(){
 const roles=['Admin','Editor','Uploader','Author','Viewer','Reader'].map(r=>'<option>'+r+'</option>').join('')
 return `<section><div class="actions"><input type="search" placeholder="Find user" aria-label="Find user" oninput="filterTeam()"><select aria-label="Filter role" id="roleFilter" onchange="filterTeam()"><option value="">All roles</option>${roles}</select><button class="chip" onclick="document.querySelectorAll('.record:not([hidden]) input').forEach(x=>x.checked=true)">Select all</button><select aria-label="New role" id="newRole">${roles}</select><button class="chip" onclick="setRoles()">Apply to selected</button></div>
 ${demo.Users.map((u,i)=>`<div class="line record" data-role="${u.role}"><input type="checkbox" aria-label="Select ${esc(u.name)}" value="${i}"><span class="title">${esc(u.name)}<sub>${u.role}${u.off?' · Inactive':''}${u.revoked?' · Sessions revoked':''}</sub></span><button onclick="manage(${i})">Role</button><button onclick="accountAction(${i},false)">${u.off?'Activate':'Deactivate'}</button><button onclick="accountAction(${i},true)">Revoke sessions</button></div>`).join('')}</section>`
}
function filterTeam(){
 const role=$('#roleFilter').value,q=$('.actions input').value.toLowerCase()
 document.querySelectorAll('.record').forEach(r=>r.hidden=!!(role&&role!==r.dataset.role)||!r.querySelector('.title').textContent.toLowerCase().includes(q))
}
function setRoles(){
 const ids=[...document.querySelectorAll('.record:not([hidden]) input:checked')].map(el=>+el.value)
 const role=$('#newRole').value
 if(!ids.length)return alert('Select a user first.')
 confirmLocal('Apply role','Set '+ids.length+' demo accounts to '+role+'?',()=>ids.forEach(i=>demo.Users[i].role=role))
}
function accountAction(i,revoke){
 const u=demo.Users[i]
 confirmLocal(revoke?'Revoke sessions':u.off?'Activate':'Deactivate',esc(u.name)+' · local demo only',()=>{if(revoke)u.revoked=true;else u.off=!u.off})
}
function reports(){
 return `<section><h2>System announcement</h2><form onsubmit="announce(event)"><label>Title<input name="name" required></label><label>Message<textarea name="body" required></textarea></label><label>Optional URL<input name="url" type="url"></label><button class="primary">Send announcement · demo</button></form>
 ${(demo.messages||[]).map(x=>`<p>${esc(x.name)} · ${esc(x.body)}</p>`).join('')}</section>
 <section><h2>Reported content</h2>${demo.Reports.map((r,i)=>`<button class="line" onclick="manage(${i})">${esc(r)} →</button>`).join('')||'<p>No open reports.</p>'}</section>`
}
function announce(e){
 e.preventDefault();const d=Object.fromEntries(new FormData(e.target))
 persist(()=>{demo.messages??=[];demo.messages.push(d)})
}
function packs(){
 const pack=demo.pack||{}
 return `<section><h2>Point packs · Starter</h2><form onsubmit="savePack(event)"><label>USD price<input type="number" step="0.01" min="0" name="price" required value="${pack.price||10}"></label><label>Embers<input type="number" min="1" name="count" required value="${pack.count||100}"></label><label>Ko-fi product code<input name="code" value="${esc(pack.code||'')}"></label><label><input type="checkbox" name="checkout" ${pack.checkout?'checked':''}> Enable checkout</label><label>Reason<input required name="reason"></label><button class="primary">Save demo pack</button></form></section>`
}
function savePack(e){e.preventDefault();persist(()=>demo.pack=Object.fromEntries(new FormData(e.target)))}

