/* Cộng hai số nguyên trên trục số từ −16 đến 16 */
{
const s=v=>simSo(v),n=v=>v<0?`(${s(v)})`:s(v);
moPhong({a:-3,x:5,dap:[[-4,-6],[5,-5],[3,-8]],oa:s,ox:s,
  ve(a,b){const X=v=>175+v*10,y=230,T=a+b,mt=(p,q,Y,l)=>p===q?'':`<path class="${l}" d="M${X(p)} ${Y}H${X(q)-(q>p?8:-8)}"/><path d="M${X(q)} ${Y}l${q>p?-11:11} -6v12z" fill="var(--${{c:'accent',p:'pen',d:'ok'}[l]})"/>`;
    let g=`<path class="t" d="M6 ${y}H344"/>`;for(let i=-16;i<=16;i++)g+=`<path class="t" style="stroke-width:1.2" d="M${X(i)} ${y-4}V${y+4}"/>`+(i%4?'':`<text x="${X(i)}" y="${y+22}" text-anchor="middle">${s(i)}</text>`);
    const k=a===0||b===0?'Cộng với 0 thì giữ nguyên.':a*b>0?(a<0?`Hai số cùng âm: −(${-a} + ${-b}) = ${s(T)}.`:'Hai số cùng dương: cộng như số tự nhiên.'):T===0?'Hai số đối nhau có tổng bằng 0.':`Hai số khác dấu: lấy ${Math.max(Math.abs(a),Math.abs(b))} − ${Math.min(Math.abs(a),Math.abs(b))} = ${Math.abs(T)}, dấu theo số có phần không dấu lớn hơn: ${T<0?'âm':'dương'}.`;
    return{svg:g+`<path class="l" stroke-dasharray="4 4" d="M${X(0)} 100V${y}M${X(a)} 100V160M${X(T)} 160V300"/>`+mt(0,a,120,'c')+mt(a,T,170,'p')+mt(0,T,300,'d')
      +`<text class="n" x="${X(a/2)}" y="106" text-anchor="middle">${a?s(a):''}</text><text class="n" x="${X(a+b/2)}" y="156" text-anchor="middle">${b?s(b):''}</text><text class="n" x="${Math.max(50,Math.min(300,X(T/2)))}" y="330" text-anchor="middle">tổng: ${s(T)}</text>`,
      chu:`${s(a)} + ${n(b)} = <b>${s(T)}</b><br>${k}`}},
  tt:[['Tìm hai số cùng âm có tổng bằng −10.',(a,b)=>a<0&&b<0&&a+b===-10],['Tìm hai số khác 0 có tổng bằng 0.',(a,b)=>a!==0&&a+b===0],['Số thứ nhất dương mà tổng vẫn âm.',(a,b)=>a>0&&a+b<0]]});
}
