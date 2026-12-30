/* Trục đối xứng: lật hình qua nếp gấp đi qua tâm hình, trùng khít thì nếp gấp là trục đối xứng */
{
const Q=Math.sqrt(3),H=[['tam giác đều',[[0,2/Q],[-1,-1/Q],[1,-1/Q]]],['hình vuông',[[-.9,.9],[.9,.9],[.9,-.9],[-.9,-.9]]],['hình chữ nhật',[[-Q/1.45,1/1.45],[Q/1.45,1/1.45],[Q/1.45,-1/1.45],[-Q/1.45,-1/1.45]]],['hình thoi',[[0,1.25],[.8,0],[0,-1.25],[-.8,0]]],['hình bình hành',[[-.55,.6],[1.25,.6],[.55,-.6],[-1.25,-.6]]],['hình thang cân',[[-.6,.6],[.6,.6],[1.2,-.6],[-1.2,-.6]]],['lục giác đều',[0,1,2,3,4,5].map(i=>[1.15*Math.cos(i*Math.PI/3),1.15*Math.sin(i*Math.PI/3)])]];
const trung=(A,B)=>A.every(p=>B.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-6)),ve_=(P,o)=>`<path d="M${P.map(p=>(175+p[0]*105).toFixed(1)+' '+(215-p[1]*105).toFixed(1)).join('L')}Z" ${o}/>`,hoa=s=>s[0].toUpperCase()+s.slice(1);
const lat=(P,g)=>{const c=Math.cos(g*Math.PI/90),s=Math.sin(g*Math.PI/90);return P.map(([x,y])=>[x*c+y*s,x*s-y*c])},TR=[3,4,2,2,0,1,6];
moPhong({a:1,x:45,dap:[[1,90],[3,30],[2,45]],oa:v=>H[v-1][0],ox:v=>v+'°',
  ve(a,g){const P=H[a-1][1],R=lat(P,g),t=trung(R,P),[c,s]=simD(g);
    return{svg:ve_(P,'fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="3"')+ve_(R,`fill="none" stroke="var(--${t?'ok':'pen'})" stroke-width="2.4" stroke-dasharray="7 5"`)+`<path class="t" style="stroke:var(--ink)" stroke-dasharray="10 6" d="M${(175-c*165).toFixed(1)} ${(215-s*165).toFixed(1)}L${(175+c*165).toFixed(1)} ${(215+s*165).toFixed(1)}"/><text class="n" x="175" y="32" text-anchor="middle" style="fill:var(--${t?'ok':'pen'})">${t?'Trùng khít':'Không trùng khít'}</text>`,
      chu:`${hoa(H[a-1][0])}, nếp gấp nghiêng ${g}°: ${t?'hai phần <b>trùng khít</b>, nếp gấp là trục đối xứng.':'hai phần <b>không trùng khít</b>, nếp gấp không là trục đối xứng.'}<br>${TR[a-1]?`Hình này có tất cả ${TR[a-1]} trục đối xứng, em tìm được mấy trục?`:'Xoay nếp gấp hết các vị trí, em có tìm được trục nào không?'}`}},
  tt:[['Tìm một trục đối xứng của tam giác đều.',(a,g)=>a===1&&g%60===30],['Gấp hình chữ nhật theo đường chéo (nếp gấp nghiêng 30°). Hai phần có trùng khít không?',(a,g)=>a===3&&(g===30||g===150)],['Tìm một trục của hình vuông đi qua hai đỉnh.',(a,g)=>a===2&&(g===45||g===135)]]});
}
