/* Khả năng xảy ra: lấy một viên bi trong hộp có bi đỏ, bi xanh */
moPhong({a:3,x:2,dap:[[4,0],[0,4],[1,5]],oa:v=>v+' viên',ox:v=>v+' viên',chan:(a,b)=>a+b?[a,b]:[0,1],
  ve(a,b){const k=n=>n===0?'không thể':n===a+b?'chắc chắn':'có thể';let s=`<path d="M60 70V280H290V70" fill="var(--surface)" stroke="var(--ink)" stroke-width="4"/>`;for(let i=0;i<a+b;i++)s+=tC(92+(i%5)*42,258-Math.floor(i/5)*42,18,i<a?'pen':'ok',.85);
    return{svg:s+tT(175,40,'Nhắm mắt lấy 1 viên bi','')+tT(175,320,`Lấy được bi đỏ: ${k(a)}`,'n','style="font-size:19px"')+tT(175,346,`Lấy được bi xanh: ${k(b)}`,'n','style="font-size:19px"'),
      chu:`Hộp có ${a} bi đỏ, ${b} bi xanh.<br>Lấy được bi đỏ: <b>${k(a)} xảy ra</b>. Lấy được bi xanh: <b>${k(b)} xảy ra</b>.<br>Lấy được bi vàng: không thể xảy ra vì hộp không có bi vàng.`}},
  tt:[['Làm cho “lấy được bi đỏ” chắc chắn xảy ra.',(a,b)=>b===0&&a>0],['Làm cho “lấy được bi đỏ” không thể xảy ra.',(a,b)=>a===0],['Hộp có 6 viên, lấy được bi đỏ hoặc bi xanh đều có thể xảy ra.',(a,b)=>a+b===6&&a>0&&b>0]]});
