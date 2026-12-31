/* Gấp một số lên một số lần, giảm một số đi một số lần: sơ đồ đoạn thẳng */
{const G=BIEN==='gap';
moPhong({a:4,x:3,dap:G?[[5,4],[8,3],[7,6]]:[[5,4],[6,3],[9,5]],oa:v=>v,ox:v=>v+' lần',
  ve(a,n){const L=290,u=L/n,x0=30,D=(y,k,c)=>{let s=tL(x0,y,x0+k*u,y,c,'style="stroke-width:4"');for(let i=0;i<=k;i++)s+=tL(x0+i*u,y-8,x0+i*u,y+8,c);return s},t=a*n;let s;
    if(G)s=tT(x0+u/2,72,a)+D(90,1,'c')+tT(x0+L/2,192,`${a} × ${n} = ${t}`)+D(210,n,'p')+tT(60,125,'Số đã cho','')+tT(105,245,`Gấp lên ${n} lần`,'');
    else s=tT(x0+L/2,72,t)+D(90,n,'c')+tT(x0+Math.max(u/2,45),192,`${t} : ${n} = ${a}`)+D(210,1,'p')+tT(60,125,'Số đã cho','')+tT(100,245,`Giảm đi ${n} lần`,'');
    return{svg:s+tT(175,325,G?`Gấp ${a} lên ${n} lần được ${t}`:`Giảm ${t} đi ${n} lần được ${a}`,'n','style="font-size:19px"'),chu:G?`Gấp lên ${n} lần: lấy ${n} phần như thế.<br>${a} × ${n} = <b>${t}</b>.<br>Khác với thêm ${n} đơn vị: ${a} + ${n} = ${a+n}.`:`Giảm đi ${n} lần: chia thành ${n} phần, lấy 1 phần.<br>${t} : ${n} = <b>${a}</b>.<br>Khác với bớt ${n} đơn vị: ${t} − ${n} = ${t-n}.`}},
  tt:G?[['Gấp 5 lên 4 lần.',(a,n)=>a===5&&n===4],['Gấp 8 lên 3 lần.',(a,n)=>a===8&&n===3],['Tạo kết quả bằng 42.',(a,n)=>a*n===42]]:[['Giảm 20 đi 4 lần.',(a,n)=>a*n===20&&n===4],['Giảm 18 đi 3 lần.',(a,n)=>a*n===18&&n===3],['Tìm số giảm đi 5 lần thì được 9.',(a,n)=>a===9&&n===5]]});}
