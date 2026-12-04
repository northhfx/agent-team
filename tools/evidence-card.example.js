const {chromium}=require('playwright');const fs=require('fs');
const cards=[
{n:'evidence-02-card-2006',YEAR:'2006',KICKER:'รวมผลจากการทดลอง',NUM:'94',FINDING:'คนที่เขียนไว้ก่อนว่า <span class="hl">"ถ้าเจอแบบนี้ จะทำแบบนี้"</span> ทำได้ตามที่ตั้งใจ มากกว่าคนที่แค่ตั้งใจเฉยๆ',EFFECT:'ขนาดผล: <b>กลางถึงค่อนข้างใหญ่</b> (d = .65)',SOURCE:'Gollwitzer, P. M. &amp; Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis. <i>Advances in Experimental Social Psychology</i>, 38, 69–119. doi:10.1016/S0065-2601(06)38002-1',NOTE:'94 การทดลองอิสระ แต่ละชิ้นมีผู้เข้าร่วมของตัวเอง · ไม่ใช่งานวิจัยเรื่องเทรด'},
{n:'evidence-02-card-2024',YEAR:'2024',KICKER:'รวมผลใหม่อีกรอบ',NUM:'642',FINDING:'การวางแผน <span class="hl">"ถ้า... จะ..."</span> ยังได้ผล ทั้งด้านความคิด อารมณ์ และพฤติกรรม',EFFECT:'ขนาดผล: <b>เล็กถึงกลาง</b> (d = .27 ถึง .66) ไม่ใช่ปาฏิหาริย์ แต่เจอซ้ำๆ',SOURCE:'Sheeran, P., Listrom, O. &amp; Gollwitzer, P. M. (2024). The when and how of planning: Meta-analysis of the scope and components of implementation intentions. <i>European Review of Social Psychology</i>. doi:10.1080/10463283.2024.2334563',NOTE:'642 การทดลองอิสระ · ตัวเลขจากบทคัดย่อ · ไม่ใช่งานวิจัยเรื่องเทรด'}];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
const t=fs.readFileSync('card.html','utf8');
for(const c of cards){for(const bg of ['bg','clear']){let h=t.replace('class="BG"',`class="${bg}"`);for(const k of ['YEAR','KICKER','NUM','FINDING','EFFECT','SOURCE','NOTE'])h=h.replace(k,c[k]);
fs.writeFileSync('x.html',h);await p.goto('file:///tmp/ev/x.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:`${c.n}${bg=='clear'?'-transparent':''}.png`,omitBackground:bg=='clear'});}}
await b.close();})();
