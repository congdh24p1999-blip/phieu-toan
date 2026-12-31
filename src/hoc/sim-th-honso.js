/* Hỗn số: tô phần của các băng giấy */
moPhong({a:4,x:3,dap:[[4,4],[4,7],[5,13],[3,8]],oa:v=>v+' phần',ox:v=>v+' phần',chan:(a,x)=>[a,Math.min(x,a*3)],
  ve(b,k){let s='';for(let i=0;i<3;i++){const y=60+i*110,w=300/b;for(let j=0;j<b;j++)s+=tO(25+j*w,y,w,60,i*b+j<k?'accent':'');s+=tT(175,y-10,'Băng '+(i+1),'')}
    const n=Math.floor(k/b),d=k%b;return{svg:s,chu:`Tô ${k} phần, mỗi phần là ${tF(1,b)}: phân số ${tF(k,b)}.<br>${k<b?'Chưa đầy một băng giấy nên phân số bé hơn 1.':d?`${k} : ${b} = ${n} (dư ${d}) nên ${tF(k,b)} = <b>${n}${tF(d,b)}</b>.`:`${k} : ${b} = ${n} nên ${tF(k,b)} = <b>${n}</b>.`}`}},
  tt:[['Tô đúng 1 băng giấy khi mỗi băng chia 4 phần.',(b,k)=>b===4&&k===4],[`Tạo hỗn số 1${tF(3,4)}.`,(b,k)=>b===4&&k===7],[`Viết ${tF(13,5)} thành hỗn số.`,(b,k)=>b===5&&k===13],[`Tạo hỗn số 2${tF(2,3)}.`,(b,k)=>b===3&&k===8]]});
