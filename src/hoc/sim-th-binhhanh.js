/* Hình bình hành có một cạnh 5 cm; bốn cạnh bằng nhau thì thành hình thoi */
moPhong({a:8,x:60,dap:[[5,60],[8,90],[9,60]],oa:v=>v+' cm',ox:v=>v+'°',
  ve(a,g){const z=26,r=g*Math.PI/180,h=5*z*Math.sin(r),d=5*z*Math.cos(r),x0=175-(a*z+d)/2,y0=270,P=[[x0,y0],[x0+d,y0-h],[x0+d+a*z,y0-h],[x0+a*z,y0]],F=p=>p.map(v=>v.toFixed(1)).join(' '),ten=a===5?(g===90?'Hình vuông':'Hình thoi'):g===90?'Hình chữ nhật':'Hình bình hành';
    let s=`<path d="M${P.map(F).join('L')}Z" fill="var(--accent)" fill-opacity=".16" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round"/>`;
    if(a===5)s+=tL(...P[0],...P[2],'t','stroke-dasharray="5 4"')+tL(...P[1],...P[3],'t','stroke-dasharray="5 4"');
    s+=[['A',P[1],-8,-10],['B',P[2],8,-10],['C',P[3],10,22],['D',P[0],-8,22]].map(([t,p,x,y])=>tT(p[0]+x,p[1]+y,t)).join('')+tT((P[1][0]+P[2][0])/2,y0-h-12,a+' cm')+tT((P[0][0]+P[3][0])/2,y0+24,a+' cm')+tT((P[0][0]+P[1][0])/2-26,y0-h/2+5,'5 cm')+tT((P[2][0]+P[3][0])/2+28,y0-h/2+5,'5 cm');
    return{svg:s+tT(175,360,ten),chu:`AB song song với DC, AD song song với BC. AB = DC = ${a} cm, AD = BC = 5 cm.<br>${a===5?'Bốn cạnh bằng nhau. Hai đường chéo vuông góc với nhau.<br>':''}Tổng độ dài các cạnh: (${a} + 5) × 2 = <b>${2*(a+5)} cm</b>.`}},
  tt:[['Tạo hình thoi.',(a,g)=>a===5&&g<90],['Tạo hình chữ nhật.',(a,g)=>a!==5&&g===90],['Tạo hình bình hành có tổng độ dài các cạnh là 28 cm.',a=>a===9]]});
