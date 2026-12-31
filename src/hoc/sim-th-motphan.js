/* Một phần mấy: chia đều các chấm tròn vào n phần, tô một phần */
moPhong({a:4,x:3,dap:[[3,4],[5,2],[8,3]],oa:v=>v+' phần bằng nhau',ox:v=>v+' viên',
  ve(n,k){const w=Math.min(76,316/Math.min(n,5)),r=n>5?2:1;let s='';for(let i=0;i<n;i++){const c=i%5,h=Math.floor(i/5),tr=Math.min(5,h?n-5:n),x=175-tr*w/2+c*w,y=(r>1?40:95)+h*140;s+=tO(x+2,y,w-4,124,i?'':'accent',.35,'rx="10"');for(let j=0;j<k;j++)s+=tC(x+w/2,y+18+j*22,8,i?'muted':'accent',i?.45:1)}
    return{svg:s+tT(175,345,`${n*k} : ${n} = ${k}`,'n','style="font-size:22px"'),chu:`Có ${n*k} viên bi chia thành ${n} phần bằng nhau, mỗi phần ${k} viên.<br>Tô màu ${tF(1,n)} số bi, đọc là “một phần ${['','','hai','ba','bốn','năm','sáu','bảy','tám','chín'][n]}”.<br>${tF(1,n)} của ${n*k} viên là ${n*k} : ${n} = <b>${k}</b> (viên).`}},
  tt:[[`Tìm ${tF(1,3)} của 12 viên.`,(n,k)=>n===3&&k===4],[`Tìm ${tF(1,5)} của 10 viên.`,(n,k)=>n===5&&k===2],[`Tìm ${tF(1,8)} của 24 viên.`,(n,k)=>n===8&&k===3]]});
