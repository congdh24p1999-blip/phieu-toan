/* Bảng nhân, bảng chia bằng mảng chấm tròn. BIEN: bảng mấy (giá trị ban đầu) */
{const B=+BIEN;
moPhong({a:B,x:3,dap:[[B,7],[B,10],[B===2?5:2,B===2?2:B]],oa:v=>v+' chấm',ox:v=>v+' hàng',
  ve(m,n){const z=30,x0=175-m*z/2;let s='';for(let i=0;i<n;i++){for(let j=0;j<m;j++)s+=tC(x0+z/2+j*z,28+i*z,10.5,i===n-1?'pen':'accent',.7);s+=tT(x0-14,33+i*z,i+1,'')}
    return{svg:s+tT(175,350,`${m} × ${n} = ${m*n}`,'n','style="font-size:24px"'),chu:`${m} được lấy ${n} lần: <b>${m} × ${n} = ${m*n}</b>.${n>1?`<br>Thêm một hàng (màu đỏ) là thêm ${m}: ${m*(n-1)} + ${m} = ${m*n}.`:''}<br>Chia lại: ${m*n} : ${m} = ${n}${m!==n?`; ${m*n} : ${n} = ${m}`:''}.`}},
  tt:[[`Tính ${B} × 7.`,(m,n)=>m===B&&n===7],[`Tính ${B*10} : ${B}.`,(m,n)=>m===B&&n===10],B===2?['Đổi chỗ hai thừa số của 2 × 5.',(m,n)=>m===5&&n===2]:[`Đổi chỗ hai thừa số của ${B} × 2.`,(m,n)=>m===2&&n===B]]});}
