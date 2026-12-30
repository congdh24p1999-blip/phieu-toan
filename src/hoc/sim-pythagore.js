/* Định lí Pythagore: ba hình vuông dựng trên ba cạnh của tam giác vuông */
{
moPhong({a:3,x:4,dap:[[3,4],[6,8],[5,5]],oa:v=>v+' cm',ox:v=>v+' cm',
  ve(a,b){const U=13.8,x=175-(2*a+b)*U/2+a*U,y=205-(a+2*b)*U/2+(a+b)*U,A=[x,y],B=[x,y-a*U],C=[x+b*U,y],n=[a*U,-b*U],c=Math.hypot(a,b),f=q=>q.map(z=>z.toFixed(1)).join(' '),Z=(P,k,c='')=>`<path class="${k}" ${c} d="M${P.map(f).join('L')}Z"/>`,g=(P,t)=>`<text class="n" x="${(P.reduce((s,q)=>s+q[0],0)/4).toFixed(1)}" y="${(P.reduce((s,q)=>s+q[1],0)/4+5).toFixed(1)}" text-anchor="middle">${t}</text>`,
    va=[A,B,[x-a*U,y-a*U],[x-a*U,y]],vb=[A,C,[x+b*U,y+b*U],[x,y+b*U]],vc=[B,C,[C[0]+n[0],C[1]+n[1]],[B[0]+n[0],B[1]+n[1]]],m='style="fill:var(--accent-soft)"';
    return{svg:Z(va,'d')+Z(vb,'d')+Z(vc,'c',m)+Z([A,B,C],'t','style="fill:var(--surface)"')+`<path class="p" d="M${x+9} ${y}v-9h-9" style="fill:none"/>`+g(va,a*a)+g(vb,b*b)+g(vc,a*a+b*b),
      chu:`${a}² + ${b}² = ${a*a} + ${b*b} = <b>${a*a+b*b}</b><br>Cạnh huyền: √${a*a+b*b} ${Number.isInteger(c)?'=':'≈'} <b>${simSo(c,2)} cm</b>`}},
  tt:[['Kéo để cạnh huyền bằng đúng 5 cm.',(a,b)=>a*a+b*b===25],['Tìm hai cạnh góc vuông khác để cạnh huyền cũng là số nguyên.',(a,b)=>a*a+b*b===100],['Kéo để hai hình vuông nhỏ bằng nhau. Hình vuông lớn gấp mấy lần mỗi hình nhỏ?',(a,b)=>a===b]]});
}
