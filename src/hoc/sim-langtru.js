/* Trải ba mặt bên của lăng trụ đứng có đáy 3, 5, 4 (cm) thành hình chữ nhật: chu vi đáy nhân chiều cao */
{
moPhong({a:8,x:30,dap:[[8,100],[5,100],[6,0]],oa:v=>v+' cm',ox:v=>v===0?'gấp kín':v===100?'trải phẳng':v+'%',
  ve(h,t){const u=24,k=t/100,r=Math.PI/180,g1=Math.acos(.6)/r,g2=Math.acos(.8)/r,g=(q,l)=>{const w=(q+(180-q)*k)*r;return[l*Math.cos(w),l*Math.sin(w)]},[x1,z1]=g(g1,3),[x2,z2]=g(g2,4),x0=103,y0=352,X=(x,z)=>x0+(x+z*.45)*u,Y=(y,z)=>y0-(y+z*.4)*u,
      D=[[x1,z1],[0,0],[5,0],[5-x2,z2]],mat=(P,Q,c,o)=>`<path d="M${[[P,0],[Q,0],[Q,h],[P,h]].map(([q,y])=>X(q[0],q[1]).toFixed(1)+' '+Y(y,q[1]).toFixed(1)).join('L')}Z" style="fill:var(--${c}-soft,var(--accent-soft));fill-opacity:${o};stroke:var(--${c});stroke-width:2"/>`,
      so=(P,Q,s)=>`<text class="n" x="${((X(P[0],P[1])+X(Q[0],Q[1]))/2).toFixed(1)}" y="${((Y(0,P[1])+Y(0,Q[1]))/2+(t<60&&s!=='5'?-6:20)).toFixed(1)}" text-anchor="middle">${s}</text>`;
    const day=t?'':[0,h].map(y=>`<path d="M${D.slice(0,3).map(q=>X(q[0],q[1]).toFixed(1)+' '+Y(y,q[1]).toFixed(1)).join('L')}Z" style="fill:var(--ok);fill-opacity:.18;stroke:var(--ok);stroke-width:2"/>`).join('');
    return{svg:mat(D[2],D[3],'pen',.35)+mat(D[0],D[1],'ok',.35)+day+mat(D[1],D[2],'accent',t?.75:.35)+so(D[0],D[1],'3')+so(D[1],D[2],'5')+so(D[2],D[3],'4')+`<text class="n" x="${(X(0,0)+(t<40?-22:16)).toFixed(1)}" y="${(Y(h/2,0)+5).toFixed(1)}">${h}</text>`,
      chu:`Chu vi đáy: 3 + 5 + 4 = 12 (cm).<br>${t===100?`Ba mặt bên ghép thành hình chữ nhật 12 cm × ${h} cm.<br>`:''}Diện tích xung quanh: 12 · ${h} = <b>${12*h} cm²</b>.<br>Đáy là tam giác vuông có hai cạnh góc vuông 3 cm, 4 cm: diện tích 6 cm².<br>Thể tích: 6 · ${h} = <b>${6*h} cm³</b>.`}},
  tt:[['Trải phẳng hoàn toàn các mặt bên. Hình thu được là hình gì?',(h,t)=>t===100],['Trải phẳng rồi chọn chiều cao để diện tích xung quanh bằng 60 cm².',(h,t)=>t===100&&h===5],['Gấp kín lại và chọn chiều cao để thể tích bằng 36 cm³.',(h,t)=>t===0&&h===6]]});
}
