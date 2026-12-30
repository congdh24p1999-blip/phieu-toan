/* Điểm trên tia Ox và tia đối: khi nào cộng, khi nào trừ độ dài; trung điểm M của AB */
{
moPhong({a:3,x:9,dap:[[-4,6],[4,8],[-5,5]],oa:v=>v<0?`tia đối, OA = ${-v} cm`:`tia Ox, OA = ${v} cm`,ox:v=>`tia Ox, OB = ${v} cm`,
  ve(a,b){const X=v=>122+v*17,y=200,m=(a+b)/2,T=Math.abs(b-a),doan=(p,q,Y,l,t)=>p===q?'':`<path class="${l}" style="stroke-width:2.4" d="M${X(p)} ${Y}H${X(q)}M${X(p)} ${Y-6}v12M${X(q)} ${Y-6}v12"/><text class="n" x="${X((p+q)/2)}" y="${Y+22}" text-anchor="middle">${t}</text>`;
    let g=`<path class="t" d="M8 ${y}H340"/><path d="M345 ${y}l-10 -5v10z" fill="var(--muted)"/><text class="n" x="338" y="${y+24}" text-anchor="middle">x</text>`;for(let i=-6;i<=12;i++)g+=`<path class="l" d="M${X(i)} ${y-4}V${y+4}"/>`;
    const gn=a===0?`A trùng với O nên AB = OB = ${b} cm.`:a<0?`Hai tia OA, OB đối nhau nên O nằm giữa A và B:<br>AB = OA + OB = ${-a} + ${b} = <b>${T} cm</b>`:a===b?'A và B trùng nhau, không có đoạn thẳng AB.':a<b?`A, B cùng trên tia Ox, OA &lt; OB nên A nằm giữa O và B:<br>AB = OB − OA = ${b} − ${a} = <b>${T} cm</b>`:`A, B cùng trên tia Ox, OB &lt; OA nên B nằm giữa O và A:<br>AB = OA − OB = ${a} − ${b} = <b>${T} cm</b>`;
    return{svg:g+doan(a,b,265,'d',`AB = ${T} cm`)+(a?doan(Math.min(0,a),Math.max(0,a),325,'c',`OA = ${Math.abs(a)} cm`):'')+doan(0,b,385,'p',`OB = ${b} cm`)
      +simCham(X(0),y,'O','var(--ink)',0,24)+(a?simCham(X(a),y,'A','var(--accent)'):'')+(a===b?'':simCham(X(b),y,'B','var(--pen)'))+(a===b?'':`<circle cx="${X(m)}" cy="${y}" r="4.5" fill="var(--ok)"/><path class="d" style="stroke-width:1.6" stroke-dasharray="4 4" d="M${X(m)} ${y-6}V140"/><text class="n" x="${X(m)}" y="132" text-anchor="middle" style="fill:var(--ok)">M</text>`),
      chu:gn+(a===b?'':`<br>M là trung điểm của AB: MA = MB = ${simSo(T/2)} cm`)}},
  tt:[['Đặt A trên tia đối của tia Ox sao cho AB = 10 cm.',(a,b)=>a<0&&b-a===10],['Đặt A, B để A là trung điểm của đoạn thẳng OB.',(a,b)=>a>0&&b===2*a],['Đặt A, B để O là trung điểm của đoạn thẳng AB.',(a,b)=>a===-b]]});
}
