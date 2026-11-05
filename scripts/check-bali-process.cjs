const {chromium}=require('@playwright/test');
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true});try{
for(const width of [1366,390]){
const page=await browser.newPage({viewport:{width,height:width===390?844:650}});
await page.goto('http://localhost:3001/');
await page.waitForFunction(()=>!!document.documentElement.dataset.portfolioReady);
for(const progress of [0,.5,1,.5]){
await page.locator('#bali-process').evaluate((el,p)=>{const top=el.getBoundingClientRect().top+scrollY;scrollTo({top:top+p*(el.offsetHeight-innerHeight),behavior:'instant'});},progress);
await page.waitForTimeout(650);
console.log(width,progress,await page.locator('#bali-process').evaluate(el=>{const v=el.querySelector('video');return {time:v.currentTime,duration:v.duration,overflow:document.documentElement.scrollWidth>innerWidth,visible:[...el.querySelectorAll('[data-process-step]')].filter(c=>+getComputedStyle(c).opacity>.7).map(c=>c.querySelector('h3').textContent),bounds:v.getBoundingClientRect().toJSON()};}));
if(progress===.5)await page.screenshot({path:`C:/Users/User/Documents/ChatGPT/content/bali-process-${width}.png`});
}
await page.close();}
}finally{await browser.close();}})();


