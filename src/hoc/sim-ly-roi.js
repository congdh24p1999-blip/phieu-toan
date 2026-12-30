/* Rơi tự do, g = 10 m/s² */
moPhong({a:80,x:1,dap:[[45,3],[80,2],[80,4]],oa:v=>v+' m',ox:v=>simSo(v)+' s',
  ve(h,t){const k=4,Y0=24,X=110,tr=Math.sqrt(h/5),T=Math.min(t,tr),s=5*T*T,Y=Y0+h*k,cham=t>=tr-1e-9;let g='';
    for(let i=1;i<=Math.floor(T+1e-9);i++)g+=`<circle cx="${X}" cy="${Y0+5*i*i*k}" r="7" fill="var(--accent)" opacity=".3"/>`+lT(X+14,Y0+5*i*i*k,X+34,Y0+5*i*i*k)+(Y-Y0-5*i*i*k>-1?`<text x="${X+40}" y="${Y0+5*i*i*k+4}">${i} s: rơi ${5*i*i} m (thêm ${10*i-5} m)</text>`:'');
    return{svg:lNen(20,330,Y+9)+lT(60,Y0,X+20,Y0,'l','stroke-dasharray="5 5"')+lT(60,Y0,60,Y+8,'t')+lC(34,(Y0+Y)/2+4,h+' m')+g+`<circle cx="${X}" cy="${(Y0+s*k).toFixed(1)}" r="8" fill="var(--accent)"/>`+(T>0?lM(X,cham?Y0+s*k-22-T*10:Y0+s*k+8,12+T*10,-90,'pen'):'')
        +lD(386,`Đã rơi: 5 · ${simSo(T,2)}² ${xx(s)} ${simSo(s)} m`)+lD(412,`Tốc độ: 10 · ${simSo(T,2)} ${xx(10*T)} ${simSo(10*T)} m/s`,'pen',16),
      chu:cham?`Đã chạm đất. Thời gian rơi: √(2 · ${h} : 10) ${xx(tr,2)} <b>${simSo(tr,2)} s</b>.`:'Mỗi giây rơi được nhiều hơn giây trước 10 m, còn tốc độ tăng đều 10 m/s mỗi giây.'}},
  tt:[['Chọn độ cao để bi chạm đất đúng lúc 3 s.',(h,t)=>h===45&&gan(t,3)],['Kéo tới lúc bi rơi được đúng 20 m.',(h,t)=>h>=20&&gan(t,2)],['Làm cho bi chạm đất với tốc độ 40 m/s.',(h,t)=>h===80&&gan(t,4)]]});
