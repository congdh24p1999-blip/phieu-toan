/* Trộn m kg nước nóng t1 với 1 kg nước 20 °C; diện tích hai hình chữ nhật bằng nhau */
moPhong({a:2,x:80,dap:[[1,80],[1,100],[3.5,40]],oa:v=>simSo(v)+' kg',ox:v=>v+' °C',
  ve(m,t1){const t=(m*t1+20)/(m+1),X=50,w=56,Y=v=>320-(v-10)*2.8,R=(x,W,y1,y2,c)=>`<rect x="${x.toFixed(1)}" y="${y1.toFixed(1)}" width="${W.toFixed(1)}" height="${(y2-y1).toFixed(1)}" style="fill:var(--${c});opacity:.75"/>`,Q=4.2*(t-20);let g='';
    for(let v=20;v<=100;v+=20)g+=lT(X,Y(v),X+5*w+6,Y(v))+`<text x="${X-6}" y="${Y(v)+4}" text-anchor="end">${v}</text>`;
    return{svg:g+R(X,w,Y(t),Y(20),'accent')+R(X+w,m*w,Y(t1),Y(t),'pen')+lT(X,Y(t),X+5*w+6,Y(t),'d',lK)+lTr(X,320,5*w+8,262,'khối lượng (kg)','Nhiệt độ (°C)')
        +lC(X+w/2,338,'1 kg','accent')+lC(X+w+m*w/2,338,simSo(m)+' kg','pen')
        +lD(376,`Nhiệt độ cuối ${xx(t)} ${simSo(t)} °C`,'ok',16)+lD(402,`Q toả = Q thu ${xx(Q)} ${simSo(Q)} kJ`,'ink',16),
      chu:m===1?'Hai lượng nước bằng nhau: nhiệt độ cuối nằm <b>chính giữa</b>.':`Nhiệt độ cuối gần phía lượng nước <b>nhiều hơn</b>. Hai hình có diện tích bằng nhau vì nhiệt toả ra bằng nhiệt thu vào.`}},
  tt:[['Làm cho nhiệt độ cuối bằng 50 °C.',(m,t)=>gan((m*t+20)/(m+1),50)],['Dùng nước 100 °C để được nước 60 °C.',(m,t)=>t===100&&m===1],['Chỉ dùng nước nóng 40 °C mà nhiệt độ cuối vẫn trên 35 °C.',(m,t)=>t===40&&m>3]]});
