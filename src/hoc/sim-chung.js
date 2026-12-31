/* Khung chung của các mô phỏng hai thanh kéo (#simA, #simX): vẽ lại, đánh dấu thử thách, báo xong bằng sự kiện sim-dat.
   c: {a, x (giá trị đầu), chan(a,x) (sửa cho hợp lệ), ve(a,x) (trả {svg, chu}), oa, ox (cách viết số), tt [[câu, (a,x)=>đạt chưa]], dap [[a,x]] lời giải để thu-hoc.js bấm thử, moi() , keo(x,y,a) (chạm vào hình trả x)} */
const moPhong=c=>{
  const $=s=>document.querySelector(s),S=$('#sim'),tl=v=>v;let a=c.a,x=c.x,dung=false;const xong=new Set();
  S.dataset.dap=JSON.stringify(c.dap);
  S.innerHTML='<style>#sim .l{stroke:var(--line);stroke-width:1.2;fill:none}#sim .t{stroke:var(--muted);stroke-width:1.8;fill:none}#sim .c{stroke:var(--accent);stroke-width:3;fill:none}#sim .d{stroke:var(--ok);stroke-width:3;fill:none}#sim .p{stroke:var(--pen);stroke-width:3;fill:none}#sim text{fill:var(--muted);font-size:13px}#sim .n{fill:var(--ink);font-weight:700;font-size:16px;paint-order:stroke;stroke:var(--surface);stroke-width:5px}</style><g id="simV"></g>';
  /* chữ ló ra ngoài mép hình (điểm, mũi tên chạy tới sát mép) thì dời vào cho đọc được; chữ nằm hẳn ngoài khung là cố ý, để yên */
  const kep=()=>{const v=S.viewBox.baseVal,ep=(a,d,L)=>a<1&&a>-26&&a+d>-12?1-a:a+d>L-1&&a+d<L+26&&a<L+12?L-1-a-d:0;S.querySelectorAll('#simV text:not([transform])').forEach(t=>{const b=t.getBBox();if(!b.width)return;const x=ep(b.x,b.width,v.width),y=ep(b.y,b.height,v.height);if(x||y)t.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`)})};
  const ve=()=>{if(c.chan)[a,x]=c.chan(a,x);const k=c.ve(a,x);$('#simV').innerHTML=k.svg;kep();$('#simT').innerHTML=prettyMath(k.chu);$('#simA').value=a;$('#simX').value=x;$('#oA').textContent=(c.oa||tl)(a);$('#oX').textContent=(c.ox||tl)(x);
    if(dung)c.tt.forEach((t,i)=>{if(t[1](a,x))xong.add(i)});
    $('#simTT').innerHTML=prettyMath(c.tt.map((t,i)=>`<li class="${xong.has(i)?'ok':''}">${t[0]}${xong.has(i)?' Đã làm được.':''}</li>`).join(''));
    if(xong.size===c.tt.length)dispatchEvent(new CustomEvent('sim-dat'))};
  $('#simA').oninput=e=>{a=+e.target.value;dung=true;ve()};$('#simX').oninput=e=>{x=+e.target.value;dung=true;ve()};
  $('#simMoi').onclick=()=>{xong.clear();dung=false;a=c.a;x=c.x;if(c.moi)c.moi();ve()};
  if(c.keo){const k=e=>{const r=S.getBoundingClientRect();x=c.keo((e.clientX-r.left)/r.width*350,(e.clientY-r.top)/r.height*430,a);dung=true;ve()};
    S.addEventListener('pointerdown',e=>{S.setPointerCapture(e.pointerId);k(e)});S.addEventListener('pointermove',e=>{if(e.buttons)k(e)})}
  /* nút Chạy (khai ở KEO): cho một thanh kéo tự chạy từ đầu tới cuối, bấm lần nữa thì dừng */
  const C=$('#simChay');if(C){const t=$('#'+C.dataset.cho);let h=0;const dung_=()=>{clearInterval(h);h=0;C.textContent='Chạy'};
    C.onclick=()=>{if(h){dung_();return}const lo=+t.min,hi=+t.max,b=+t.step,n=Math.round((hi-lo)/b);let k=+t.value>=hi?0:Math.round((+t.value-lo)/b);C.textContent='Dừng';
      h=setInterval(()=>{t.value=lo+b*k;t.oninput({target:t});if(++k>n)dung_()},Math.max(30,3500/n))};
    $('#simMoi').addEventListener('click',()=>{if(h)dung_()})}
  ve();
};
const simSo=(v,n=1)=>String(Math.round(v*10**n)/10**n).replace('.',',').replace('-','−'),simD=g=>[Math.cos(g*Math.PI/180),-Math.sin(g*Math.PI/180)],
  simCung=(x,y,r,g1,g2)=>{const [a,b]=simD(g1),[c,d]=simD(g2);return`M${(x+r*a).toFixed(1)} ${(y+r*b).toFixed(1)}A${r} ${r} 0 ${g2-g1>180?1:0} 0 ${(x+r*c).toFixed(1)} ${(y+r*d).toFixed(1)}`},
  simCham=(x,y,s,m,dx=0,dy=-12)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${m}"/><text class="n" x="${(x+dx).toFixed(1)}" y="${(y+dy).toFixed(1)}" text-anchor="middle">${s}</text>`;
