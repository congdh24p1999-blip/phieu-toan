/* Giảm giá: tìm giá trị phần trăm của một số */
moPhong({a:200,x:20,dap:[[200,10],[400,25],[300,50]],oa:v=>v+' nghìn đồng',ox:v=>v+'%',
  ve(g,p){const t=g*p/100,W=300,x0=25,w=W*p/100;let s=tT(175,70,`Giá ban đầu: ${tN(g)} nghìn đồng (100%)`)+tO(x0,90,W,60,'accent',.25)+tO(x0,220,W-w,60,'accent')+(p?tO(x0+W-w,220,w,60,'pen'):'');for(let i=1;i<10;i++)s+=tL(x0+i*W/10,90,x0+i*W/10,150,'l');
    return{svg:s+tT(x0+(W-w)/2,257,tN(g-t))+(p>=10?tT(x0+W-w/2,257,tN(t)):'')+tT(x0+(W-w)/2,205,`còn ${100-p}%`,'')+(p>=10?tT(x0+W-w/2,308,`giảm ${p}%`,''):''),
      chu:`Số tiền được giảm: ${tN(g)} × ${p} : 100 = ${tN(t)} (nghìn đồng).<br>Phải trả: ${tN(g)} − ${tN(t)} = <b>${tN(g-t)} nghìn đồng</b>.`}},
  tt:[['Tìm 10% của 200 nghìn đồng.',(g,p)=>g===200&&p===10],['Món hàng giá 400 nghìn đồng giảm 25%. Phải trả bao nhiêu?',(g,p)=>g===400&&p===25],['Tạo trường hợp phải trả đúng một nửa giá ban đầu.',(g,p)=>p===50]]});
