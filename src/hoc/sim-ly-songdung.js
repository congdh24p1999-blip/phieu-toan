/* Sóng dừng: L = 1,2 m, v = 24 m/s, có sóng dừng khi f = 10n */
moPhong({a:15,x:0,dap:[[10,0],[40,0],[30,0]],oa:v=>v+' Hz',ox:v=>simSo(v,2)+' chu kì',
  ve(f,t){const X=25,W=300,Y=130,k=Math.PI*f/10/W,cong=f%10===0,n=f/10,B=cong?70:12,y=p=>cong?Math.sin(k*p):Math.sin(k*(W-p))/Math.sin(k*W),c=Math.cos(2*Math.PI*t),L=24/f;let g='';
    if(cong)for(let i=0;i<=n;i++){g+=`<circle cx="${X+W*i/n}" cy="${Y}" r="5" fill="var(--ink)"/>`;if(i<n)g+=lC(X+W*(i+.5)/n,Y+B+22,n>4?'b':'bụng','ok')}
    return{svg:lT(X,Y-B-16,X,Y+B+16,'l')+lT(X+W,Y-24,X+W,Y+24,'t')+lT(X,Y-24,X,Y+24,'t')+lT(X,Y,X+W,Y,'l',lK)+(cong?lDt(p=>y(p),0,W,p=>X+p,v=>Y-v*B,'l',lK)+lDt(p=>-y(p),0,W,p=>X+p,v=>Y-v*B,'l',lK):'')+lDt(p=>y(p)*c,0,W,p=>X+p,v=>Y-v*B)+g
        +(cong?lT(X,Y+B+44,X+W/n,Y+B+44,'d')+lC(X+W/n/2,Y+B+64,'λ/2','ok'):lC(X+8,Y+50,'đầu này gắn cần rung','muted','start'))
        +lD(316,`Bước sóng: λ = 24 : ${f} ${xx(L,2)} ${simSo(L,2)} m`,'accent',16)+lD(342,`Chiều dài dây: 1,2 : (λ/2) = ${simSo(f/10)} nửa bước sóng`,'ink',14)+lD(370,cong?`Có sóng dừng: ${n} bụng, ${n+1} nút`:'Không có sóng dừng',cong?'ok':'pen',16),
      chu:cong?'Dây dài đúng một số nguyên lần nửa bước sóng. Nút <b>đứng yên</b>, bụng dao động mạnh nhất.':'Số nửa bước sóng không nguyên: hai sóng không khớp nhau, dây chỉ rung nhẹ.'}},
  tt:[['Tìm tần số nhỏ nhất có sóng dừng.',f=>f===10],['Làm cho dây có 4 bụng.',f=>f===40],['Chọn tần số để bước sóng bằng 0,8 m.',f=>f===30]]});
