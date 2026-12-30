/* Góc giữa kim giờ và kim phút */
{
moPhong({a:4,x:30,dap:[[3,0],[6,0],[2,30]],oa:v=>v+' giờ',ox:v=>v+' phút',
  ve(h,m){const G=(h%12)*30+m/2,P=m*6,d=Math.abs(G-P),g=Math.min(d,360-d),O=[175,205],D=(v,r)=>{const [c,s]=simD(90-v);return(O[0]+c*r).toFixed(1)+' '+(O[1]+s*r).toFixed(1)},tu=(P-G+360)%360<=180?G:P;
    let s='<circle class="t" cx="175" cy="205" r="150" style="fill:var(--surface);stroke-width:3"/>';for(let i=1;i<=60;i++)s+=`<path class="t" style="stroke-width:${i%5?1:3}" d="M${D(i*6,150)}L${D(i*6,i%5?144:138)}"/>`;
    for(let i=1;i<=12;i++){const [x,y]=D(i*30,120).split(' ');s+=`<text class="n" x="${x}" y="${+y+6}" text-anchor="middle">${i}</text>`}
    if(g>0)s+=`<path d="M175 205L${D(tu,58)}A58 58 0 0 1 ${D(tu+g,58)}Z" fill="var(--ok)" fill-opacity=".25" stroke="var(--ok)" stroke-width="2"/>`;
    const loai=g===0?'hai kim trùng nhau':g<90?'góc nhọn':g===90?'góc vuông':g<180?'góc tù':'góc bẹt';
    return{svg:s+`<path class="c" style="stroke-width:7;stroke-linecap:round" d="M175 205L${D(G,78)}"/><path class="p" style="stroke-width:4;stroke-linecap:round" d="M175 205L${D(P,104)}"/><circle cx="175" cy="205" r="7" fill="var(--ink)"/><text class="n" x="175" y="395" text-anchor="middle">${h} giờ ${m?m+' phút':'đúng'}</text>`,
      chu:`Tính từ số 12 theo chiều quay của kim:<br>kim giờ ở ${simSo(G)}°${m?` (${(h%12)*30}° + ${simSo(m/2)}°)`:''}, kim phút ở ${P}°.<br>Góc giữa hai kim: <b>${simSo(g)}°</b>, ${loai}.`}},
  tt:[['Đặt một giờ đúng để hai kim tạo thành góc vuông.',(h,m)=>m===0&&(h===3||h===9)],['Đặt giờ để hai kim tạo thành góc bẹt.',(h,m)=>h===6&&m===0],['Đặt 2 giờ 30 phút. Vì sao góc không phải là 120°?',(h,m)=>h===2&&m===30]]});
}
