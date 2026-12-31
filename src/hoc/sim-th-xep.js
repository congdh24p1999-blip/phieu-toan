/* Xếp khối lập phương nhỏ: hop (rộng 3), lp (khối lập phương lớn) */
{const LP=BIEN==='lp';
moPhong({a:LP?3:4,x:LP?1:2,dap:LP?[[3,3],[4,2],[5,5]]:[[4,1],[5,4],[2,3]],oa:v=>v+' cm',ox:v=>v+' lớp',chan:(a,x)=>LP?[a,Math.min(a,x)]:[a,x],
  ve(d,c){const r=LP?d:3,z=34,ux=.5*z*.8,uy=.36*z*.8,x0=175-(d*z+r*ux)/2,y0=350,P=(x,y,h)=>[x0+x*z+y*ux,y0-h*z*.95-y*uy].map(v=>v.toFixed(1)).join(' '),q=(l,m,k)=>`<path d="M${l.map(p=>P(...p)).join('L')}Z" fill="var(--${m})" fill-opacity="${k}" stroke="var(--ink)" stroke-width="1"/>`;let s='';
    for(let h=0;h<c;h++)for(let x=0;x<d;x++)s+=q([[x,0,h],[x+1,0,h],[x+1,0,h+1],[x,0,h+1]],h%2?'accent':'ok',.35);
    for(let h=0;h<c;h++)for(let y=0;y<r;y++)s+=q([[d,y,h],[d,y+1,h],[d,y+1,h+1],[d,y,h+1]],h%2?'accent':'ok',.6);
    for(let x=0;x<d;x++)for(let y=0;y<r;y++)s+=q([[x,y,c],[x+1,y,c],[x+1,y+1,c],[x,y+1,c]],'accent',.15);
    if(LP&&c<d)s+=`<path class="t" stroke-dasharray="5 5" d="M${P(0,0,d)}L${P(d,0,d)}L${P(d,r,d)}L${P(0,r,d)}ZM${P(0,0,c)}L${P(0,0,d)}M${P(d,0,c)}L${P(d,0,d)}M${P(d,r,c)}L${P(d,r,d)}"/>`;
    return{svg:s+tT(x0+d*z/2,y0+22,d+' cm')+tT(175,410,`${d} × ${r} = ${d*r} khối mỗi lớp`,''),
      chu:`Mỗi lớp: ${d} × ${r} = ${d*r} (khối). Có ${c} lớp.<br>${LP&&c<d?`Đã xếp ${d*r*c} khối, còn ${d*r*(d-c)} khối nữa mới đầy.`:`Tất cả: ${d} × ${r} × ${c} = <b>${d*r*c}</b> (khối), thể tích ${d*r*c} cm³.`}`}},
  tt:LP?[['Xếp đầy khối lập phương cạnh 3 cm. Có bao nhiêu khối nhỏ?',(a,c)=>a===3&&c===3],['Khối cạnh 4 cm mới xếp 2 lớp. Còn thiếu bao nhiêu khối?',(a,c)=>a===4&&c===2],['Tạo khối lập phương có thể tích 125 cm³.',(a,c)=>a===5&&c===5]]
    :[['Hộp dài 4 cm, rộng 3 cm: xếp lớp thứ nhất cần bao nhiêu khối?',(a,c)=>a===4&&c===1],['Tạo hộp có thể tích 60 cm³.',(a,c)=>a*c===20],['Tạo hộp cao 3 lớp, có 18 khối.',(a,c)=>a===2&&c===3]]});}
