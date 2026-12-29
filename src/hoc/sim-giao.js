/* Mô phỏng số giao điểm của parabol y = x² và đường thẳng y = mx + n, gắn với Δ của x² − mx − n = 0 */
{
const $=s=>document.querySelector(s),S=$('#sim'),W=350,H=430,U=27,V=30,OY=310,X=v=>W/2+v*U,Y=v=>OY-v*V,
  so=v=>String(Math.round(v*100)/100).replace('.',',').replace('-','−'),dau=v=>v<0?'−':'+',he=v=>Math.abs(v)===1?'':so(Math.abs(v));
/* số giao điểm cần đạt, kèm m giữ cố định */
const TT=[[2,'hai điểm chung'],[1,'đúng một điểm chung (đường thẳng tiếp xúc với parabol)'],[0,'không có điểm chung']];
let m=1,n=2,xong=new Set(),dem=0;
let nen='';for(let i=-6;i<=6;i++)nen+=`<path d="M${X(i)} 0V${H}" class="${i?'l':'t'}"/>`+(i&&i%2===0?`<text x="${X(i)}" y="${Y(0)+15}" text-anchor="middle">${so(i)}</text>`:'');
for(let j=-3;j<=10;j++)nen+=`<path d="M0 ${Y(j)}H${W}" class="${j?'l':'t'}"/>`+(j&&j%2===0?`<text x="${X(0)-6}" y="${Y(j)+4}" text-anchor="end">${so(j)}</text>`:'');
let pr='';for(let u=-3.6;u<=3.601;u+=.1)pr+=(pr?'L':'M')+X(u).toFixed(1)+' '+Y(u*u).toFixed(1);
S.innerHTML=`<style>#sim .l{stroke:var(--line);stroke-width:1}#sim .t{stroke:var(--muted);stroke-width:1.6}#sim text{fill:var(--muted);font-size:12px}#sim .n{fill:var(--ink);font-weight:700;font-size:14px;paint-order:stroke;stroke:var(--surface);stroke-width:4px}</style>${nen}<text x="${W-12}" y="${Y(0)-7}" class="n" text-anchor="end">x</text><text x="${X(0)+8}" y="14" class="n">y</text><path d="${pr}" fill="none" stroke="var(--accent)" stroke-width="3"/><g id="simV"></g>`;
function ve(){
  const D=m*m+4*n,k=D>0?2:D===0?1:0,c=Math.sqrt(Math.max(D,0)),R=k===2?[(m-c)/2,(m+c)/2]:k===1?[m/2]:[];
  $('#simV').innerHTML=`<path d="M${X(-7)} ${Y(-7*m+n)}L${X(7)} ${Y(7*m+n)}" stroke="var(--pen)" stroke-width="3"/>`
    +R.map((x,i)=>{const y=x*x,ph=i===R.length-1&&k===2||k===1;return`<path d="M${X(x)} ${Y(y)}V${Y(0)}" stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="${X(x)}" cy="${Y(y)}" r="6.5" fill="var(--ok)"/><text class="n" x="${Math.min(W-34,Math.max(34,X(x)+(ph?12:-12)))}" y="${Y(0)+32}" text-anchor="middle">${so(x)}</text>`}).join('');
  $('#simA').value=m;$('#simX').value=n;$('#oA').textContent=so(m);$('#oX').textContent=so(n);
  const pt=`<i>x</i><sup>2</sup>${m?` ${dau(-m)} ${he(m)}<i>x</i>`:''}${n?` ${dau(-n)} ${so(Math.abs(n))}`:''} = 0`;
  $('#simT').innerHTML=`Phương trình hoành độ giao điểm: ${pt}.<br>Δ = <b>${so(D)}</b> ${D>0?'> 0':D<0?'< 0':''}: ${k===2?`hai nghiệm <i>x</i> ${R.every(x=>Number.isInteger(x*4))?'=':'≈'} ${so(R[0])} và <i>x</i> ${R.every(x=>Number.isInteger(x*4))?'=':'≈'} ${so(R[1])}, hai điểm chung`:k===1?`nghiệm kép <i>x</i> = ${so(R[0])}, một điểm chung`:'vô nghiệm, không có điểm chung'}.`;
  if(dem++)xong.add(k);
  $('#simTT').innerHTML=TT.map(([v,s])=>`<li class="${xong.has(v)?'ok':''}">Kéo để parabol và đường thẳng có ${s}.${xong.has(v)?' Đã làm được.':''}</li>`).join('');
  if(xong.size===3)dispatchEvent(new CustomEvent('sim-dat'));
}
$('#simA').oninput=e=>{m=+e.target.value;ve()};$('#simX').oninput=e=>{n=+e.target.value;ve()};
$('#simMoi').onclick=()=>{xong.clear();dem=0;m=[-2,-1,1,2][Math.floor(Math.random()*4)];n=3;ve()};
ve();
}
