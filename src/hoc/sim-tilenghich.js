/* y = a/x: hình chữ nhật có hai cạnh x, y và diện tích a không đổi */
{
moPhong({a:24,x:4,dap:[[36,6],[12,4],[24,8]],oa:v=>v,ox:v=>v,
  ve(a,x){const u=26,O=[34,372],y=a/x,X=v=>O[0]+v*u,Y=v=>O[1]-v*u;let d='',g='';for(let v=a/12.6;v<=12;v+=.1)d+=(d?'L':'M')+X(v).toFixed(1)+' '+Y(a/v).toFixed(1);
    for(let i=1;i<=12;i++){g+=`<path class="l" d="M${X(i)} ${Y(12.6)}V${O[1]}M${O[0]} ${Y(i)}H${X(12)}"/>`;if(i%2===0)g+=`<text x="${X(i)-(i===12?5:0)}" y="${O[1]+18}" text-anchor="middle">${i}</text><text x="${O[0]-6}" y="${Y(i)+5}" text-anchor="end">${i}</text>`}
    return{svg:g+`<rect x="${O[0]}" y="${Y(y).toFixed(1)}" width="${x*u}" height="${(y*u).toFixed(1)}" fill="var(--accent-soft)" opacity=".8"/><path class="t" d="M${O[0]} ${Y(12.8)}V${O[1]}H346"/><path class="p" stroke-dasharray="5 4" d="${d}"/><path class="c" d="M${X(0)} ${Y(y).toFixed(1)}H${X(x)}"/><path class="d" d="M${X(x)} ${O[1]}V${Y(y).toFixed(1)}"/><circle cx="${X(x)}" cy="${Y(y).toFixed(1)}" r="5.5" fill="var(--pen)"/><text class="n" x="338" y="${O[1]-8}" text-anchor="middle">x</text><text class="n" x="${O[0]+12}" y="${Y(12.6)+12}">y</text>`,
      chu:`y = ${a} : ${x} ${Number.isInteger(y*100)?'=':'≈'} <b>${simSo(y,2)}</b>.<br>Tích x · y = <b>${a}</b>, bằng diện tích hình chữ nhật tô màu. Đổi x, hình thay đổi nhưng diện tích giữ nguyên.`}},
  tt:[['Chọn a = 36 rồi kéo x để hình chữ nhật thành hình vuông.',(a,x)=>a===36&&x===6],['Biết khi x = 4 thì y = 3. Kéo a cho đúng hệ số tỉ lệ.',(a,x)=>a===12&&x===4],['Với a = 24, khi x = 4 thì y = 6. Kéo x để y giảm còn một nửa. x thay đổi thế nào?',(a,x)=>a===24&&x===8]]});
}
