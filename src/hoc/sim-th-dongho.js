/* Đồng hồ: BIEN gio (giờ đúng, lớp 1), ruoi (15, 30 phút, lớp 2), phut (từng phút, lớp 3) */
{const K=BIEN;
moPhong({a:K==='gio'?3:8,x:K==='gio'?1:K==='ruoi'?2:20,dap:K==='gio'?[[7,1],[12,1],[9,2]]:K==='ruoi'?[[7,2],[10,1],[3,0]]:[[9,15],[6,30],[7,50]],oa:v=>v+' giờ',ox:v=>K==='gio'?(v===2?'buổi tối':'buổi sáng'):(K==='ruoi'?v*15:v)+' phút',
  ve(h,x){const m=K==='gio'?0:K==='ruoi'?x*15:x,O=[175,165],D=(d,r)=>[O[0]+r*Math.sin(d*Math.PI/180),O[1]-r*Math.cos(d*Math.PI/180)];let s=`<circle cx="175" cy="165" r="140" fill="var(--surface)" stroke="var(--ink)" stroke-width="4"/>`;
    for(let i=0;i<60;i++)s+=tL(...D(i*6,136),...D(i*6,i%5?130:123),'t');for(let i=1;i<=12;i++){const [x,y]=D(i*30,106);s+=tT(x,y+7,i,'n','style="font-size:20px"')}
    s+=tL(...O,...D(h*30+m/2,64),'p','style="stroke-width:9;stroke-linecap:round"')+tL(...O,...D(m*6,96),'c','style="stroke-width:5;stroke-linecap:round"')+tC(...O,7,'ink',1);
    const n=h%12+1,t=m===0?`${h} giờ`:m===30?`${h} giờ 30 phút, hay ${h} giờ rưỡi`:`${h} giờ ${m} phút${K==='phut'&&m>30?`, hay ${n} giờ kém ${60-m} phút`:''}`;
    return{svg:s+tT(175,345,`${h} giờ${m?` ${m} phút`:''}`,'n','style="font-size:24px"'),chu:`Kim ngắn (đỏ) chỉ giờ${K==='gio'?'':', kim dài chỉ phút'}.<br>${m===0?`Kim dài chỉ số 12, kim ngắn chỉ đúng số ${h}.`:`Kim dài chỉ ${m} phút, kim ngắn đã đi qua số ${h}.`}<br>Đồng hồ chỉ <b>${t}</b>${K==='gio'?(x===2?' (buổi tối)':' (buổi sáng)'):''}.`}},
  tt:K==='gio'?[['Vặn đồng hồ đến 7 giờ.',h=>h===7],['Hai kim cùng chỉ số 12.',h=>h===12],['Em đi ngủ lúc 9 giờ tối.',(h,x)=>h===9&&x===2]]
    :K==='ruoi'?[['Vặn đồng hồ đến 7 giờ rưỡi.',(h,x)=>h===7&&x===2],['Vặn đồng hồ đến 10 giờ 15 phút.',(h,x)=>h===10&&x===1],['Vặn đồng hồ đến 3 giờ đúng.',(h,x)=>h===3&&x===0]]
    :[['Vặn đồng hồ đến 9 giờ 15 phút.',(h,x)=>h===9&&x===15],['Vặn đồng hồ đến 6 giờ rưỡi.',(h,x)=>h===6&&x===30],['Vặn đồng hồ đến 8 giờ kém 10 phút.',(h,x)=>h===7&&x===50]]});}
