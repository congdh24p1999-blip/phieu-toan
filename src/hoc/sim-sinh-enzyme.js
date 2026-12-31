/* hoạt tính là số minh hoạ cho amylase nước bọt: thích hợp nhất gần 37 °C, pH 7 */
{const T=t=>t<=37?Math.exp(-((37-t)**2)/420):Math.max(0,1-((t-37)/23)**2),P=p=>Math.exp(-((p-7)**2)/2.6);
moPhong({a:20,x:7,dap:[[37,7],[0,7],[60,7],[37,2]],oa:v=>v+' °C',ox:v=>simSo(v),
  ve(t,p){const v=T(t)*P(p)*100,X=u=>40+u*1.8,Y=u=>150-u*108,X2=u=>192+u*10.4;let s=lTr(40,150,130,112,'','')+lTr(192,150,130,112,'','')+lDt(T,0,70,X,Y)+lDt(P,1,12,X2,Y,'d');
    s+=[0,37,60].map(u=>`<text x="${X(u)}" y="166" text-anchor="middle">${u}</text>`).join('')+[2,7,12].map(u=>`<text x="${X2(u)}" y="166" text-anchor="middle">${u}</text>`).join('')+`<text x="105" y="184" text-anchor="middle">nhiệt độ (°C)</text><text x="257" y="184" text-anchor="middle">pH</text>`;
    s+=lT(X(t),150,X(t),Y(T(t)),'t',lK)+`<circle cx="${X(t)}" cy="${Y(T(t)).toFixed(1)}" r="7" fill="var(--pen)"/>`+lT(X2(p),150,X2(p),Y(P(p)),'t',lK)+`<circle cx="${X2(p)}" cy="${Y(P(p)).toFixed(1)}" r="7" fill="var(--pen)"/>`;
    s+=`<text x="14" y="222">Tinh bột bị phân giải trong 1 phút</text><rect x="14" y="230" width="320" height="22" rx="6" style="fill:var(--line)"/><rect x="14" y="230" width="${Math.max(2,v*3.2).toFixed(1)}" height="22" rx="6" style="fill:var(--accent)"/>`;
    const bt=t>=60||p<=3||p>=11;
    return{svg:s+lD(288,`Hoạt tính ≈ ${Math.round(v)}%`,'accent',19)+lD(320,bt?'Enzyme bị biến tính':t<=5?'Enzyme bất hoạt vì lạnh':v>90?'Điều kiện thích hợp nhất':'Enzyme hoạt động yếu hơn',bt?'pen':v>90?'ok':'ink',17)+`<text x="14" y="352">Số liệu minh hoạ cho amylase trong nước bọt.</text>`,
      chu:bt?'Nhiệt độ hoặc pH quá mức làm <b>đổi cấu hình không gian</b> của enzyme; đưa về điều kiện cũ thường không phục hồi.':t<=5?'Ở nhiệt độ thấp phân tử chuyển động chậm, enzyme <b>không hỏng</b>; làm ấm lên lại hoạt động.':'Enzyme cần đồng thời nhiệt độ và pH phù hợp.'}},
  tt:[['Tìm điều kiện cho hoạt tính cao nhất.',(t,p)=>t>35&&t<40&&p===7],['Làm enzyme bất hoạt mà không hỏng.',(t,p)=>t<=5&&p>3&&p<11],['Làm enzyme biến tính bằng nhiệt.',t=>t>=60],['Giữ 37 °C, đưa pH về như trong dạ dày.',(t,p)=>t===37&&p<=2]]});}
