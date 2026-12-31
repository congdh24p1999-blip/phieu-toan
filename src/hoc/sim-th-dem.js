/* Đếm quả, xếp lại thì số lượng không đổi (lớp 1). BIEN: đếm đến mấy */
{const M=+BIEN,P=[i=>[60+(i%5)*57,90+Math.floor(i/5)*80],i=>[175+105*Math.sin(i*Math.PI/5),145-105*Math.cos(i*Math.PI/5)],i=>[62+(i*3%5)*56,60+(i*7%10)*19]],D=M===5?[[4,1],[0,1],[5,2]]:[[7,1],[0,1],[10,1]],C=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
moPhong({a:3,x:1,dap:D,oa:v=>v+' quả',ox:v=>['thành hàng','vòng tròn','lộn xộn'][v-1],
  ve(n,k){let s='';for(let i=0;i<n;i++){const [x,y]=P[k-1](i);s+=tC(x,y,20,'pen',.8)+`<path d="M${x} ${y-18}q2 -10 9 -11" stroke="var(--ink)" stroke-width="2.4" fill="none"/>`+tT(x,y+6,i+1,'n','style="font-size:17px;fill:#fff;stroke:none"')}
    return{svg:s+tT(175,345,n,'n','style="font-size:64px"'),chu:n?`Đếm lần lượt, mỗi quả đếm một lần: có <b>${n}</b> quả (${C[n]}).<br>Đổi cách xếp thì vẫn có ${n} quả.`:'Không có quả nào: viết số <b>0</b>, đọc là “không”.'}},
  tt:[[`Cho đủ ${D[0][0]} quả.`,n=>n===D[0][0]],['Cho không còn quả nào.',n=>n===0],[M===5?'Cho đủ 5 quả, xếp vòng tròn.':'Cho đủ 10 quả, xếp thành hàng.',(n,k)=>n===M&&k===(M===5?2:1)]]});}
