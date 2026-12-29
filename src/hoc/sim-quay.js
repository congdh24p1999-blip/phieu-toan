/* Phép quay thuận chiều giữ nguyên đa giác đều */
{
const X=175,Y=205,R=130,TEN={3:'tam giác đều',4:'hình vuông',5:'ngũ giác đều',6:'lục giác đều'},P=(n,i,q=0)=>{const [c,s]=simD(90-360/n*i-q);return[X+R*c,Y+R*s]};
moPhong({a:5,x:30,dap:[[4,90],[6,60],[5,144]],oa:v=>v+' cạnh',ox:v=>v+'°',
  ve(n,q){const b=360/n,k=q/b,tr=Number.isInteger(k),D=q=>[...Array(n).keys()].map(i=>P(n,i,q)),nhan=[...Array(n).keys()].map(i=>{const [x,y]=P(n,i),[c,s]=simD(90-b*i);return`<text class="n" x="${x+c*24}" y="${y+s*24+6}" text-anchor="middle">${'ABCDEF'[i]}</text>`}).join(''),M=P(n,0,q);
    return{svg:`<circle cx="${X}" cy="${Y}" r="${R}" class="l"/><path d="M${D(0).join('L')}Z" class="t" style="stroke-dasharray:6 5"/><path d="M${D(q).join('L')}Z" class="${tr?'d':'c'}" style="fill:var(--accent-soft);fill-opacity:.5"/><path d="M${P(n,0)}L${X} ${Y}L${M}" class="p" style="stroke-width:1.8"/>${nhan}${simCham(X,Y,'O','var(--muted)',14,20)}<circle cx="${M[0]}" cy="${M[1]}" r="7" fill="var(--pen)"/>`,
      chu:`Quay ${TEN[n]} thuận chiều <b>${q}°</b> quanh tâm O. Chấm đỏ là vị trí mới của A.<br>${tr?`${q}° = ${k} · ${b}°: hình trùng với chính nó, A đến vị trí của ${'ABCDEF'[k%n]}.`:`${q}° không phải bội của ${b}°: hình lệch khỏi vị trí cũ.`}`}},
  tt:[['Chọn hình vuông (4 cạnh), quay để hình trùng với chính nó. Không tính 0° và 360°.',(n,q)=>n===4&&q%90===0&&q%360!==0],['Với lục giác đều, tìm góc quay nhỏ nhất (khác 0°) giữ nguyên hình.',(n,q)=>n===6&&q===60],['Với ngũ giác đều, quay để A đến vị trí của C.',(n,q)=>n===5&&q===144]]});
}
