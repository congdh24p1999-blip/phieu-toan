/* Làm tròn trên tia số. BIEN: giá trị của hàng làm tròn tới (1; 10; 100; 1000; 100000) */
{const H=+BIEN,D=H/10,ten={1:'số tự nhiên gần nhất',10:'hàng chục',100:'hàng trăm',1000:'hàng nghìn',10000:'hàng chục nghìn',100000:'hàng trăm nghìn'}[H],so=(n,d)=>n*H+d*D;
moPhong({a:3,x:7,dap:[[4,3],[5,5],[7,9]],oa:v=>tN(v*H),ox:v=>v,
  ve(n,d){const v=so(n,d),X=k=>45+k*26,len=d>=5,kq=(n+(len?1:0))*H;let s=tL(20,220,335,220,'t');
    for(let k=0;k<=10;k++)s+=tL(X(k),k%10?213:206,X(k),k%10?227:234,'t')+(k===5?tL(X(5),150,X(5),240,'p','style="stroke-width:1.6" stroke-dasharray="5 4"')+tT(X(5),142,tN(so(n,5)),''):'');
    s+=tT(X(0),258,tN(n*H),len?'':'n')+tT(X(10),258,tN((n+1)*H),len?'n':'')+tC(X(d),220,8,'accent',1)+tT(X(d),195,tN(v),'n','style="font-size:19px;fill:var(--accent)"');
    if(d)s+=`<path class="p" style="stroke-width:2.4" d="M${X(d)} 285H${X(len?10:0)}"/>`+`<path d="M${X(len?10:0)} 285l${len?-10:10} -6v12z" fill="var(--pen)"/>`+tT(175,312,len?`cách ${tN((n+1)*H)} là ${tN((10-d)*D)}`:`cách ${tN(n*H)} là ${tN(d*D)}`,'');
    return{svg:s,chu:`${d===0?`${tN(v)} đã ${H===1?'là số tự nhiên':'tròn'}.`:d===5?`${tN(v)} ở chính giữa, quy ước làm tròn lên.`:`${tN(v)} gần ${tN(kq)} hơn.`}<br>Làm tròn ${tN(v)} đến ${ten}: <b>${tN(kq)}</b>.`}},
  tt:[[`Kéo tới số ${tN(so(4,3))}. Làm tròn được số nào?`,(n,d)=>n===4&&d===3],[`Kéo tới số ${tN(so(5,5))}. Làm tròn lên hay xuống?`,(n,d)=>n===5&&d===5],[`Tìm số lớn nhất có một chữ số thay đổi được ở vạch nhỏ mà làm tròn thành ${tN(8*H)}, nhưng vẫn bé hơn ${tN(8*H)}.`,(n,d)=>n===7&&d===9]]});}
