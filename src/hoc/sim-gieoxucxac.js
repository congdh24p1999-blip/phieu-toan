/* Gieo một con xúc xắc nhiều lần, đếm từng mặt, tính xác suất thực nghiệm */
{
let U=[];const moi=()=>{U=[...Array(1000)].map(()=>1+Math.floor(Math.random()*6))};moi();
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,CH={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]};
moPhong({a:20,x:6,moi,dap:[[20,6],[900,6],[600,2]],oa:v=>v+' lần',ox:v=>v+' chấm',
  ve(n,x){const D=[0,0,0,0,0,0];for(let i=0;i<n;i++)D[U[i]-1]++;const M=Math.max(...D),k=D[x-1];let s='';
    D.forEach((d,i)=>{const X=20+i*53,h=d/M*250,c=i===x-1;s+=`<rect x="${X}" y="${(330-h).toFixed(1)}" width="42" height="${h.toFixed(1)}" fill="${c?'var(--pen)':'var(--accent-soft)'}" stroke="var(--${c?'pen':'accent'})" stroke-width="1.6"/><text class="n" x="${X+21}" y="${(322-h).toFixed(1)}" text-anchor="middle">${d}</text><rect class="t" x="${X+5}" y="345" width="32" height="32" rx="6" style="fill:var(--surface)"/>`+CH[i+1].map(p=>`<circle cx="${X+21+p[0]*9}" cy="${361+p[1]*9}" r="3.2" fill="var(--ink)"/>`).join('')});
    return{svg:`<text class="n" x="175" y="34" text-anchor="middle">Số lần ra từng mặt khi gieo ${n} lần</text>${s}<path class="t" d="M12 330H340"/>`,
      chu:`Mặt ${x} chấm xuất hiện ${k} lần trong ${n} lần gieo.<br>Xác suất thực nghiệm: ${fr(k,n)} ${Math.abs(k/n*1000-Math.round(k/n*1000))<1e-9?'=':'≈'} <b>${simSo(k/n,3)}</b>`}},
  tt:[['Chỉ gieo 20 lần. Bấm “Gieo lại từ đầu” vài lần, xác suất thực nghiệm có giữ nguyên không?',n=>n===20],['Gieo ít nhất 800 lần. Các cột có cao gần bằng nhau không?',n=>n>=800],['Giữ từ 500 lần gieo trở lên, đổi sang mặt khác và so sánh hai xác suất thực nghiệm.',(n,x)=>n>=500&&x!==6]]});
}
