/* 4 × (b + c) = 4 × b + 4 × c: hai mảng ô vuông ghép lại */
moPhong({a:5,x:3,dap:[[7,3],[6,4],[8,2]],oa:v=>v+' cột',ox:v=>v+' cột',
  ve(b,c){const z=20,x0=175-(b+c)*z/2;let s='';for(let i=0;i<b+c;i++)for(let j=0;j<4;j++)s+=tO(x0+i*z,130+j*z,z,z,i<b?'accent':'pen',.45);
    return{svg:s+tT(x0+b*z/2,118,b)+tT(x0+(b+c/2)*z,118,c)+tT(x0-14,176,4)+tT(175,250,`4 × (${b} + ${c}) = 4 × ${b+c}`)+tT(175,285,`4 × ${b} + 4 × ${c} = ${4*b} + ${4*c}`),
      chu:`Đếm cả hình: 4 × (${b} + ${c}) = <b>${4*(b+c)}</b>.<br>Đếm từng phần: 4 × ${b} + 4 × ${c} = ${4*b} + ${4*c} = <b>${4*(b+c)}</b>.`}},
  tt:[['Tính nhanh 4 × 7 + 4 × 3.',(b,c)=>b===7&&c===3],['Tính nhanh 4 × 6 + 4 × 4.',(b,c)=>b===6&&c===4],['Tạo 4 × 8 + 4 × ? = 40.',(b,c)=>b===8&&c===2]]});
