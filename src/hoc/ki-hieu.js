/* Kí hiệu dùng khi viết bài học Toán */
const i=s=>`<i>${s}</i>`,sub=n=>`<sub>${n}</sub>`;
const he=(p,q)=>`<span class="cs"><span class="br">{</span><span class="rows"><span>${p}</span><span>${q}</span></span></span>`,can_=s=>`<span class="rt">√<span class="ov">${s}</span></span>`,giua=s=>`<p style="text-align:center;font-size:1.1em">${s}</p>`,mu=(s,n=2)=>`${s}<sup>${n}</sup>`,ba=s=>`<span class="cb"><sup>3</sup>${can_(s)}</span>`;
const heN=(...r)=>`<span class="cs${r.length>3?' c4':r.length>2?' c3':''}"><span class="br">{</span><span class="rows">${r.map(s=>`<span>${s}</span>`).join('')}</span></span>`,v=s=>`<span class="vc">${s}</span>`,va=s=>v(i(s)),vk=v('0');   /* v('AB'), va('u'), vectơ-không */
module.exports={sub,heN,v,va,vk,he,giua,mu,ba,i,x:i('x'),y:i('y'),a:i('a'),b:i('b'),c:i('c'),m:i('m'),O:i('O'),Ox:i('Ox'),Oy:i('Oy'),P2:i('x')+'<sup>2</sup>',am:'−',
  D:'Δ',D1:'Δ′',x1:i('x')+sub(1),x2:i('x')+sub(2),can:s=>`<span class="rt">√<span class="ov">${s}</span></span>`,
  lim:(b,t)=>`<span class="lm">lim<small>${i(b)}→${t}</small></span>`,lg:a=>`log${sub(a)}`,un:n=>i('u')+sub(n),   /* lim('x','2'), lg(2), un('n') */
  f:(t,m)=>`<span class="fr"><span>${t}</span><span>${m}</span></span>`,
  tp:(a,b,s)=>`<span class="ig"><span class="is">∫</span><span class="ib"><small>${b}</small><small>${a}</small></span><span class="ie">${s}</span></span>`,nh:s=>`<span class="ig"><span class="is">∫</span><span class="ie">${s}</span></span>`,dx:` d${i('x')}`,ol:s=>`<span class="ol">${s}</span>`};   /* tp(cận dưới, cận trên, biểu thức), nh(biểu thức) nguyên hàm, ol('A') biến cố đối */
