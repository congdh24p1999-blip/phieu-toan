/* Phân số bằng nhau: chia nhỏ mỗi phần của băng giấy */
{const P=[[1,2],[2,3],[3,4],[3,5]];
moPhong({a:1,x:2,dap:[[1,3],[2,5],[0,4]],oa:v=>P[v].join('/'),ox:v=>v+' phần nhỏ',
  ve(i,k){const [t,m]=P[i],B=(y,t,m)=>{let s='';for(let j=0;j<m;j++)s+=tO(25+j*300/m,y,300/m,56,j<t?'accent':'',.5);return s};
    return{svg:B(70,t,m)+tT(175,56,`${t}/${m}`)+B(210,t*k,m*k)+tT(175,196,`${t*k}/${m*k}`)+tL(25+300*t/m,60,25+300*t/m,276,'p','stroke-dasharray="6 5" style="stroke-width:2"')+tT(175,310,'Hai phần tô màu dài bằng nhau',''),
      chu:k===1?`Chưa chia nhỏ: vẫn là ${tF(t,m)}.`:`Nhân cả tử số và mẫu số với ${k}:<br>${tF(t,m)} = ${tF(`${t} × ${k}`,`${m} × ${k}`)} = <b>${tF(t*k,m*k)}</b>.`}},
  tt:[[`Tìm phân số bằng ${tF(2,3)} có mẫu số 9.`,(i,k)=>i===1&&k===3],[`Tìm phân số bằng ${tF(3,4)} có mẫu số 20.`,(i,k)=>i===2&&k===5],[`Tìm phân số bằng ${tF(1,2)} có tử số 4.`,(i,k)=>i===0&&k===4]]});}
