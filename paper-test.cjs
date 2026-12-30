const {chromium}=require('playwright-core'),assert=require('node:assert')
;(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--disable-gpu']})
try{
for(const width of [1440,390]){
const p=await browser.newPage({viewport:{width,height:900}})
const url=require('url').pathToFileURL(process.cwd()+'/index.html').href
await p.goto(url);await p.evaluate(()=>document.fonts.ready)
for(const mode of ['light','dark']){
if(mode==='dark')await p.click('#theme')
for(const route of ['home','read/1','rankings']){
await p.goto(url+'#'+route)
const selector=route==='home'?'#books article,#shelves section':route==='rankings'?'.leaders':'.paper'
await p.waitForSelector(selector)
const styles=await p.locator(selector).evaluateAll(es=>es.map(el=>getComputedStyle(el).clipPath))
assert(styles.every(v=>route==='rankings'?v==='none':v.startsWith('polygon')))
assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
if(route!=='rankings'&&(mode==='light'||width===1440)){
const name=route==='home'?'fivehome':'chapter'
await p.screenshot({path:'previews/'+name+(mode==='dark'?'Dark':'')+width+'.jpg',fullPage:true,quality:90})
}
}
console.log(width,mode,'passed')
}
}
}finally{await browser.close()}
})()
