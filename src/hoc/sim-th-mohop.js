/* Mở bốn mặt bên của hình hộp 5 × 3 thành hình chữ nhật dài 16 cm */
moPhong({a:4,x:0,dap:[[4,100],[6,100],[8,0]],oa:v=>v+' cm',ox:v=>v+'%',
  ve(h,m){const u=20.5,g=m/100*90*Math.PI/180,y0=300,W=[5,3,5,3],goc=[0,1,2,3].map(i=>i*(90-m*.9)*Math.PI/180);
    /* nhìn chéo từ trên: trục sâu lệch lên phải; mặt đầu đứng yên, các mặt sau xoay dần về cùng mặt phẳng */
    let x=0,z=0;const D=[[0,0]];W.forEach((w,i)=>{x+=w*Math.cos(goc[i]);z+=w*Math.sin(goc[i]);D.push([x,z])});
    const k=u*(1-.18*(1-m/100)),xs=D.map(p=>p[0]+p[1]*.45),mx=(Math.min(...xs)+Math.max(...xs))/2,P=(p,t)=>`${(175+(p[0]+p[1]*.45-mx)*k).toFixed(1)} ${(y0-p[1]*.35*k-t*k).toFixed(1)}`,mau=['accent','pen','accent','pen'];
    const T=[0,1,2,3].map(i=>[D[i][1]+D[i+1][1],`<path d="M${P(D[i],0)}L${P(D[i+1],0)}L${P(D[i+1],h)}L${P(D[i],h)}Z" fill="var(--${mau[i]})" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.6"/>`]).sort((p,q)=>q[0]-p[0]).map(t=>t[1]).join('');
    return{svg:T+(m===100?[0,1,2,3].map(i=>tT(175+((D[i][0]+D[i+1][0])/2-mx)*k,y0+22,W[i]+' cm')).join(''):'')+tT(175,360,m===100?'Dài 5 + 3 + 5 + 3 = 16 (cm)':'Kéo cho mở ra hết',''),
      chu:`Chu vi đáy: (5 + 3) × 2 = 16 (cm).<br>Diện tích xung quanh: 16 × ${h} = <b>${16*h} cm²</b>.<br>Diện tích toàn phần: ${16*h} + 5 × 3 × 2 = ${16*h+30} (cm²).`}},
  tt:[['Mở hết ra khi chiều cao 4 cm. Hình chữ nhật được trải ra có chiều dài bao nhiêu?',(h,m)=>h===4&&m===100],['Tạo hộp có diện tích xung quanh 96 cm².',h=>h===6],['Gập lại rồi kéo chiều cao tới 8 cm. Diện tích hai đáy có đổi không?',(h,m)=>h===8&&m===0]]});
