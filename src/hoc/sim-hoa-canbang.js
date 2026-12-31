/* Kp theo Gillespie – Beattie, coi các khí là lí tưởng: x/(1 − x)² = 0,3248·Kp·P */
{const tl=(t,p)=>{const T=t+273,K=10**(2250.322/T-.8534-1.51049*Math.log10(T)-2.58987e-4*T+1.48961e-7*T*T),m=.3248*K*p;return(1+2*m-Math.sqrt(1+4*m))/(2*m)};
moPhong({a:450,x:100,dap:[[450,300],[350,200],[550,50]],oa:v=>v+' °C',ox:v=>v+' bar',
  ve(t,p){const x=tl(t,p),pt=Math.round(100*x),B=230,W=60,s0=1-p/1000;let s='';
    /* bình có pit-tông hạ xuống khi tăng áp suất */
    const y0=40+p*.28;s+=`<path class="t" d="M24 30V${B}H190V30"/><rect x="26" y="${(y0-12).toFixed(1)}" width="162" height="12" fill="var(--muted)"/>`+lM(107,Math.max(3,y0-46),y0-14-Math.max(3,y0-46),-90,'pen');
    const N=40,a=Math.round(N*x);for(let i=0;i<N;i++){const X=40+(i*.618034%1)*134,Y=y0+12+(i*.414214%1)*(B-y0-24),v=(i*7)%N<a,h=!v&&i%4!==0;s+=`<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${v?7:h?4:6}" fill="var(--${v?'accent':h?'line':'muted'})"/>`}
    s+=`<rect x="230" y="30" width="${W}" height="200" fill="var(--line)"/><rect x="230" y="${(230-200*x).toFixed(1)}" width="${W}" height="${(200*x).toFixed(1)}" fill="var(--accent)"/><text class="n" x="${230+W/2}" y="${Math.min(222,230-200*x-6).toFixed(1)}" text-anchor="middle">${pt}%</text>`+lC(230+W/2,248,'NH₃','accent');
    s+=`<circle cx="30" cy="272" r="7" fill="var(--accent)"/><text x="43" y="277">NH₃</text><circle cx="100" cy="272" r="6" fill="var(--muted)"/><text x="112" y="277">N₂</text><circle cx="160" cy="272" r="4" fill="var(--line)"/><text x="170" y="277">H₂</text>`;
    return{svg:s+lD(316,`${t} °C, ${p} bar`,'ink',17)+lD(344,`NH₃ chiếm khoảng ${pt}% thể tích`,'accent',17)+lD(372,t<400?'Tốc độ phản ứng: rất chậm':t<=475?'Tốc độ phản ứng: đủ nhanh':'Tốc độ phản ứng: nhanh',t<400?'pen':'ok',15)+lD(400,'Tính gần đúng, coi các khí là khí lí tưởng','muted',13),
      chu:t<400?'Nhiệt độ thấp có lợi cho cân bằng nhưng phản ứng <b>quá chậm</b>, phải chờ rất lâu.':t>475?'Nhiệt độ cao làm cân bằng chuyển dịch theo chiều <b>thu nhiệt</b>, tức chiều phân huỷ NH₃.':'Khoảng nhiệt độ này <b>dung hoà</b> giữa tốc độ và lượng NH₃. Tăng áp suất thì có thêm NH₃ vì số mol khí giảm.'}},
  tt:[['Giữ 450 °C, đổi áp suất để NH₃ vượt 30%.',(t,p)=>t===450&&tl(t,p)>.3],['Giữ 200 bar, đổi nhiệt độ để NH₃ vượt 45%.',(t,p)=>p===200&&tl(t,p)>.45],['Tìm điều kiện cho ít NH₃ nhất.',(t,p)=>t===550&&p===50]]});}
