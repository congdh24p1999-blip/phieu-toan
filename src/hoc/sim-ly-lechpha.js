/* Hai dao động cùng chu kì T = 2 s, lệch pha */
moPhong({a:45,x:0,dap:[[180,0],[90,0],[0,0]],oa:v=>simSo(v)+'°',ox:v=>simSo(v)+' s',
  ve(p,t){const w=Math.PI,f=p*Math.PI/180,X=36,Y=226,k=74,B=72,x1=Math.cos(w*t),x2=Math.cos(w*t+f),C=175,d=p/360*2,t2=2-d;
    let l='';for(let i=1;i<=4;i++)l+=lT(X+i*k,Y-B-8,X+i*k,Y+B+8)+`<text x="${X+i*k+3}" y="${Y+15}">${i}</text>`;
    const vat=(y,x,m,n)=>lT(C-110,y,C+110,y,'t')+lT(C,y-8,C,y+8,'t')+`<circle cx="${(C+96*x).toFixed(1)}" cy="${y}" r="10" fill="var(--${m})"/>`+lC(26,y+5,n,m);
    return{svg:vat(36,x1,'accent','1')+vat(82,x2,'pen','2')+lT(C,20,C,98,'l',lK)
        +l+lT(X,Y,X+4*k+12,Y,'t')+lT(X,Y+B+10,X,Y-B-14,'t')+`<text x="${X+6}" y="${Y-B-12}">li độ</text><text x="348" y="${Y-8}" text-anchor="end">t (s)</text>`
        +lDt(v=>Math.cos(w*v),0,4,v=>X+v*k,v=>Y-v*B)+lDt(v=>Math.cos(w*v+f),0,4,v=>X+v*k,v=>Y-v*B,'p')+`<circle cx="${X+t*k}" cy="${(Y-x1*B).toFixed(1)}" r="6" fill="var(--accent)"/><circle cx="${X+t*k}" cy="${(Y-x2*B).toFixed(1)}" r="6" fill="var(--pen)"/>`
        +(p?lT(X+2*k,Y-B,X+2*k,Y+B+30,'t',lK)+lT(X+t2*k,Y-B,X+t2*k,Y+B+30,'t',lK)+lT(X+2*k,Y+B+26,X+t2*k,Y+B+26,'d'):'')
        +lD(354,p?`Vật 2 đạt cực đại ${p>0?'trước':'sau'} vật 1: ${xx(Math.abs(d),2)==='='?'':'≈ '}${simSo(Math.abs(d),2)} s`:'Hai vật đạt cực đại cùng lúc','ok',14)+lD(382,`Độ lệch pha: ${simSo(Math.abs(p))}° = ${simSo(Math.abs(p/360),3)} · 360°`,'ink',14)+lD(408,p===0?'Hai dao động cùng pha':Math.abs(p)===180?'Hai dao động ngược pha':`Vật 2 ${p>0?'sớm':'trễ'} pha hơn vật 1`,'pen',16),
      chu:p===0?'<b>Cùng pha</b>: hai vật luôn ở cùng li độ, đi cùng chiều.':Math.abs(p)===180?'<b>Ngược pha</b>: vật này ở biên dương thì vật kia ở biên âm.':Math.abs(p)===90?'Lệch 90° (vuông pha): vật này ở biên thì vật kia qua vị trí cân bằng.':'Sớm pha nghĩa là đạt cực đại trước. Trên đồ thị, đường của vật sớm pha nằm lệch về <b>bên trái</b>.'}},
  tt:[['Làm cho hai dao động ngược pha.',p=>Math.abs(p)===180],['Làm cho vật 2 đạt cực đại trước vật 1 đúng một phần tư chu kì.',p=>p===90],['Làm cho hai dao động cùng pha.',p=>p===0]]});
