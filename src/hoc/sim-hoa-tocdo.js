/* tốc độ ban đầu tỉ lệ với C và 2^((T − 20)/10); Mg là chất hết trước nên thể tích khí cuối cùng như nhau */
moPhong({a:20,x:1,dap:[[40,1],[20,3],[30,2]],oa:v=>v+' °C',ox:v=>simSo(v)+' M',
  ve(T,C){const f=C*2**((T-20)/10),X=44,B=270,W=280,H=190,g=k=>v=>1-Math.exp(-k*v/22),x=v=>X+v*W/100,y=v=>B-v*(H-14),t9=k=>Math.min(100,22*Math.log(10)/k);let s='';
    for(const v of [20,40,60,80,100])s+=lT(x(v),B,x(v),B-H+8)+`<text x="${x(v)}" y="${B+16}" text-anchor="middle">${v}</text>`;
    for(let i=0;i<Math.min(22,Math.round(f*2));i++)s+=`<circle cx="${(60+(i*.618%1)*220).toFixed(1)}" cy="${(312+(i*.73%1)*22).toFixed(1)}" r="4" class="t"/>`;
    s+=`<path class="t" d="M50 302V342H294V302"/>`;
    return{svg:lTr(X,B,W+8,H,'thời gian (s)','thể tích H₂')+lDt(g(1),0,100,x,y,'t',lK)+lDt(g(f),0,100,x,y)+s+lD(374,`Tốc độ lúc đầu gấp ${simSo(f,2)} lần thí nghiệm gốc`,'accent',15.5)+lD(402,`Thu được 90% lượng khí sau ${t9(f)>=100?'hơn 100':'khoảng '+Math.round(t9(f))} giây`,'ink',15),
      chu:gan(f,1)?'Hai đường trùng nhau: đây chính là thí nghiệm gốc hoặc có cùng tốc độ.':f>1?'Đường <b>dốc hơn</b> nên phản ứng nhanh hơn, nhưng cuối cùng vẫn cùng một lượng khí vì lượng Mg không đổi.':'Đường <b>thoải hơn</b>, phản ứng chậm hơn thí nghiệm gốc.'}},
  tt:[['Giữ nồng độ 1 M, chỉ tăng nhiệt độ để tốc độ gấp 4 lần.',(T,C)=>T===40&&C===1],['Giữ 20 °C, chỉ đổi nồng độ để tốc độ gấp 3 lần.',(T,C)=>T===20&&C===3],['Tăng cả hai để tốc độ gấp 4 lần.',(T,C)=>T===30&&C===2]]});
