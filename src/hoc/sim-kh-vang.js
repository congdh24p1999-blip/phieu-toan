/* Tiếng vang: âm đi đến vách rồi dội lại, tốc độ âm 340 m/s */
moPhong({a:102,x:0.2,dap:[[15,0],[85,0.5],[170,0.5]],oa:v=>v+' m',ox:v=>simSo(v,2)+' s',
  ve(d,t){const T=2*d/340,di=340*t,X=m=>48+m*1.55,ve2=di>d,xong=t>=T-1e-9,p=xong?0:ve2?2*d-di:di,x=X(p),W=X(d),Y=170;let s=lNen(10,340,230);
    s+=`<rect x="${W}" y="60" width="${Math.max(12,340-W)}" height="170" style="fill:var(--accent-soft);stroke:var(--muted);stroke-width:1.5"/>`+`<circle cx="34" cy="172" r="11" fill="var(--ink)"/><path class="t" style="stroke:var(--ink);stroke-width:4" d="M34 183V212M34 212l-9 17M34 212l9 17M34 190l14 8"/>`;
    if(t>0&&!xong)for(let i=0;i<3;i++){const k=ve2?1:-1,q=x+k*i*9;if(q>44&&q<W+1)s+=`<path class="${ve2?'p':'c'}" d="M${q.toFixed(1)} ${Y-22+i*3}Q${(q-k*12).toFixed(1)} ${Y} ${q.toFixed(1)} ${Y+22-i*3}"/>`}
    s+=lT(48,258,W,258,'t')+lT(48,251,48,265,'t')+lT(W,251,W,265,'t')+lC(Math.max(80,(48+W)/2),282,d+' m','ink');
    s+=lC(175,40,t===0?'Chuẩn bị hét':xong?'Âm đã về đến tai':ve2?'Âm đang dội về':gan(di,d)?'Âm vừa đến vách':'Âm đang đi tới vách',xong?'ok':ve2?'pen':'accent');
    s+=lD(322,`Sau ${simSo(t,2)} s âm đi được ${simSo(Math.min(di,2*d))} m`,'ink',16)+lD(348,`Âm về đến tai sau 2 · ${d} : 340 ${xx(T,2)} ${simSo(T,2)} s`,'accent',15)+lD(374,T>=1/15?'Nghe được tiếng vang':'Không nghe riêng được tiếng vang',T>=1/15?'ok':'pen',16);
    return{svg:s,chu:T>=1/15?'Âm phải đi <b>hai lần</b> khoảng cách: lúc đi và lúc về.':'Âm phản xạ về chậm hơn âm trực tiếp chưa đến 1/15 giây nên tai không tách được hai âm.'}},
  tt:[['Tìm chỗ đứng gần vách nhất mà vẫn nghe được tiếng vang.',d=>d===15],['Vách cách 85 m, kéo thời gian đến đúng lúc âm về tới tai.',(d,t)=>d===85&&gan(t,.5)],['Vách cách 170 m, kéo thời gian đến lúc âm vừa chạm vách.',(d,t)=>d===170&&gan(t,.5)]]});
