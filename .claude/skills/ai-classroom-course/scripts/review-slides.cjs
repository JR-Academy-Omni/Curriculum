// Screenshots every slide of a lesson served on 127.0.0.1:<port> and lists elements that run past the
// slide edge. Usage: node review-slides.cjs <port> <out-prefix>   (needs puppeteer-core and Chrome)
const puppeteer=require("puppeteer-core");
(async()=>{const [,,port,prefix]=process.argv;const b=await puppeteer.launch({executablePath:"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",headless:"new"});const p=await b.newPage();await p.setViewport({width:1600,height:900});
for(let i=1;i<=8;i++){await p.goto(`http://127.0.0.1:${port}/?slide=${i}`,{waitUntil:"networkidle2"});await new Promise(r=>setTimeout(r,700));
const over=await p.evaluate(()=>{const s=document.querySelector(".slide-slot:not([hidden]) .slide");const r=s.getBoundingClientRect();return [...s.querySelectorAll("*")].filter(e=>{const q=e.getBoundingClientRect();return q.width&&(q.bottom>r.bottom-8||q.right>r.right-8)&&getComputedStyle(e).position!=="absolute"}).map(e=>e.className||e.tagName).slice(0,4)});
await p.screenshot({path:`${prefix}-s${i}.png`});if(over.length)console.log("slide",i,"overflow:",over.join(" | "));}
await b.close();console.log("done");})();
