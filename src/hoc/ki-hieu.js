/* Kí hiệu dùng khi viết bài học Toán */
const i=s=>`<i>${s}</i>`,sub=n=>`<sub>${n}</sub>`;
const he=(p,q)=>`<span class="cs"><span class="br">{</span><span class="rows"><span>${p}</span><span>${q}</span></span></span>`,can_=s=>`<span class="rt">√<span class="ov">${s}</span></span>`,giua=s=>`<p style="text-align:center;font-size:1.1em">${s}</p>`,mu=(s,n=2)=>`${s}<sup>${n}</sup>`,ba=s=>`<span class="cb"><sup>3</sup>${can_(s)}</span>`;
const heN=(...r)=>`<span class="cs${r.length>3?' c4':r.length>2?' c3':''}"><span class="br">{</span><span class="rows">${r.map(s=>`<span>${s}</span>`).join('')}</span></span>`,v=s=>`<span class="vc">${s}</span>`,va=s=>v(i(s)),vk=v('0');   /* v('AB'), va('u'), vectơ-không */
module.exports={sub,heN,v,va,vk,he,giua,mu,ba,i,x:i('x'),y:i('y'),a:i('a'),b:i('b'),c:i('c'),m:i('m'),O:i('O'),Ox:i('Ox'),Oy:i('Oy'),P2:i('x')+'<sup>2</sup>',am:'−',
  D:'Δ',D1:'Δ′',x1:i('x')+sub(1),x2:i('x')+sub(2),can:s=>`<span class="rt">√<span class="ov">${s}</span></span>`,
  lim:(b,t)=>`<span class="lm">lim<small>${i(b)}→${t}</small></span>`,lg:a=>`log${sub(a)}`,un:n=>i('u')+sub(n),   /* lim('x','2'), lg(2), un('n') */
  f:(t,m)=>`<span class="fr"><span>${t}</span><span>${m}</span></span>`,
  tp:(a,b,s)=>`<span class="ig"><span class="is">∫</span><span class="ib"><small>${b}</small><small>${a}</small></span><span class="ie">${s}</span></span>`,nh:s=>`<span class="ig"><span class="is">∫</span><span class="ie">${s}</span></span>`,dx:` d${i('x')}`,ol:s=>`<span class="ol">${s}</span>`};   /* tp(cận dưới, cận trên, biểu thức), nh(biểu thức) nguyên hàm, ol('A') biến cố đối */
/* viết công thức nhanh: bt('3x^2y - [a|b]') → chữ nghiêng, số mũ, chỉ số _ (chỉ số nhiều chữ, đứng thẳng: S_{xq}), phân số [tử|mẫu], dấu trừ, dấu * thành ·.
   bai({…}) đổi mọi đoạn $…$ trong bài bằng bt (moTa là chữ thường, không dùng $) */
const bt=s=>{let t=s.replace(/[A-Za-zΔ]+′*/g,m=>`\x01${m}\x02`).replace(/-/g,'−').replace(/\*/g,'·').replace(/\^(\d+|\x01[^\x02]*\x02|\([^)]*\))/g,(m,n)=>`<sup>${n.replace(/^\((.*)\)$/,'$1')}</sup>`).replace(/_\{\x01([^\x02}]*)\x02\}/g,'<sub>$1</sub>').replace(/_(\d+|\x01[^\x02]*\x02)/g,'<sub>$1</sub>');
  for(let k=0;k<4;k++)t=t.replace(/\[([^[\]|]*)\|([^[\]|]*)\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>');return t.replace(/\x01/g,'<i>').replace(/\x02/g,'</i>')};
const bai=o=>typeof o==='string'?o.replace(/\$([^$]+)\$/g,(m,s)=>bt(s)):Array.isArray(o)?o.map(bai):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,bai(v)])):o;
Object.assign(module.exports,{bt,bai});
