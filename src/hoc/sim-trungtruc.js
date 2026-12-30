/* Điểm M di chuyển, d là đường trung trực của AB = 8 cm: so MA với MB */
{
moPhong({a:4,x:2,dap:[[6,0],[3,0],[2,-3]],oa:v=>v+' cm',ox:v=>v===0?'nằm trên d':`${Math.abs(v)} cm về phía ${v<0?'A':'B'}`,
  ve(h,x){const u=36,O=[175,330],A=[O[0]-4*u,O[1]],B=[O[0]+4*u,O[1]],M=[O[0]+x*u,O[1]-h*u],ma=Math.hypot(x+4,h),mb=Math.hypot(4-x,h),f=z=>z.map(v=>v.toFixed(1)).join(' '),s=v=>(Math.abs(v-Math.round(v*100)/100)<1e-9?'= ':'≈ ')+simSo(v,2);
    return{svg:`<path class="t" d="M${f(A)}L${f(B)}"/><path class="p" stroke-dasharray="7 5" d="M175 12V390"/><path class="t" d="M175 ${O[1]-12}h12v12"/><path class="c" d="M${f(M)}L${f(A)}"/><path class="d" d="M${f(M)}L${f(B)}"/>`+simCham(...A,'A','var(--ink)',0,24)+simCham(...B,'B','var(--ink)',0,24)+simCham(...O,'I','var(--ink)',-12,22)+simCham(...M,'M','var(--pen)',x<0?-15:15,h?-8:-14)+'<text class="n" x="162" y="26">d</text>',
      chu:`MA ${s(ma)} cm, MB ${s(mb)} cm.<br>${x?`M nằm lệch về phía ${x<0?'A':'B'} nên <b>${x<0?'MA &lt; MB':'MA &gt; MB'}</b>.`:'M nằm trên đường trung trực d nên <b>MA = MB</b>.'}`}},
  tt:[['Đặt M cách đều A và B nhưng không trùng với trung điểm I.',(h,x)=>x===0&&h>0],['Đặt M trên d sao cho MA = 5 cm.',(h,x)=>x===0&&h===3],['Đặt M gần A hơn. M nằm về phía nào của d?',(h,x)=>x<0]]});
}
