/* Cộng, trừ phân số cùng mẫu số 8 trên băng giấy */
{const C=BIEN==='cong';
moPhong({a:C?3:7,x:C?2:3,dap:C?[[3,4],[5,3],[5,6]]:[[7,2],[6,6],[8,3]],oa:v=>v+'/8',ox:v=>v+'/8',chan:(a,b)=>[a,C?b:Math.min(a,b)],
  ve(a,b){const k=C?a+b:a-b;let s='';for(let i=0;i<(C&&k>8?16:8);i++){const x=25+(i%8)*37.5,y=90+Math.floor(i/8)*80;s+=tO(x,y,37.5,56,i<(C?a:k)?'accent':i<(C?k:a)?'pen':'',.5)+(!C&&i>=k&&i<a?tL(x+4,y+52,x+33,y+4,'p','style="stroke-width:2"'):'')}
    return{svg:tT(175,70,`${a}/8 ${C?'+':'−'} ${b}/8`)+s+tT(175,300,`= ${k}/8`,'n','style="font-size:26px"'),
      chu:`Mỗi băng giấy là 1, chia 8 phần bằng nhau.<br>${tF(a,8)} ${C?'+':'−'} ${tF(b,8)} = ${tF(C?`${a} + ${b}`:`${a} − ${b}`,8)} = <b>${tF(k,8)}</b>.<br>Mẫu số giữ nguyên${k===8?`, ${tF(8,8)} = 1`:k===0?`, ${tF(0,8)} = 0`:k===4?`, ${tF(4,8)} = ${tF(1,2)}`:''}.`}},
  tt:C?[[`Tính ${tF(3,8)} + ${tF(4,8)}.`,(a,b)=>a===3&&b===4],['Tạo hai phân số có tổng bằng 1.',(a,b)=>a+b===8],['Tạo tổng lớn hơn 1.',(a,b)=>a+b>8]]
    :[[`Tính ${tF(7,8)} − ${tF(2,8)}.`,(a,b)=>a===7&&b===2],['Tạo hiệu bằng 0.',(a,b)=>a===b],[`Tính 1 − ${tF(3,8)}.`,(a,b)=>a===8&&b===3]]});}
