const paths=[...document.querySelectorAll('.board path')],dot=document.getElementById('dot');
const lens=paths.map(p=>p.getTotalLength());
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  paths.forEach((p,i)=>{p.style.strokeDasharray=lens[i]+' '+(lens[i]+30);p.style.strokeDashoffset=lens[i];p.style.opacity=0});
  let i=0,d=0,last;
  requestAnimationFrame(function step(t){
    d+=Math.min(t-(last??t),50)*.35;last=t;
    const p=paths[i];p.style.opacity=1;
    const at=Math.min(d,lens[i]);
    p.style.strokeDashoffset=lens[i]-at;
    const q=p.getPointAtLength(at);dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y);
    if(d>=lens[i]){i++;d=0}
    if(i<paths.length)requestAnimationFrame(step);else dot.style.display='none';
  });
}else dot.style.display='none';
(()=>{
const $=id=>document.getElementById(id),cuts=[...document.querySelectorAll('.cut')],len=cuts.map(p=>p.getTotalLength());
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let run=0;
function finish(){$('head').style.display='none';$('gap').style.opacity=1;$('hole').style.opacity=1;$('face').setAttribute('fill','#ddb878');$('piece').style.transform='translate(14px,-28px)';$('piece').style.filter='drop-shadow(-14px 24px 8px rgba(0,0,0,.55))';$('state').textContent='Finished: your tag is cut and ready.'}
function start(){
const me=++run;let i=0,d=0,last;
$('piece').style.transform=$('piece').style.filter='';$('gap').style.opacity=$('hole').style.opacity=0;$('face').setAttribute('fill','#c99f63');
if(still){finish();return}
$('head').style.display='';
cuts.forEach((p,k)=>{p.style.strokeDasharray=len[k]+' '+(len[k]+30);p.style.strokeDashoffset=len[k];p.style.opacity=0});
requestAnimationFrame(function step(t){
if(me!==run)return;
d+=Math.min(t-(last??t),50)*.22;last=t;
const p=cuts[i],at=Math.min(d,len[i]),q=p.getPointAtLength(at);
p.style.opacity=1;p.style.strokeDashoffset=len[i]-at;
$('head').setAttribute('transform','translate('+q.x+' '+q.y+')');
$('state').textContent=i?'Cutting the shape…':'Engraving the logo…';
if(d>=len[i]){i++;d=0}
if(i<cuts.length)requestAnimationFrame(step);else finish();
});
}
$('again').onclick=start;
const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();start()}},{threshold:.5});
io.observe($('cnc'));
})();
