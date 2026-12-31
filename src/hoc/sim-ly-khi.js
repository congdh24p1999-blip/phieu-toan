/* 12 phân tử, vận tốc cố định; gấp toạ độ để phản xạ ở thành bình */
moPhong({a:6,x:0,dap:[[6,10],[3,10],[2,10]],oa:v=>v+' lít',ox:v=>simSo(v)+' s',
  ve(V,t){const L=V*48,H=170,gap=(u,l)=>{u=((u%(2*l))+2*l)%(2*l);return u>l?2*l-u:u};let s='',n=0;
    for(let i=0;i<12;i++){const vx=42+(i*29)%50,vy=(i%2?1:-1)*(30+(i*17)%45),u=(i*53)%89/89*(L-14)+vx*t,l=L-14,x=gap(u,l),y=gap((i*71)%97/97*(H-14)+vy*t,H-14);n+=Math.floor((u+l)/(2*l));s+=`<circle cx="${(29+x).toFixed(1)}" cy="${(57+y).toFixed(1)}" r="6" fill="var(--${i?'accent':'pen'})"/>`}
    return{svg:lT(22,50,22,50+H,'t')+lT(22,50,336,50,'t')+lT(22,50+H,336,50+H,'t')+`<rect x="${22+L}" y="50" width="9" height="${H}" fill="var(--muted)"/>`+(V<6?lT(31+L,50+H/2,336,50+H/2,'t'):'')+s+lC(22+L/2,40,V+' lít','ink')
        +lD(270,`Số va chạm vào pit-tông: ${n}`,'pen',18)+lD(300,t?`Trung bình mỗi giây: ${simSo(n/t)} lần`:'Bấm Chạy để khí chuyển động')
        +lD(340,'Tốc độ phân tử như nhau ở mọi thể tích','muted',13.5).replace('font-weight:700','')+lD(362,'vì nhiệt độ không đổi.','muted',13.5).replace('font-weight:700',''),
      chu:t<10?'Theo dõi một phân tử màu đỏ: mỗi lần chạm pit-tông là một lần đẩy pit-tông.':`Sau 10 giây có <b>${n} va chạm</b>. Thể tích nhỏ hơn thì phân tử đi quãng ngắn hơn giữa hai lần chạm, số va chạm nhiều hơn, áp suất lớn hơn.`}},
  tt:[['Cho khí chạy đủ 10 giây ở thể tích 6 lít, ghi lại số va chạm.',(V,t)=>V===6&&t===10],['Nén còn 3 lít, chạy đủ 10 giây. Số va chạm gấp khoảng mấy lần?',(V,t)=>V===3&&t===10],['Nén còn 2 lít, chạy đủ 10 giây rồi so với hai lần trước.',(V,t)=>V===2&&t===10]]});
