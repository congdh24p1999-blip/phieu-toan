/* Tung đồng xu nhiều lần: tỉ số của số lần mặt sấp và tổng số lần tung */
{const R=(l,i)=>{const v=Math.sin(l*127.1+i*311.7)*43758.5453;return v-Math.floor(v)<.5};
moPhong({a:20,x:1,dap:[[50,2],[200,2],[100,3]],oa:v=>v+' lần',ox:v=>v,
  ve(n,l){let k=0,s='';for(let i=0;i<n;i++){const S=R(l,i);k+=S;s+=tC(24+(i%20)*15.9,44+Math.floor(i/20)*18,6.6,S?'accent':'pen',.8)}
    const p=k/n*100;s+=tL(25,300,325,300,'t','style="stroke-width:8"')+tL(25,300,25+3*p,300,'c','style="stroke-width:8"')+tL(175,286,175,314,'t')+tT(175,334,'50%','')+tT(30,334,'0%','')+tT(320,334,'100%','')+tC(110,250,6.6,'accent',.8)+`<text x="122" y="255">Sấp: ${k}</text>`+tC(200,250,6.6,'pen',.8)+`<text x="212" y="255">Ngửa: ${n-k}</text>`;
    return{svg:s,chu:`Mặt sấp ${k} lần trong ${n} lần tung.<br>Tỉ số: ${tF(k,n)} = <b>${tN(p,1)}%</b>.<br>Tung càng nhiều, tỉ số thường càng gần 50%.`}},
  tt:[['Tung 50 lần. Đọc tỉ số của số lần mặt sấp và tổng số lần tung.',n=>n===50],['Tung 200 lần. Tỉ số phần trăm có gần 50% không?',n=>n===200],['Tung 100 lần ở lượt thử thứ 3. Kết quả có giống hệt các lượt khác không?',(n,l)=>n===100&&l===3]]});}
