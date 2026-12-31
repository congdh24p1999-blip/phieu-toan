/* phân lớp theo mức năng lượng; Cr, Cu có một electron 4s nhảy sang 3d */
{const PL=[['1s',1,1],['2s',2,1],['2p',2,3],['3s',3,1],['3p',3,3],['4s',4,1],['3d',3,5],['4p',4,3]],MU='⁰¹²³⁴⁵⁶⁷⁸⁹',mu=n=>[...String(n)].map(c=>MU[c]).join('');
const KH=' H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const dien=Z=>{let n=Z;const E={};for(const [t,,o] of PL){const k=Math.min(n,2*o);E[t]=k;n-=k}if(Z===24||Z===29){E['4s']--;E['3d']++}return E},doc=(e,o)=>e<=o?e:2*o-e;
moPhong({a:7,x:2,dap:[[10,2],[21,3],[15,3]],
  ve(Z,n){const E=dien(Z),Y=k=>322-k*40,o=26;let s='';const X={'1s':60,'2s':60,'3s':60,'4s':60,'2p':110,'3p':110,'4p':110,'3d':204};
    PL.forEach(([t,l,so],k)=>{const y=Y(k),x=X[t],m=l===n?'accent':'muted';s+=`<text x="${x-8}" y="${y+18}" text-anchor="end" style="font-weight:700;fill:var(--${m})">${t}</text>`;
      for(let i=0;i<so;i++){const xo=x+i*o,e=E[t],c=(e>i?1:0)+(e>so+i?1:0);s+=`<rect x="${xo}" y="${y}" width="${o}" height="${o}" style="fill:var(--${l===n?'accent-soft':'surface'});stroke:var(--${m});stroke-width:1.5"/>`;
        const mt=(u,len)=>`<path d="M${u} ${y+(len?21:5)}V${y+(len?6:20)}m-3.5 ${len?5:-5}l3.5 ${len?-5:5}l3.5 ${len?5:-5}" style="stroke:var(--ink);stroke-width:1.8;fill:none"/>`;if(c)s+=mt(xo+(c>1?8:13),1);if(c>1)s+=mt(xo+18,0)}});
    s+=lT(16,350,16,40,'t')+`<path d="M16 32l-4 9h8z" style="fill:var(--muted)"/><text x="10" y="24">năng lượng</text>`;
    const cfg=PL.filter(p=>E[p[0]]).sort((a,b)=>a[1]-b[1]||'spdf'.indexOf(a[0][1])-'spdf'.indexOf(b[0][1])).map(p=>p[0]+mu(E[p[0]])).join(' '),el=PL.filter(p=>p[1]===n).reduce((a,p)=>a+E[p[0]],0),dt=PL.reduce((a,p)=>a+doc(E[p[0]],p[2]),0);
    return{svg:s+lD(376,`${KH[Z]} (Z = ${Z}): ${cfg}`,'ink',14)+lD(400,`Lớp n = ${n}: ${el} electron, tối đa ${2*n*n}`,'accent',15)+lD(422,`Electron độc thân: ${dt}`,'pen',15),
      chu:Z===24||Z===29?`<b>${KH[Z]} là trường hợp đặc biệt</b>: một electron 4s chuyển sang 3d để phân lớp 3d ${Z===24?'có đúng nửa số electron tối đa':'đầy'}.`:Z>18&&Z<21?'Phân lớp 4s có năng lượng thấp hơn 3d nên được điền <b>trước</b>.':'Trong một phân lớp, mỗi ô nhận <b>một electron trước</b>, sau đó mới ghép đôi.'}},
  tt:[['Tìm nguyên tử nhỏ nhất có lớp thứ hai đầy electron.',(Z,n)=>Z===10],['Tìm nguyên tử đầu tiên có electron ở phân lớp 3d.',(Z,n)=>Z===21],['Tìm nguyên tử có đúng 3 electron ở phân lớp 3p.',(Z,n)=>Z===15]]});}
