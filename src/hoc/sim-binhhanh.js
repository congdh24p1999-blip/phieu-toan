/* Diện tích hình bình hành: cắt tam giác ở đầu trái ghép sang đầu phải thành hình chữ nhật */
{
moPhong({a:5,x:3,dap:[[5,0],[5,8],[6,3]],oa:v=>v+' cm',ox:v=>v+' cm',
  ve(h,k){const u=18.5,x0=28,y0=300,X=v=>x0+v*u,Y=v=>y0-v*u,b=Math.sqrt(h*h+k*k),P=l=>'M'+l.map(p=>X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L')+'Z';
    return{svg:`<path d="${P([[k,h],[8+k,h],[8,0],[k<8?k:8,0]])}" fill="var(--accent-soft)"/>${k?`<path d="${P([[0,0],[k,0],[k,h]])}" fill="var(--pen)" fill-opacity=".28"/><path class="p" stroke-dasharray="6 5" style="stroke-width:2;fill:var(--pen);fill-opacity:.1" d="${P([[8,0],[8+k,0],[8+k,h]])}"/><path class="p" style="stroke-width:2" stroke-dasharray="6 5" d="M${X(k)} ${Y(h)}V${Y(0)}"/>`:''}<path class="c" d="${P([[0,0],[8,0],[8+k,h],[k,h]])}"/>`
      +`<text class="n" x="${X(4)}" y="${y0+24}" text-anchor="middle">8 cm</text><text class="n" x="${X(k)+(k?8:8)}" y="${Y(h/2)+5}">${h} cm</text><text x="175" y="30" text-anchor="middle">Cắt tam giác đỏ bên trái, ghép sang bên phải</text><text x="175" y="50" text-anchor="middle">thì được hình chữ nhật ${8} cm × ${h} cm</text>`,
      chu:`Diện tích: 8 · ${h} = <b>${8*h} cm²</b>, không phụ thuộc độ nghiêng.<br>Cạnh bên ${Number.isInteger(b)?'=':'≈'} ${simSo(b)} cm, chu vi ${Number.isInteger(b)?'=':'≈'} ${simSo(2*(8+ +b.toFixed(1)))} cm.`}},
  tt:[['Kéo để hình bình hành thành hình chữ nhật. Ghi lại diện tích và chu vi.',(h,k)=>k===0],['Giữ chiều cao 5 cm, kéo nghiêng hết cỡ. Diện tích có đổi không? Chu vi thì sao?',(h,k)=>h===5&&k===8],['Tạo hình bình hành (không là hình chữ nhật) có diện tích 48 cm².',(h,k)=>h===6&&k>0]]});
}
