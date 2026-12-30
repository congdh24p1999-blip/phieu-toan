/* Hình đồng dạng phối cảnh: phóng to, thu nhỏ một ngôi nhà từ tâm O */
{
const N=[[80,262],[80,218],[106,192],[132,218],[132,262]];
moPhong({a:2,x:5,dap:[[2.5,5],[.5,5],[2,0]],oa:v=>simSo(v,2),ox:v=>v,
  ve(k,p){const O=[16,190+p*10],Q=N.map(q=>[O[0]+k*(q[0]-O[0]),O[1]+k*(q[1]-O[1])]),f=q=>q.map(z=>z.toFixed(1)).join(' '),d=P=>'M'+P.map(f).join('L')+'Z';
    return{svg:Q.map((q,i)=>`<path class="l" style="stroke:var(--muted);stroke-dasharray:4 4" d="M${f(O)}L${f(k>1?q:N[i])}"/>`).join('')+`<path class="t" d="${d(N)}"/><path class="c" style="fill:var(--accent-soft);fill-opacity:.6" d="${d(Q)}"/><circle cx="${O[0]}" cy="${O[1]}" r="5" style="fill:var(--pen)"/><text class="n" x="${O[0]-3}" y="${O[1]-11}" text-anchor="middle">O</text><circle cx="${N[2][0]}" cy="${N[2][1]}" r="4" style="fill:var(--ink)"/><circle cx="${Q[2][0].toFixed(1)}" cy="${Q[2][1].toFixed(1)}" r="4" style="fill:var(--accent)"/><text class="n" x="${N[2][0]-4}" y="${N[2][1]-9}" text-anchor="middle">A</text>${k===1?'':`<text class="n" x="${(Q[2][0]+2).toFixed(1)}" y="${(Q[2][1]-9).toFixed(1)}" text-anchor="middle">A′</text>`}`,
      chu:`OA′ : OA = <b>${simSo(k,2)}</b>, hình mới là hình <b>${k>1?'phóng to':k<1?'thu nhỏ':'bằng hình cũ'}</b>.<br>Bề rộng ngôi nhà: 2 cm thành ${simSo(2*k,2)} cm (gấp ${simSo(k,2)} lần).<br>Diện tích gấp ${simSo(k,2)}² = <b>${simSo(k*k,4)}</b> lần.`}},
  tt:[['Phóng to để bề rộng ngôi nhà bằng 5 cm.',k=>k===2.5],['Thu nhỏ để diện tích chỉ còn một phần tư.',k=>k===.5],['Giữ tỉ số 2, dời tâm O lên vị trí 0. Kích thước hình mới có đổi không?',(k,p)=>k===2&&p===0]]});
}
