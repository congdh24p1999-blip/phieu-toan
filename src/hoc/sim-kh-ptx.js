moPhong({a:20,x:1.5,dap:[[30,1.5],[50,1.5],[26,2.4]],oa:v=>v+'°',ox:v=>simSo(v),
  ve(i,n){const S=n*Math.sin(i*Math.PI/180),th=Math.asin(1/n)*180/Math.PI,ptx=S>=1,r=ptx?90:Math.asin(S)*180/Math.PI,X=175,Y=170,R=130;
    let s=`<rect x="10" y="${Y}" width="330" height="150" style="fill:var(--accent-soft)"/>`+lT(10,Y,340,Y,'t')+lT(X,24,X,316,'l',lK);
    const a=X-R*Math.sin(i*Math.PI/180),b=Y+R*Math.cos(i*Math.PI/180);s+=lT(a,b,X,Y,'c')+lM(a,b,R*.55,90-i,'accent');
    const f=ptx?1:.18+.35*(i/th)**4;s+=`<g style="opacity:${f.toFixed(2)}">${lM(X,Y,R,i-90,'ok')}</g>`;if(!ptx)s+=`<g style="opacity:${(1.1-f).toFixed(2)}">${lM(X,Y,R,90-r,'pen')}</g>`;
    if(i)s+=lT(X,Y,X-R*Math.sin(th*Math.PI/180),Y+R*Math.cos(th*Math.PI/180),'l',lK);
    return{svg:s+`<text x="16" y="34">không khí, n₂ = 1</text><text x="16" y="312">n₁ = ${simSo(n)}</text>`+lD(350,`Góc tới i = ${i}°`,'accent',17)+lD(376,`Góc tới hạn: sin iₜₕ = 1 : ${simSo(n)}, iₜₕ ≈ ${simSo(th)}°`,'ink',15)+lD(402,ptx?'Phản xạ toàn phần':`Góc khúc xạ r ${xx(r,1)} ${simSo(r)}°`,ptx?'ok':'pen',16),
      chu:ptx?`Góc tới vượt góc tới hạn: <b>không còn tia khúc xạ</b>, tia phản xạ sáng như tia tới, góc phản xạ ${i}°.`:'Góc tới còn nhỏ hơn góc tới hạn: có cả tia khúc xạ và tia phản xạ yếu. Nét đứt chéo chỉ vị trí góc tới hạn.'}},
  tt:[['Với chiết suất 1,5, chọn góc tới còn có tia khúc xạ.',(i,n)=>gan(n,1.5)&&i>0&&n*Math.sin(i*Math.PI/180)<1],['Với chiết suất 1,5, làm tia khúc xạ biến mất.',(i,n)=>gan(n,1.5)&&n*Math.sin(i*Math.PI/180)>=1],['Tìm chiết suất để góc tới 26° đã phản xạ toàn phần.',(i,n)=>i===26&&n*Math.sin(i*Math.PI/180)>=1]]});
