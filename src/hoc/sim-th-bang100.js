/* Bảng các số từ 1 đến 100 (lớp 1) */
moPhong({a:3,x:4,dap:[[5,5],[10,10],[7,7]],oa:v=>v,ox:v=>v,
  ve(h,c){const n=(h-1)*10+c,z=33;let s='';for(let i=0;i<100;i++){const r=Math.floor(i/10),k=i%10,m=i+1===n?'pen':r===h-1?'accent':k===c-1?'ok':'';s+=tO(10+k*z,10+r*z,z,z,m,m==='pen'?.75:.22)+tT(10+k*z+z/2,10+r*z+22,i+1,i+1===n?'n':'','style="font-size:15px"')}
    return{svg:s+tT(175,385,n,'n','style="font-size:34px"'),chu:`Ô đang chọn: <b>${n}</b>.<br>${c<10?`Sang phải một ô là thêm 1: ${n+1}. `:''}${h<10?`Xuống dưới một ô là thêm 10: ${n+10}.`:''}<br>Các số cùng cột đều có chữ số bên phải giống nhau.`}},
  tt:[['Tìm số 45.',(h,c)=>h===5&&c===5],['Tìm số lớn nhất trong bảng.',(h,c)=>h===10&&c===10],['Tìm số gồm 6 chục và 7 đơn vị.',(h,c)=>h===7&&c===7]]});
