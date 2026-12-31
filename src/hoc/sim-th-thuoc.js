/* Đo độ dài bằng thước có vạch xăng-ti-mét (lớp 1) */
moPhong({a:0,x:5,dap:[[0,8],[2,5],[1,10]],oa:v=>'vạch '+v,ox:v=>v+' cm',
  ve(a,d){const X=k=>25+k*20,b=a+d;let s=`<rect x="12" y="150" width="326" height="62" rx="6" fill="var(--accent)" fill-opacity=".18" stroke="var(--ink)" stroke-width="1.6"/>`;
    for(let i=0;i<=15;i++){s+=tL(X(i),150,X(i),170,'t','style="stroke:var(--ink);stroke-width:1.8"')+tT(X(i),190,i,i===a||i===b?'n':'','style="font-size:14px"');if(i<15)s+=tL(X(i)+10,150,X(i)+10,161,'t')}
    s+=`<rect x="${X(a)}" y="112" width="${d*20}" height="26" rx="4" fill="var(--pen)" fill-opacity=".75"/><path d="M${X(a)} 104V150M${X(b)} 104V150" stroke="var(--pen)" stroke-width="1.4" stroke-dasharray="4 3"/>`+tT(X(a)+d*10,94,d+' cm','n','style="font-size:22px"');
    return{svg:s+tT(175,290,'Băng giấy dài '+d+' cm','n','style="font-size:24px"'),chu:a?`Đầu băng giấy ở vạch ${a}, cuối ở vạch ${b}. Không bắt đầu từ 0 thì đếm từng khoảng: có ${d} khoảng, dài <b>${d} cm</b>.`:`Đầu băng giấy ở vạch 0, cuối ở vạch ${b}: băng giấy dài <b>${d} cm</b>. Đặt đúng vạch 0 thì đọc được ngay.`}},
  tt:[['Đặt từ vạch 0, làm băng giấy dài 8 cm.',(a,d)=>a===0&&d===8],['Băng giấy từ vạch 2 đến vạch 7.',(a,d)=>a===2&&d===5],['Từ vạch 1, làm băng giấy dài 10 cm.',(a,d)=>a===1&&d===10]]});
