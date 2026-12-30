/* Tam giác có góc B, C đổi được: góc A = 180° − B − C, góc ngoài tại C bằng A + B */
{
moPhong({a:70,x:50,dap:[[40,50],[60,60],[30,30]],oa:v=>v+'°',ox:v=>v+'°',chan:(b,c)=>[b,Math.min(c,150-b)],
  ve(b,c){const R=Math.PI/180,s=Math.sin((b+c)*R),h=Math.sin(b*R)*Math.sin(c*R)/s,p=Math.sin(c*R)*Math.cos(b*R)/s,l=Math.min(0,p),r=Math.max(1,p),u=Math.min(255/(r-l),255/h),B=[34-l*u,330],C=[B[0]+u,330],A=[B[0]+p*u,330-h*u],a=180-b-c,f=q=>q.map(z=>z.toFixed(1)).join(' '),w=Math.atan2(h,p)/R,
      nhan=(P,g1,g2,d,t)=>{const [x,y]=simD((g1+g2)/2);return`<text x="${(P[0]+x*d).toFixed(1)}" y="${(P[1]+y*d+5).toFixed(1)}" text-anchor="middle">${t}°</text>`};
    return{svg:`<path class="t" d="M${f(C)}H345"/><path class="t" d="M${f(A)}L${f(B)}L${f(C)}Z"/><path class="c" d="${simCung(...B,24,0,b)}"/><path class="d" d="${simCung(...C,24,180-c,180)}"/><path class="p" d="${simCung(...C,34,0,180-c)}"/><path class="p" d="${simCung(...A,20,180+b,360-c)}"/>`
      +nhan(B,0,b,45,b)+nhan(C,180-c,180,45,c)+nhan(A,180+b,360-c,42,a)+simCham(...A,'A','var(--ink)')+simCham(...B,'B','var(--ink)',-4,24)+simCham(...C,'C','var(--ink)',0,24)+`<text class="n" x="338" y="354" text-anchor="middle">x</text>`,
      chu:`Góc A = 180° − ${b}° − ${c}° = <b>${a}°</b>.<br>Tổng ba góc: ${a}° + ${b}° + ${c}° = 180°.<br>Góc ngoài tại C = 180° − ${c}° = <b>${180-c}°</b>, đúng bằng góc A + góc B = ${a}° + ${b}°.<br>Tam giác <b>${Math.max(a,b,c)===90?'vuông':Math.max(a,b,c)>90?'tù':'nhọn'}</b>.`}},
  tt:[['Tạo tam giác vuông tại A. Khi đó góc B cộng góc C bằng bao nhiêu?',(b,c)=>b+c===90],['Tạo tam giác có ba góc bằng nhau.',(b,c)=>b===60&&c===60],['Tạo tam giác tù tại A có góc ngoài tại C bằng 150°.',(b,c)=>c===30&&b+c<90]]});
}
