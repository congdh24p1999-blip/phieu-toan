/* 1 cm = 2,4 đơn vị ngang; chiều cao vẽ phóng đại 14 đơn vị mỗi cm */
moPhong({a:15,x:45,dap:[[15,30],[15,45],[15,10],[-15,30]],chan:(f,d)=>[f===0?5:f,d],oa:v=>(v>0?'+':'')+simSo(v)+' cm',ox:v=>v+' cm',
  ve(f,d){const O=190,Y=150,k=2.4,H=14,h=2,vc=f>0&&d===f,dp=vc?Infinity:d*f/(d-f),m=vc?0:-dp/d,ht=f>0,xa=O-d*k,ya=Y-h*H*1.4,q=1.4*H,xf=O+Math.abs(f)*k,XF=O-Math.abs(f)*k;
    let s=lT(4,Y,346,Y,'t')+lT(O,Y-100,O,Y+100,'c')+(ht?`<path d="M${O} ${Y-106}l-7 12h14zM${O} ${Y+106}l-7 -12h14z" style="fill:var(--accent)"/>`:`<path d="M${O} ${Y-94}l-7 -12h14zM${O} ${Y+94}l-7 12h14z" style="fill:var(--accent)"/>`);
    for(const [x,t] of [[xf,'F′'],[XF,'F']])s+=simCham(x,Y,t,'var(--muted)',0,22);
    s+=lM(xa,Y,h*q,90,'pen')+lC(xa-10,ya-2,'B','pen')+lC(xa-10,Y+18,'A','pen');
    const cat=(x1,y1,x2,y2,l,o)=>{const g=(y2-y1)/(x2-x1),X=x2>x1?346:4;let x=X,y=y1+g*(X-x1);if(y<20||y>285){y=y<20?20:285;x=x1+(y-y1)/g}return lT(x1,y1,x,y,l,o)};
    s+=lT(xa,ya,O,ya,'l','style="stroke:var(--ok);stroke-width:2"')+cat(O,ya,ht?xf:O+10,ht?Y:ya-(Y-ya)*10/Math.abs(f)/k,'l','style="stroke:var(--ok);stroke-width:2"')+cat(xa,ya,O,Y,'l','style="stroke:var(--accent);stroke-width:2"');
    const xi=O+dp*k,yi=Y-m*h*q,trong=!vc&&xi>2&&xi<348&&Math.abs(yi-Y)<140;
    if(!vc&&trong){if(dp<0)s+=lT(O,ya,xi,yi,'l',lK)+lT(xa,ya,xi,yi,'l',lK);s+=lM(xi,Y,Math.abs(m)*h*q,m>0?90:-90,'ink')+lC(xi+(dp<0&&Math.abs(xi-xa)<22?16:12),yi+(m>0?-2:12),'B′','ink')}
    const loai=vc?'':dp>0?`Ảnh thật, ngược chiều, ${gan(-m,1)?'bằng vật':-m>1?'lớn hơn vật':'nhỏ hơn vật'}`:`Ảnh ảo, cùng chiều, ${m>1?'lớn hơn vật':'nhỏ hơn vật'}`;
    return{svg:s+lD(316,ht?'Thấu kính hội tụ':'Thấu kính phân kì','accent',16)+lD(342,vc?'Vật ở tiêu điểm: ảnh ở rất xa':loai,'ink',16)+lD(368,vc?'Hai tia ló song song nhau':`Ảnh cách thấu kính ${xx(Math.abs(dp),1)==="="?"":"≈ "}${simSo(Math.abs(dp))} cm, cao ${xx(Math.abs(m)*2,1)==="="?"":"≈ "}${simSo(Math.abs(m)*2)} cm`,'pen',15)+(vc||trong?'':`<text x="14" y="392">Ảnh nằm ngoài khung hình.</text>`),
      chu:!ht?'Thấu kính phân kì <b>luôn</b> cho ảnh ảo, cùng chiều, nhỏ hơn vật.':d>2*f?'Vật ở ngoài khoảng 2f: ảnh thật <b>nhỏ hơn</b> vật.':d===2*f?'Vật cách thấu kính đúng 2f: ảnh thật <b>bằng</b> vật.':d>f?'Vật ở giữa f và 2f: ảnh thật <b>lớn hơn</b> vật.':vc?'Vật đúng ở tiêu điểm: hai tia ló song song, không cắt nhau.':'Vật trong khoảng tiêu cự: ảnh <b>ảo</b>, lớn hơn vật, như khi dùng kính lúp.'}},
  tt:[['Với tiêu cự 15 cm, tìm chỗ đặt vật để ảnh thật bằng vật.',(f,d)=>f===15&&d===30],['Tạo ảnh thật nhỏ hơn vật.',(f,d)=>f>0&&d>2*f],['Tạo ảnh ảo lớn hơn vật.',(f,d)=>f>0&&d<f],['Đổi sang thấu kính phân kì.',f=>f<0]]});
