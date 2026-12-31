/* Đếm bọt khí của rong đuôi chó: ánh sáng và nhiệt độ; số liệu minh hoạ */
moPhong({a:30,x:20,dap:[[10,30],[60,30],[10,50]],oa:v=>v+' cm',ox:v=>v+' °C',
  ve(d,t){const G=u=>{const D=[[5,.1],[10,.25],[15,.45],[20,.7],[25,.93],[30,1],[35,.9],[40,.45],[45,.1],[50,0]];for(let i=1;i<D.length;i++)if(u<=D[i][0]){const [a,b]=D[i-1],[c,e]=D[i];return b+(e-b)*(u-a)/(c-a)}return 0},I=(10/d)**2,S=I/(I+.12)*1.12,B=u=>Math.round(40*S*G(u)),n=B(t);
    const xc=262,xl=212-d*2.6;let s=`<path d="M${xl+12} 88L${xc-46} 62V210L${xl+12} 112Z" fill="#f5c542" fill-opacity="${(.12+.5*S).toFixed(2)}"/><circle cx="${xl}" cy="100" r="15" fill="#f5b400"/><rect x="${xl-6}" y="114" width="12" height="16" fill="var(--muted)"/>`;
    s+=`<rect x="${xc-46}" y="66" width="92" height="150" style="fill:var(--accent-soft)"/><path class="t" style="stroke-width:3" d="M${xc-46} 48V216H${xc+46}V48"/>`;
    s+=`<path d="M${xc} 210V110" style="stroke:#2f8f4e;stroke-width:4"/>`;for(let y=122;y<208;y+=13)s+=`<path d="M${xc-22} ${y-7}Q${xc} ${y+8} ${xc+22} ${y-7}" style="stroke:#3da55f;stroke-width:3;fill:none"/>`;
    const k=Math.round(n/3);for(let i=0;i<k;i++)s+=`<circle cx="${xc-16+(i*13)%34}" cy="${72+(i*23)%40}" r="3.4" fill="none" stroke="var(--accent)" stroke-width="1.6"/>`;
    s+=lT(xl,232,xc-46,232,'t')+lC((xl+xc-46)/2,252,d+' cm','ink');
    const X=u=>40+(u-5)*6.3,Y=v=>372-v*1.9;s+=lTr(40,372,292,86,'nhiệt độ (°C)','bọt khí mỗi phút').replace('y="403"','y="405"')+lDt(u=>40*S*G(u),5,50,X,Y,'c','',90)+simCham(X(t),Y(40*S*G(t)),'','var(--pen)');
    for(let u=10;u<=50;u+=10)s+=`<text x="${X(u)}" y="388" text-anchor="middle">${u}</text>`;
    s+=`<text class="n" x="14" y="28" style="fill:var(--accent)">${n} bọt khí mỗi phút</text>`;
    return{svg:s+`<text x="14" y="424">Số liệu minh hoạ.</text>`,chu:t>=45?'Nóng quá, quang hợp <b>gần như ngừng</b> dù đèn vẫn sáng.':t<=10?'Lạnh quá, quang hợp rất yếu.':d>=45?'Đèn ở xa, <b>ánh sáng yếu</b> nên ít bọt khí oxygen dù nước đủ ấm.':'Bọt khí là <b>oxygen</b> do rong quang hợp thải ra. Càng nhiều bọt, quang hợp càng mạnh.'}},
  tt:[['Tìm điều kiện cho nhiều bọt khí nhất.',(d,t)=>d===10&&t===30],['Giữ 30 °C, dời đèn ra xa nhất để thấy ánh sáng yếu ảnh hưởng thế nào.',(d,t)=>d===60&&t===30],['Đặt đèn gần nhất mà rong vẫn ngừng quang hợp.',(d,t)=>d===10&&t===50]]});
