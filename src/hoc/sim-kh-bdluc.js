/* Biểu diễn lực bằng mũi tên: độ lớn, hướng, tỉ xích 1 cm ứng với 10 N */
moPhong({a:30,x:0,dap:[[40,90],[25,180],[10,270]],oa:v=>v+' N',ox:v=>['→','↗','↑','↖','←','↙','↓','↘'][v/45],
  ve(F,g){const c=32,X=175,Y=152,L=F/10*c,P=g%180===0?'nằm ngang':g%180===90?'thẳng đứng':'xiên',C={0:'từ trái sang phải',45:'lên trên, sang phải',90:'từ dưới lên trên',135:'lên trên, sang trái',180:'từ phải sang trái',225:'xuống dưới, sang trái',270:'từ trên xuống dưới',315:'xuống dưới, sang phải'}[g],[co,si]=simD(g);let o='';
    for(let i=-5;i<=5;i++)o+=lT(X+i*c,Y-4.5*c,X+i*c,Y+4.5*c,'l');for(let i=-4;i<=4;i++)o+=lT(X-5*c,Y+i*c,X+5*c,Y+i*c,'l');
    let v='';for(let i=1;i<F/10;i++)v+=lT(X+i*c*co-6*si,Y+i*c*si+6*co,X+i*c*co+6*si,Y+i*c*si-6*co,'t');
    return{svg:o+`<rect x="${X-17}" y="${Y-17}" width="34" height="34" rx="4" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>`+lM(X,Y,L,g,'pen')+v+`<circle cx="${X}" cy="${Y}" r="4" fill="var(--ink)"/>`+lT(20,316,52,316,'t')+lT(20,311,20,321,'t')+lT(52,311,52,321,'t')+lC(60,321,'1 cm ứng với 10 N','muted','start')
      +lD(346,`Độ lớn: ${simSo(F/10)} · 10 = ${F} N`,'pen',16)+lD(370,`Phương ${P}`,'ink',15)+lD(394,`Chiều ${C}`,'accent',15),
      chu:P==='xiên'?'Phương xiên thì nói thêm lực hợp với phương nằm ngang góc <b>45°</b>.':`Mũi tên dài <b>${simSo(F/10)} cm</b>. Gốc mũi tên là điểm đặt của lực.`}},
  tt:[['Vẽ lực nâng vật thẳng đứng lên trên, độ lớn 40 N.',(F,g)=>F===40&&g===90],['Vẽ lực kéo sang trái, mũi tên dài 2,5 cm.',(F,g)=>F===25&&g===180],['Vẽ lực hút của Trái Đất lên vật có độ lớn 10 N.',(F,g)=>F===10&&g===270]]});
