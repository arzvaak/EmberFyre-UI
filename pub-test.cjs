const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']})
try{
for(const width of [1440,390]){
const p=await b.newPage({viewport:{width,height:930},deviceScaleFactor:width===1440?.72:1})
p.setDefaultTimeout(3500);p.on('pageerror',e=>console.log(e.stack))
const url=require('url').pathToFileURL(process.cwd()+'/admin.html').href
await p.goto(url+'#Titles')
const shot=async name=>{await p.waitForTimeout(150);await p.screenshot({path:name+width+'.jpg',quality:91});assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))}
if(width===1440)await p.click('#theme')
await shot('titles')
await p.locator('.record .chip').first().click()
await p.click('.bookhead .primary')
await p.fill('[name=name]','The last train')
await p.fill('[name=body]','The last train left at midnight.')
await p.click('form button.primary')
await p.locator('.bookhead .chip').first().click()
await p.setInputFiles('#files',['Ch 10 - Snowfall.html','Ch 2 - Starlight.md','Ch 3 - Candlelight.txt'].map(name=>({name,mimeType:'text/plain',buffer:Buffer.from('A snowy evening.')})))
await p.waitForSelector('#batchRows input')
assert.equal(await p.locator('#batchRows input').first().inputValue(),'Starlight')
await p.fill('#start','31')
assert(await p.isDisabled('#draft'))
await p.fill('#start','33')
await shot('batch')
await p.locator('[aria-label^="Move down"]').first().click()
await p.click('#draft')
await p.reload()
await shot('chapters')
await p.locator('.bookhead .chip').last().click()
await p.check('#allDrafts');await p.click('#publish');await p.click('#publish')
assert.equal(await p.locator('.Published').count(),4)
assert.equal(await p.locator('.Scheduled').count(),1)
await p.goto(url+'#Titles/14')
assert.equal(await p.locator('.record').count(),1)
console.log('Passed',width)
}
}finally{await b.close()}})()

