/* Dấu phẩy chuyển sang phải khi nhân, sang trái khi chia với 10; 100; 1 000 */
moPhong({a:0,x:0,dap:[[1,0],[3,0],[0,2],[2,2]],oa:v=>v+' lần',ox:v=>v+' lần',
  ve(m,c){const k=m-c,v=12.345*10**k,C=['0','0','1','2','3','4','5','0'],z=38,x0=23,vt=4+k;let s='';
    C.forEach((t,i)=>{const mo=i<2&&i<vt-1||i===7;s+=tO(x0+i*z,150,z,56,'')+tT(x0+(i+.5)*z,187,t,mo?'':'n',mo?'opacity=".35"':'style="font-size:22px"')});
    s+=tL(x0+4*z,140,x0+4*z,216,'t','stroke-dasharray="4 4"')+tC(x0+vt*z,204,7,'pen',1)+tT(175,120,'12,345','')+tT(175,255,tN(v,6),'n','style="font-size:26px"');
    if(k)s+=`<path class="p" style="stroke-width:2.4" d="M${x0+4*z} 226H${x0+vt*z}"/><path d="M${x0+vt*z} 226l${k>0?-9:9} -5v10z" fill="var(--pen)"/>`;
    return{svg:s,chu:k===0?`12,345 giữ nguyên${m?': nhân bao nhiêu lần 10 lại chia bấy nhiêu lần 10':''}.`:`${k>0?`12,345 × ${tN(10**k)}`:`12,345 : ${tN(10**-k)}`} = <b>${tN(v,6)}</b><br>Dấu phẩy chuyển sang bên ${k>0?'phải':'trái'} ${Math.abs(k)} chữ số.${k<0?` Cũng bằng 12,345 × ${tN(10**k,3)}.`:` Cũng bằng 12,345 : ${tN(10**-k,3)}.`}`}},
  tt:[['Tính 12,345 × 10.',(m,c)=>m===1&&c===0],['Tính 12,345 × 1 000.',(m,c)=>m===3&&c===0],['Tính 12,345 : 100.',(m,c)=>m===0&&c===2],['Nhân với 100 rồi chia cho 100. Số có thay đổi không?',(m,c)=>m===2&&c===2]]});
