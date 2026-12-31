/* Biểu đồ hình quạt tròn ba phần, tổng 100% */
moPhong({a:40,x:25,dap:[[50,25],[25,25],[30,20]],oa:v=>v+'%',ox:v=>v+'%',
  ve(a,b){const P=[[a,'accent','Bóng đá'],[b,'pen','Bơi'],[100-a-b,'ok','Cầu lông']];let g=-90,s='';P.forEach(([p,m,t])=>{const h=g+p*3.6,R=r=>[175+130*Math.cos(r*Math.PI/180),165+130*Math.sin(r*Math.PI/180)].map(v=>v.toFixed(1)).join(' '),q=(g+h)/2*Math.PI/180;
      s+=p===100?'':`<path d="M175 165L${R(g)}A130 130 0 ${p>50?1:0} 1 ${R(h)}Z" fill="var(--${m})" fill-opacity=".45" stroke="var(--surface)" stroke-width="2.5"/>`+tT(175+82*Math.cos(q),165+82*Math.sin(q)+6,p+'%');g=h});
    s+=P.map(([p,m,t],i)=>tO(30+i*106,326,16,16,m)+`<text x="${52+i*106}" y="340" style="font-size:14px">${t}</text>`).join('')+tT(175,382,P.map(p=>p[0]).join(' + ')+' = 100 (%)','');
    return{svg:s,chu:`Bóng đá: 200 × ${a} : 100 = <b>${2*a}</b> (học sinh).<br>Bơi: 200 × ${b} : 100 = <b>${2*b}</b> (học sinh).<br>Cầu lông: ${100-a-b}%, là ${2*(100-a-b)} học sinh.`}},
  tt:[['Tạo biểu đồ có bóng đá chiếm nửa hình tròn, bơi chiếm một phần tư.',(a,b)=>a===50&&b===25],['Tạo biểu đồ có cầu lông chiếm đúng 50%.',(a,b)=>a+b===50],['Có 60 học sinh chọn bóng đá và 40 học sinh chọn bơi. Mỗi phần chiếm bao nhiêu phần trăm?',(a,b)=>a===30&&b===20]]});
