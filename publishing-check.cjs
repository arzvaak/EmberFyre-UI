const {chromium}=require('playwright-core')
;(async()=>{const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']})
try{const p=await b.newPage({viewport:{width:390,height:840}})
p.setDefaultTimeout(3000)
p.on('pageerror',console.error)
const url=require('url').pathToFileURL(process.cwd()+'/admin.html').href
for(let v of ['Dashboard','Chapters','Titles','Genres','Tags','Users','Reports','Embers']){
await p.goto(url+'#'+v);await p.waitForTimeout(120)
console.log(v,await p.evaluate(()=>document.body.scrollWidth))
if(v==='Chapters'){await p.click('.picker .primary');await p.click('#cancel')}
if(v==='Genres'||v==='Tags'){await p.click('#workspace>.row .primary');await p.fill('[name=name]','Example');await p.click('#content .primary')}
if(v==='Reports'){await p.click('section+section .line');await p.click('#content .primary')}
if(v==='Users'){await p.click('.record input');await p.click('.actions button:last-child');await p.click('#accept')}
}
}finally{await b.close()}})()
