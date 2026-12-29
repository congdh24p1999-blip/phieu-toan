/* Miền nghiệm của bất phương trình x + 2y ≤ 4: dời điểm M, thay toạ độ vào vế trái */
{
const U=30,X=v=>165+v*U,Y=v=>235-v*U;
let nen='';for(let i=-5;i<=6;i++)nen+=`<path class="${i?'l':'t'}" d="M${X(i)} 20V415"/>`+(i&&i%2===0?`<text x="${X(i)}" y="${Y(0)+16}" text-anchor="middle">${simSo(i)}</text>`:'');for(let j=-6;j<=7;j++)nen+=`<path class="${j?'l':'t'}" d="M10 ${Y(j)}H345"/>`+(j&&j%2===0?`<text x="${X(0)-6}" y="${Y(j)+4}" text-anchor="end">${simSo(j)}</text>`:'');
moPhong({a:4,x:3,dap:[[0,0],[2,1],[-3,3]],oa:v=>simSo(v),ox:v=>simSo(v),
  ve(a,x){const v=a+2*x,o=v<=4;
    return{svg:`<path d="M10 415V${Y((4+155/U)/2)}L345 ${Y((4-6)/2)}V415Z" style="fill:var(--accent-soft)"/>${nen}<path class="c" d="M10 ${Y((4+155/U)/2)}L345 ${Y((4-6)/2)}"/><text class="n" x="308" y="${Y(-1)-14}" style="fill:var(--accent)">d</text>${simCham(X(0),Y(0),'O','var(--muted)',-13,20)}${simCham(X(a),Y(x),'M',o?'var(--ok)':'var(--pen)',14,-10)}`,
      chu:`Đường thẳng d: <i>x</i> + 2<i>y</i> = 4. Phần tô màu là miền nghiệm của <i>x</i> + 2<i>y</i> ≤ 4.<br>Thay M(${simSo(a)}; ${simSo(x)}): ${simSo(a)} + 2 · ${x<0?`(${simSo(x)})`:x} = <b>${simSo(v)}</b> ${v<4?'&lt;':v>4?'&gt;':'='} 4.<br>${v>4?'M không thuộc miền nghiệm.':v===4?'M nằm trên d: là nghiệm của bất phương trình có dấu ≤, không là nghiệm nếu dấu là &lt;.':'M thuộc miền nghiệm, cùng phía với O so với d.'}`}},
  keo:null,
  tt:[['Đưa M về gốc toạ độ O. Vì sao chỉ cần thử một điểm này là biết miền nghiệm nằm phía nào?',(a,x)=>a===0&&x===0],['Đưa M tới một điểm nằm đúng trên d.',(a,x)=>a+2*x===4],['Tìm một nghiệm có tung độ lớn hơn 2.',(a,x)=>a+2*x<=4&&x>2]]});
}
