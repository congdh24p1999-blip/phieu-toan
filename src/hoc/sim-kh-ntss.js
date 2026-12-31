/* Hai điện trở nối tiếp, song song: R1 = 12 Ω cố định, nguồn 12 V */
moPhong({a:0,x:12,dap:[[0,24],[1,12],[1,4]],oa:v=>v?'song song':'nối tiếp',ox:v=>v+' Ω',
  ve(ss,R2){const R1=12,U=12,Rt=ss?R1*R2/(R1+R2):R1+R2,I=U/Rt,I1=ss?U/R1:I,I2=ss?U/R2:I,U1=I1*R1,U2=I2*R2,s2=(v,d=2)=>(xx(v,d)==='='?'':'≈ ')+simSo(v,d),
      hop=(x,y,t,m)=>`<rect x="${x-46}" y="${y-15}" width="92" height="30" style="fill:var(--surface);stroke:var(--${m});stroke-width:2.5"/>`+lC(x,y+6,t,m),n='R₁ = 12 Ω',n2=`R₂ = ${R2} Ω`,
      ng=lC(175,37,'nguồn 12 V','muted')+`<rect x="122" y="18" width="106" height="28" style="fill:none;stroke:var(--muted);stroke-width:2"/>`;
    let m;
    if(!ss)m=`<path class="t" d="M122 32H24V150H326V32H228"/>`+hop(102,150,n,'accent')+hop(248,150,n2,'ok')+lM(42,150,14,0,'pen')+lM(160,150,28,0,'pen')+lM(298,150,20,0,'pen')+lC(102,190,'U₁ = '+simSo(U1,1)+' V','accent')+lC(248,190,'U₂ = '+simSo(U2,1)+' V','ok');
    else m=`<path class="t" d="M122 32H24V150H70M280 150H326V32H228M70 110V190M280 110V190M70 110H280M70 190H280"/>`+`<circle cx="70" cy="150" r="4" fill="var(--ink)"/><circle cx="280" cy="150" r="4" fill="var(--ink)"/>`+hop(175,110,n,'accent')+hop(175,190,n2,'ok')+lM(78,110,24,0,'pen')+lM(78,190,24,0,'pen')+lM(30,150,30,0,'pen');
    const W=230,mx=ss?4.2:1,cot=(y,v,t,mau)=>`<text x="14" y="${y+13}">${t}</text><rect x="42" y="${y}" width="${Math.max(2,v/mx*W).toFixed(1)}" height="18" rx="3" fill="var(--${mau})"/>`+lC(50+v/mx*W,y+14,simSo(v,2)+' A',mau,'start');
    return{svg:ng+m+cot(226,I1,'I₁','accent')+cot(252,I2,'I₂','ok')+cot(278,I,'I','pen')
        +lD(332,ss?`Rtđ = 12·${R2} : (12 + ${R2}) = ${s2(Rt)} Ω`.replace('= ≈','≈'):`Rtđ = 12 + ${R2} = ${Rt} Ω`,'ink',16)+lD(360,`I = 12 : Rtđ = ${s2(I)} A`.replace('= ≈','≈'),'pen',16)+lD(388,ss?`U₁ = U₂ = 12 V`:`U₁ + U₂ = 12 V`,'accent',16)+lD(414,ss?'I = I₁ + I₂':'I = I₁ = I₂','ok',16),
      chu:ss?`Hai nhánh cùng nhận 12 V. Nhánh có điện trở nhỏ hơn có dòng điện lớn hơn. Điện trở tương đương <b>nhỏ hơn</b> cả hai điện trở.`:`Dòng điện như nhau ở mọi chỗ. Điện trở lớn hơn nhận hiệu điện thế lớn hơn. Tăng R₂ thì dòng điện trong mạch <b>giảm</b>.`}},
  tt:[['Mắc nối tiếp, chọn R₂ để hiệu điện thế hai đầu R₂ gấp đôi hai đầu R₁.',(s,r)=>!s&&r===24],['Mắc song song sao cho hai nhánh có dòng điện bằng nhau.',(s,r)=>s===1&&r===12],['Tìm cách mắc để điện trở tương đương đúng 3 Ω.',(s,r)=>s===1&&r===4]]});
