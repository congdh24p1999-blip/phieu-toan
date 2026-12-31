/* Nhân phân số: phần chung khi tô cột và tô hàng của hình vuông cạnh 1 m */
moPhong({a:3,x:2,dap:[[2,3],[4,1],[5,2]],oa:v=>v+'/5',ox:v=>v+'/4',
  ve(a,b){const w=54,h=60,x0=12,y0=50;let s='';for(let i=0;i<5;i++)for(let j=0;j<4;j++)s+=tO(x0+i*w,y0+j*h,w,h,i<a&&j<b?'pen':i<a||j<b?'accent':'',i<a&&j<b?.65:.2);
    return{svg:s+tT(x0+a*w/2,40,`${a}/5 m`)+tT(316,y0+b*h/2+5,`${b}/4 m`)+tT(x0+135,325,`Phần đỏ: ${a*b} trong 20 ô`),chu:`Hình vuông cạnh 1 m chia thành 5 × 4 = 20 ô.<br>${tF(a,5)} × ${tF(b,4)} = ${tF(`${a} × ${b}`,'5 × 4')} = <b>${tF(a*b,20)}</b> (m²).`}},
  tt:[[`Tính ${tF(2,5)} × ${tF(3,4)}.`,(a,b)=>a===2&&b===3],[`Tính ${tF(4,5)} × ${tF(1,4)}.`,(a,b)=>a===4&&b===1],[`Tạo phần đỏ bằng một nửa hình vuông, có một cạnh dài đúng 1 m.`,(a,b)=>a===5&&b===2]]});
