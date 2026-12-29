/* Mô phỏng parabol y = ax²: kéo hệ số a, kéo điểm M, thử thách tự kiểm tra */
{
const $=s=>document.querySelector(s),S=$('#sim'),W=350,H=430,U=25,X=v=>W/2+v*U,Y=v=>H/2-v*U,so=v=>String(Math.round(v*1000)/1000).replace('.',',').replace('-','−');
/* [a, hoành độ điểm A, hoành độ điểm ở thử thách 2] */
const TT=[[-.5,2,4],[-1,2,1],[-2,2,1],[-.25,4,2],[.5,4,2],[1,2,1],[2,2,1],[.25,4,2]];
let a=1,x=1.5,t=TT[0],ok1=false,thay=new Set();
let nen='';for(let i=-7;i<=7;i++)nen+=`<path d="M${X(i)} 0V${H}" class="${i?'l':'t'}"/>`+(i&&i%2===0?`<text x="${X(i)}" y="${Y(0)+15}" text-anchor="middle">${so(i)}</text>`:'');
for(let j=-8;j<=8;j++)nen+=`<path d="M0 ${Y(j)}H${W}" class="${j?'l':'t'}"/>`+(j&&j%2===0?`<text x="${X(0)-6}" y="${Y(j)+4}" text-anchor="end">${so(j)}</text>`:'');
S.innerHTML=`<style>#sim .l{stroke:var(--line);stroke-width:1}#sim .t{stroke:var(--muted);stroke-width:1.6}#sim text{fill:var(--muted);font-size:12px}#sim .n{fill:var(--ink);font-weight:700;font-size:14px;paint-order:stroke;stroke:var(--surface);stroke-width:4px}</style>${nen}<text x="${W-12}" y="${Y(0)-7}" class="n" text-anchor="end">x</text><text x="${X(0)+8}" y="14" class="n">y</text><g id="simV"></g>`;
function duong(){let d='';for(let u=-7;u<=7.001;u+=.1)d+=(d?'L':'M')+X(u).toFixed(1)+' '+Math.max(-900,Math.min(1300,Y(a*u*u))).toFixed(1);return d}
function ve(){
  const y=a*x*x,A=[t[1],t[0]*t[1]*t[1]],trong=Math.abs(y)<=8.6,k=t[0]*t[2]*t[2];
  const ten=(u,v,s,c)=>`<circle cx="${X(u)}" cy="${Y(v)}" r="6.5" fill="${c}"/><text class="n" x="${X(u)+(u<0?-10:10)}" y="${Y(v)+(v<0&&v>-7?18:v>7.6?20:-8)}" text-anchor="${u<0?'end':'start'}">${s}</text>`;
  $('#simV').innerHTML=`<path d="${duong()}" fill="none" stroke="var(--accent)" stroke-width="3"/>`
    +(trong&&x?`<path d="M${X(x)} ${Y(y)}H${X(-x)}M${X(x)} ${Y(y)}V${Y(0)}" stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>${ten(-x,y,'M′','var(--ok)')}`:'')+(trong?ten(x,y,'M','var(--ok)'):'')
    +`<path d="M${X(A[0])-6} ${Y(A[1])-6}l12 12m0-12l-12 12" stroke="var(--pen)" stroke-width="3"/><text class="n" x="${X(A[0])+11}" y="${Y(A[1])+(ok1?22:5)}" style="fill:var(--pen)">A</text>`;
  $('#simA').value=a;$('#simX').value=x;$('#oA').textContent=so(a);$('#oX').textContent=so(x);
  $('#simT').innerHTML=a===0?'a = 0: đồ thị trùng trục hoành, không còn là parabol. Vì vậy hàm số này luôn cần a ≠ 0.'
    :`Tại <i>x</i> = ${so(x)}: <i>y</i> = ${so(a)} · ${x<0?`(${so(x)})`:so(x)}<sup>2</sup> = <b>${so(y)}</b>.${x?` Điểm đối xứng M′(${so(-x)}; ${so(y)}).`:''} Đồ thị nằm ${a>0?'phía trên':'phía dưới'} trục hoành${trong?'':'; M đang ở ngoài khung hình'}.`;
  if(a===t[0])ok1=true;else{ok1=false;thay.clear()}
  if(ok1&&Math.abs(x)===t[2])thay.add(x);
  const ok2=thay.size===2;
  $('#simTT').innerHTML=`<li class="${ok1?'ok':''}">Kéo <i>a</i> để parabol đi qua dấu nhân đỏ A(${so(A[0])}; ${so(A[1])}).${ok1?' Đúng rồi.':''}</li><li class="${ok2?'ok':''}">Giữ <i>a</i> đó, đưa M tới <b>cả hai</b> điểm có tung độ ${so(k)}.${ok2?' Đủ hai điểm.':thay.size?' Còn một điểm nữa.':''}</li>`;
  if(ok2)dispatchEvent(new CustomEvent('sim-dat'));
}
$('#simA').oninput=e=>{a=+e.target.value;ve()};$('#simX').oninput=e=>{x=+e.target.value;ve()};
const keo=e=>{const r=S.getBoundingClientRect();x=Math.max(-6,Math.min(6,Math.round(((e.clientX-r.left)/r.width*W-W/2)/U*2)/2));ve()};
S.addEventListener('pointerdown',e=>{S.setPointerCapture(e.pointerId);keo(e)});S.addEventListener('pointermove',e=>{if(e.buttons)keo(e)});
$('#simMoi').onclick=()=>{let n;do n=TT[Math.floor(Math.random()*TT.length)];while(n===t);t=n;ok1=false;thay.clear();if(a===t[0])a=t[0]===1?-1:1;ve()};
ve();
}
