/* 1 000 người xét nghiệm: a% mắc bệnh, x% người khoẻ bị báo nhầm, phát hiện đúng 90% người bệnh. Mỗi ô là một người */
{
const so=v=>simSo(v,1);
moPhong({a:10,x:5,dap:[[1,5],[1,0.5],[40,5]],oa:v=>v+'%',ox:v=>simSo(v)+'%',
  ve(p,q){const benh=10*p,dt=9*p,nham=(1000-benh)*q/100,tot=dt+nham,xs=dt/tot,W=8,cot=40;let s='';const D=['','','',''];
    for(let i=0;i<1000;i++){const l=i<dt?0:i<benh?1:i<benh+Math.round(nham)?2:3,x=15+i%cot*W,y=34+Math.floor(i/cot)*W;D[l]+=`M${x} ${y}h6.6v6.6h-6.6z`}
    const mau=['var(--pen)','var(--accent)','var(--ok)','var(--line)'];s=D.map((d,i)=>d?`<path d="${d}" fill="${mau[i]}"/>`:'').join('');
    const nhan=[[0,'Bệnh, dương tính',so(dt)],[1,'Bệnh, âm tính',so(benh-dt)],[2,'Khoẻ, dương tính (nhầm)',so(nham)],[3,'Khoẻ, âm tính',so(1000-benh-nham)]];
    return{svg:`<text x="15" y="22">1 000 người đi xét nghiệm</text>${s}${nhan.map(([i,t,v],j)=>`<rect x="15" y="${252+j*25}" width="14" height="14" rx="2" fill="${mau[i]}"/><text x="38" y="${264+j*25}" style="font-size:14.5px;fill:var(--ink)">${t}</text><text x="334" y="${264+j*25}" text-anchor="end" style="font-size:14.5px;font-weight:700;fill:var(--ink)">${v}</text>`).join('')}<rect x="15" y="372" width="320" height="22" rx="4" fill="var(--ok)"/><rect x="15" y="372" width="${(320*xs).toFixed(1)}" height="22" rx="4" fill="var(--pen)"/><text x="15" y="414">Trong số dương tính: phần đỏ là bệnh thật</text>`,
      chu:`P(dương tính) = ${so(tot)} : 1 000 = ${simSo(tot/1000,4)}.<br>P(bệnh | dương tính) = ${so(dt)} : ${so(tot)} ≈ <b>${simSo(xs*100,1)}%</b>.<br>${xs<.5?'Phần lớn người dương tính là <b>báo nhầm</b>.':xs<.9?'Dương tính thì nhiều khả năng mắc bệnh, nhưng vẫn cần kiểm tra lại.':'Dương tính thì gần như chắc chắn mắc bệnh.'}`}},
  tt:[['Bệnh hiếm: đặt tỉ lệ mắc 1%, báo nhầm 5%.',(p,q)=>p===1&&q===5],['Giữ tỉ lệ mắc 1%, giảm báo nhầm để P(bệnh | dương tính) trên 50%.',(p,q)=>p===1&&9*p/(9*p+(100-p)*q/10)>.5],['Giữ báo nhầm 5%, tăng tỉ lệ mắc để P(bệnh | dương tính) trên 90%.',(p,q)=>q===5&&9*p/(9*p+(100-p)*q/10)>.9]]});
}
