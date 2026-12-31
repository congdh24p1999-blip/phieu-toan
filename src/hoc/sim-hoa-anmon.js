/* tốc độ gỉ là số minh hoạ để so sánh thứ tự, không phải số đo */
{const K=[['Mg','mạnh hơn',0,1.6],['Zn','mạnh hơn',0,1],['không quấn','',1,0],['Sn','yếu hơn',1.9,0],['Cu','yếu hơn',2.6,0]];
moPhong({a:2,x:0,dap:[[1,30],[4,30],[2,30]],oa:v=>K[v][0],ox:v=>v+' ngày',
  ve(a,t){const [k,so,v,vk]=K[a],g=v*t/78,c=vk*t/60,co=a!==2;let s='';
    s+=`<rect x="26" y="70" width="298" height="140" style="fill:var(--accent-soft)"/><path class="t" d="M26 40V210H324V40"/><text x="318" y="60" text-anchor="end">nước muối loãng</text>`;
    s+=`<rect x="54" y="${126+6*g}" width="230" height="${(26-12*g).toFixed(1)}" rx="3" style="fill:var(--muted)"/><rect x="44" y="114" width="12" height="50" rx="3" style="fill:var(--muted)"/><path d="M284 ${126+6*g}l24 ${13-6*g}l-24 ${13-6*g}z" style="fill:var(--muted)"/>`;
    for(let i=0;i<Math.round(g*64);i++){const x=60+(i*47)%222,y=130+(i*13)%19;s+=`<circle cx="${x}" cy="${y}" r="${3+(i*5)%4}" style="fill:var(--pen);opacity:.85"/>`}
    if(co){const w=8*(1-c*.75);for(let i=0;i<6;i++)s+=`<path d="M${128+i*15} 160L${136+i*15} 118" style="stroke:var(--${vk?'ok':'accent'});stroke-width:${w.toFixed(1)};stroke-linecap:round;fill:none"/>`;s+=`<text class="n" x="172" y="104" text-anchor="middle" style="fill:var(--${vk?'ok':'accent'})">dây ${k}</text>`}
    s+=`<text class="n" x="172" y="190" text-anchor="middle">đinh sắt</text>`;
    const B=(y,t,f,m)=>`<text x="14" y="${y}">${t}</text><rect x="150" y="${y-13}" width="184" height="16" rx="8" style="fill:var(--line)"/>`+(f>0?`<rect x="150" y="${y-13}" width="${Math.max(8,f*184).toFixed(1)}" height="16" rx="8" style="fill:var(--${m})"/>`:'');
    s+=B(246,'Sắt bị ăn mòn',g,'pen')+B(276,co?`Dây ${k} bị ăn mòn`:'Không quấn dây',c,'ok');
    return{svg:s+lD(314,co?`${k} có tính khử ${so} Fe`:'Chỉ có đinh thép','ink',16.5)+lD(342,vk?`Anode: ${k} → ${k}²⁺ + 2e`:'Anode: Fe → Fe²⁺ + 2e',vk?'ok':'pen',16.5)+lD(370,'Cathode: O₂ + 2H₂O + 4e → 4OH⁻','ink',15)+`<text x="14" y="400">Mức độ gỉ chỉ để so sánh, không phải số đo.</text>`,
      chu:vk?`${k} nhường electron thay cho sắt nên bị ăn mòn, còn đinh sắt <b>được bảo vệ</b>.`:co?`Sắt có tính khử mạnh hơn ${k} nên sắt là anode, <b>gỉ nhanh hơn</b> khi không quấn dây.`:'Thép có sẵn carbon nên vẫn tạo pin nhỏ và gỉ. Quấn thêm dây kim loại xem nhanh hay chậm hơn.'}},
  tt:[['Quấn dây sao cho sau 30 ngày đinh sắt không gỉ.',(a,t)=>a<2&&t===30],['Quấn dây sao cho sau 30 ngày đinh sắt gỉ nhiều nhất.',(a,t)=>a===4&&t===30],['Xem đinh không quấn dây sau 30 ngày để so sánh.',(a,t)=>a===2&&t===30]]});}
