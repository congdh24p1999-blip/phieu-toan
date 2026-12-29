/* Kí hiệu dùng khi viết bài học Toán */
const i=s=>`<i>${s}</i>`,sub=n=>`<sub>${n}</sub>`;
module.exports={i,x:i('x'),y:i('y'),a:i('a'),b:i('b'),c:i('c'),m:i('m'),O:i('O'),Ox:i('Ox'),Oy:i('Oy'),P2:i('x')+'<sup>2</sup>',am:'−',
  D:'Δ',D1:'Δ′',x1:i('x')+sub(1),x2:i('x')+sub(2),can:s=>`<span class="rt">√<span class="ov">${s}</span></span>`,
  f:(t,m)=>`<span class="fr"><span>${t}</span><span>${m}</span></span>`};
