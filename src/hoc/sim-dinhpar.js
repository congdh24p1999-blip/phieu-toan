/* Parabol y = ax² + bx + 1: đổi a, b, xem đỉnh, trục đối xứng, giá trị lớn nhất hoặc nhỏ nhất */
{
const U=30,X=v=>175+v*U,Y=v=>220-v*U,am=v=>v<0?`− ${simSo(-v)}`:`+ ${simSo(v)}`,hs=(v,s)=>v===1?s:v===-1?'−'+s:simSo(v)+s;
let nen='';for(let i=-5;i<=5;i++)nen+=`<path class="${i?'l':'t'}" d="M${X(i)} 10V420"/>`+(i&&i%2===0?`<text x="${X(i)}" y="${Y(0)+16}" text-anchor="middle">${simSo(i)}</text>`:'');for(let j=-6;j<=6;j++)nen+=`<path class="${j?'l':'t'}" d="M10 ${Y(j)}H340"/>`+(j&&j%2===0?`<text x="${X(0)-6}" y="${Y(j)+4}" text-anchor="end">${simSo(j)}</text>`:'');
moPhong({a:1,x:2,dap:[[1,0],[-1,2],[.5,2]],oa:v=>simSo(v),ox:v=>simSo(v),
  ve(a,b){let d='',ve=false;for(let u=-5.5;u<=5.501;u+=.05){const v=a*u*u+b*u+1;if(v>6.8||v<-6.6){ve=false;continue}d+=(ve?'L':'M')+X(u).toFixed(1)+' '+Y(v).toFixed(1);ve=true}
    const h=a?-b/2/a:0,k=a?1-b*b/4/a:0,t=a&&Math.abs(h)<=5.2&&Math.abs(k)<=6.4;
    const ct=`<i>y</i> = ${a?hs(a,'<i>x</i><sup>2</sup>')+(b?` ${b<0?'−':'+'} ${Math.abs(b)===1?'':simSo(Math.abs(b))}<i>x</i>`:'')+' + 1':b?hs(b,'<i>x</i>')+' + 1':'1'}`;
    return{svg:`${nen}${t?`<path class="d" stroke-dasharray="6 5" d="M${X(h).toFixed(1)} 14V416"/>`:''}<path class="c" d="${d}"/>${simCham(X(0),Y(1),'','var(--muted)')}${t?simCham(X(h),Y(k),'I','var(--pen)',14,a>0?20:-10):''}`,
      chu:!a?`${ct}. <i>a</i> = 0 nên đây không còn là hàm số bậc hai.`:`${ct}<br>Đỉnh I(<b>${simSo(h,2)}</b>; <b>${simSo(k,2)}</b>)${t?'':' (ngoài khung hình)'}, trục đối xứng <i>x</i> = ${simSo(h,2)}.<br>${a>0?'<i>a</i> > 0: bề lõm quay lên, giá trị nhỏ nhất':'<i>a</i> < 0: bề lõm quay xuống, giá trị lớn nhất'} là ${simSo(k,2)}.<br>${b===0?'<i>b</i> = 0: đỉnh nằm trên trục tung.':a*b<0?'<i>a</i>, <i>b</i> trái dấu: đỉnh ở bên phải trục tung.':'<i>a</i>, <i>b</i> cùng dấu: đỉnh ở bên trái trục tung.'}`.replace('> 0:','&gt; 0:').replace('< 0:','&lt; 0:')}},
  tt:[['Đưa đỉnh về nằm trên trục tung.',(a,b)=>a!==0&&b===0],['Làm parabol quay bề lõm xuống, đỉnh ở bên phải trục tung.',(a,b)=>a<0&&b>0],['Làm hàm số có giá trị nhỏ nhất bằng −1.',(a,b)=>a>0&&Math.abs(1-b*b/4/a+1)<1e-9]]});
}
