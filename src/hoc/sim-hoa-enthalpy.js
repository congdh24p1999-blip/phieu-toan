moPhong({a:700,x:900,dap:[[600,900],[900,700],[500,500]],oa:v=>v+' kJ',ox:v=>v+' kJ',
  ve(p,t){const d=p-t,k=.135,Y=v=>248-v*k,y0=Y(0+400),yt=Y(p+400),ys=Y(d+400),m=d<0?'ok':d>0?'pen':'ink';
    const muc=(x,y,w,c)=>`<path d="M${x} ${y.toFixed(1)}H${x+w}" style="stroke:var(--${c});stroke-width:4"/>`,mt=(x,a,b,c)=>{const l=b>a?1:-1;return Math.abs(b-a)<6?'':`<path d="M${x} ${a.toFixed(1)}V${(b-l*8).toFixed(1)}" style="stroke:var(--${c});stroke-width:3"/><path d="M${x} ${b.toFixed(1)}l-6 ${-l*10}h12z" fill="var(--${c})"/>`};
    return{svg:lT(16,320,16,22,'t')+`<path d="M16 14l-4 9h8z" fill="var(--muted)"/><text x="26" y="20">H</text>`+muc(30,y0,80,'ink')+muc(115,yt,110,'muted')+muc(238,ys,90,m)+lT(110,y0,328,y0,'l',lK)
        +mt(100,y0,yt,'accent')+mt(238,yt,ys,'pen')+lC(170,yt-9,'các nguyên tử','muted')+lC(68,y0+20,'chất đầu','ink')+lC(290,ys+20,'sản phẩm',m)+lC(94,(y0+yt)/2+5,'+'+p,'accent','end')+lC(246,(yt+ys)/2+5,'−'+t,'pen','start')
        +lD(368,`ΔH = ${p} − ${t} = ${d>0?'+':''}${String(d).replace('-','−')} kJ`,'ink',17)+lD(398,d<0?`Toả nhiệt ${-d} kJ`:d>0?`Thu nhiệt ${d} kJ`:'Không toả, không thu nhiệt',m,17),
      chu:d<0?'Tạo liên kết mới giải phóng <b>nhiều hơn</b> phần đã dùng để phá vỡ liên kết cũ, phần dư toả ra ngoài.':d>0?'Năng lượng giải phóng <b>không đủ bù</b> phần phá vỡ, phản ứng phải lấy nhiệt từ môi trường.':'Hai phần vừa bằng nhau.'}},
  tt:[['Tạo phản ứng toả 300 kJ.',(p,t)=>p-t===-300],['Tạo phản ứng thu 200 kJ.',(p,t)=>p-t===200],['Làm cho biến thiên enthalpy bằng 0.',(p,t)=>p===t]]});
