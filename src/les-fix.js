/* ===== Chỉnh bài học cho các dạng gắn nhiều bài (12/2026) =====
   Phiếu bài tập của một bài lấy mọi dạng có t.les chứa bài đó, nên dạng gắn [a, b] phải làm được
   chỉ với kiến thức đến bài a. Các dạng dưới đây cần kiến thức của bài sau (đối chiếu khung
   "Khái niệm, thuật ngữ / Kiến thức, kĩ năng" và nội dung SGK Kết nối tri thức), nên chỉ gắn với
   bài đã đủ kiến thức. Ghép ngay sau core9les.js. */
const LES_FIX={
  6:{'tl6-7-calc':[7],'t6x-7-expr':[7],'tl6-8-pow3':[8],'tl6-8-digit':[9],'tl6-10-prime':[11],'ds6-11-gcd':[12],'t6n4-12-lcm':[12],'tl6n4-12-bus':[12],
     'ds6-14-calc':[15],'ds6f-15-brk':[15],'tl6-14-calc':[16],'tl6-17-findx':[17],'ds6-15-expr':[16],'t6n4-16-alt':[16],
     'ds6-19-prop':[19],'t6x-18-sq':[20],'t6f-19-hexcnt':[19],'tl6x-18-hex':[20],'tl6n4-20-garden':[20],'t6x-19-side':[20],'tl6x-19-garden':[20],'tl6x-20-flower':[20],
     'k6x-22-both':[22],'m6f-22-axnot':[22],'ds6-21-sym':[22],'tl6f-21-class':[22],
     'k6-23-inv':[26],'tl6-23-int':[25],'k6-25-mix':[25],'tl6-26-x2':[26],'t6-25-calc':[26],'tl6-25-calc':[26],'tl6-26-findx':[26],'tl6-25-quick':[26],'tl6n4-25-read':[26],
     'tl6-31-mix':[31],'tl6-29-calc':[30],'tl6n4-31-bank':[31],'ds6x-32-line':[33],'t6-35-opp':[34],'tl6-35-ray':[35],'tl6-35-opp':[35],'ds6-35-mid':[35],'t6-34-len':[35],'tl6g-35-two':[35],
     'k6-36-type':[37],'k6-37-read':[37],'ds6-37-angle':[37],'tl6x-37-clock':[37],'tl6g-37-clock':[37],
     'ds6-39-table':[39],'tl6x-39-table':[39],'tl6g-39-club':[39],'tl6-40-chart':[40],'ds6-43-coin':[43],'tl6-43-exp':[43]},
  7:{'ds7-1-calc':[4],'ds7n5-4-solve':[4],'tl7-alg1':[4],'k7nc-3-sq':[4],'tl7-alg3':[7],'ds7-real':[7],'t7-2-sqrt':[7],'t7-2-count':[7],'tl7-2-abs':[7],
     'ds7-theory3':[10],'tl7-3-bis':[10],'tl7x-11-proof':[11],'ds7-par':[10],'ds7nc-10-par':[10],'tl7-par':[10],'tl7n4-10-par':[10,11],
     'ds7-theory4':[16],'t7-4-ang':[16],'t7-4-iso':[16],'m7-4-case':[14],'m7h-14-which':[14],'tl7-cong1':[16],'ds7nc-16-iso':[16],'tl7-4-isos':[16],
     'ds7h-15-iso':[16],'t7h-15-iso':[16],'tl7x-15-iso':[16],'tl7-data':[18],'m7-5-choose':[19],'m7h-18-fit':[19],
     'tl7-6-inv':[23],'tl7nc-23-team':[23],'m7-6-kind':[23],'ds7-6-kind':[23],'ds7nc-23-inv':[23],'tl7n4-23-work':[23],
     'm7n5-26-coef':[27],'tl7-7-noroot':[27],'tl7-7-sum':[27],'tl7n4-28-poly':[28],'tl7n5-28-root':[28],'tl7-7-muldiv':[28],'tl7-8-dice':[30],
     'ds7-9-stat':[34],'ds7n5-33-side':[34],'ds7n5-32-obl':[32],'tl7-9-right':[32],'t7n4-33-prime':[33],'m7-9-concur':[35],'m7-9-def':[35],'ds7x-35-conc':[35],'ds7i-35-iso':[35],
     'm7-10-def':[37],'ds7-10-stat':[37]},
  8:{'m8-9-area':[36],'t8-9-area':[36],/* 12/2026: tỉ số diện tích hai tam giác đồng dạng là bài tập 9.27 của Bài 36 */
     'ds-poly-op':[4],'tln-c1-garden':[4],'tl-garden':[4],'tl8nc-4-garden':[4],'k8n2-9-roots':[9],'ds8n2-8-sym':[8],'tln-c2-sumprod':[8],'tln-c2-root':[9],
     'c2-cubes':[8],'k8n2-8-cube':[8],'ds-cube':[8],'ds8m-78-hdt':[8],'t8m-78-diff':[8],'tl8m-78-simpl':[8],'tl8n2-14-tile':[14],'tl-quad-real':[12],'tl8nc-11-trap':[11],
     'c3-stmt-true':[14],'c3-stmt-false':[14],'t8n2-15-pgram':[15],'tl-geo-pdpar':[13],'tl-geo-isos':[13],'tl8n2-12-third':[16],'ds8n2-13-rect':[14],'tl-geo-rhombus':[14],'tl-geo-rhombus2':[14],
     'tl8n2-17-sq':[17],'t8n2-17-de':[17],'tl8x-17-bis':[17],'tl8-6-min':[23],'ds8-6-ops':[24],'tl8-6-expr':[24],'tl8n4-26-boat':[26],
     'k8nc-28-par':[28],'ds8-7-fn':[29],'tl8-7-fnreal':[28],'ds8-8-dice':[31],'tl8-8-box':[31],'tl8-8-cards':[31],'ds8n5-34-sim':[34],'t8-9-vdc':[36],'t8-9-height':[36],
     'm8-10-elem':[39],'m8-10-face':[39],'m8-10-apo':[39],'m8-10-stp':[39],'m8-10-h':[39],'ds8-10-pyr':[39],'t8-10-sxq':[39],'t8-10-real':[39]},
  9:{'ds9-2-sys':[2],'tl9-2-param':[2],'tl9-4-frac':[6],'ds9-6-ineq':[6],'t9-5-cmp':[6],'tl9-6-ineq':[6],'ds9-9-rad':[9],'ds9-7-sqrt':[10],'ds9-8-ops':[10],'tl9-9-rad':[9],'tl9-8-calc':[10],
     'ds9n5-12-tri':[12],'tl9-12-tri':[12],'ds9-13-circ':[16],'tl9-14-chord':[15],'ds9-15-circ':[15],'tl9nc-15-tan':[16],'k9n5-18-cut':[19],
     'ds9-v-bar':[23],'tl9-22-tab':[23],'k9n5-24-miss':[24],'ds9-v-pie':[26],'tl9-23-pie':[26],'k9n5-26-card':[26],'ds9-25-coin':[26],'ds9-25-card':[26],'ds9-26-ball':[26],'t9-v-bags':[26],
     'tl9-26-coin':[26],'tl9-26-ball':[26],'tl9-26-card':[26],'tl9-26-box2':[26],'tl9-29-semi':[29],'tl9-29-oc':[29],
     'n9-v-cone':[32],'ds9-31-cyl':[32],'t9-32-rise':[32],'t9-v-cone':[32],'tl9-32-ice':[32],'tl9-32-rise':[32],'tl9-32-cone':[32],'tl9-32-paint':[32]},
  10:{'tl10-1-prop':[2],'tl10-4-lp':[4],'tl10n2-4-sens':[4],'tl10n5-4-feed':[4],'ds10n2-6-tri':[6],'ds10n5-6-tri':[6],'tl10x-6-tower':[6],'tl10n2-6-tri':[6],'tl10n5-6-tri':[6],
     'ds10-7-nb-vec':[8],'ds10n2-8-vec':[9],'ds10n5-11-rect':[11],'tl10-9-vec':[9],'tl10nc-9-col':[9],'tl10n2-9-locus':[10],'tl10-10-coord':[11],'tl10-11-coord':[11],
     'ds10n2-13-miss':[14],'ds10-13-nb-stat':[14],'tl10-13-stat':[14],'ds10n5-14-lin':[14],'tl10-14-out':[14],'tl10x-14-miss':[14],'tl10x-14-stable':[14],'tl10nc-14-pool':[14],'tl10n2-14-out':[14],
     'ds10-19-tri':[20],'t10nc-19-ref':[20],'tl10-21-tri':[21],'tl10n2-20-tan':[21],'ds10-24-count':[24],'ds10-23-nb-count':[24],'tl10n2-25-team':[24]},
  11:{'ds11n5-2-dbl':[2],'tl1-val':[2],'m11n5-4-count':[4],'t11y-3-pulse':[4],'tl1-wheel':[4],'tl11nc-6-csc':[6],'t11nc-7-salary':[7],'t11nc-7-three':[7],'tl11n3-6-three':[7],
     'h4-theory':[12],'ds4-theory':[14],'tl4-hbh':[12],'tl4-third':[12],'ds4-hbh':[12],'tl4-tet':[12],'tl4-tetk':[12],'ds4-pmn':[13],'ds4-box':[13],'tl4-gk':[13],
     'tl5-lim':[16],'tl11nc-16-lim':[16],'ds5-piece':[17],'ds5-par':[17],'ds11-6-theory':[19],'ds11-6-num':[19],'t11nc-6-save':[21],'tl11-6-real':[21],'tl11-6-vdc2':[21],
     'ds11n5-21-log':[21],'t11-6-double':[21],'tl11-6-bact':[21],
     'm11-7-perp-lines':[23],'m11-7-theory':[25],'ds11-7-theory':[25],'ds11-7-theory2':[27],'ds11y-7-cube':[27],'ds11n5-23-cube':[24],'ds11-7-sa':[25],'ds11n5-24-sq':[24],'tl11-7-sa':[24],
     'tl11-7-dih':[25],'tl11nc-25-dihed':[25],'tl11n5-25-sbc':[25],'m11-7-vol2':[27],'ds11-7-angle':[27],'tl11-7-vd2':[25],'tl11-7-bd':[26],'tl11-7-tri':[26],'ds11-7-prism':[27],'tl11-7-vol':[27],
     'ds11-8-theory':[30],'ds11-8-die':[29],'tl11-8-class':[29],'m11-8-indep-union':[30],'m11n5-30-shot':[30],'t11-8-two':[30],'tl11-8-shoot':[30],'tl11-8-vdc':[30],
     'm11-9-slope':[32],'m11-9-tangent':[32],'m11-9-velocity':[32],'ds11-9-basic':[32],'ds11-9-tan':[32],'t11-9-slope':[32],'t11-9-yint':[32],'t11-9-par':[32],'t11y-9-tanpar':[32],
     'tl11-9-tangent':[32],'tl11-9-tangent2':[32],'tl11-9-vdc':[32],'tl11-9-hyp':[32],'m11-9-mean':[33],'ds11-9-motion':[33],'t11-9-vel0':[33],'tl11-9-motion':[33],
     'ds11-9-poly':[33],'ds11y-9-rat':[33],'tl11y-9-xsin':[33]},
  12:{'ds12n5-3-frac':[3],'k12n5-8-pt':[8],'t12k-7-radar':[8],'k12-9-theory':[10],'tl12k-9-two':[10],'ds12-12-basic':[12],'ds12n5-13-par':[13],
     'ds12n5-17-ab':[17],'ds12n5-15-proj':[15],'tl12n5-16-radar':[17],'tl12n5-19-club':[19]}
};
/* Các bài mất dạng sau khi chuyển đã được bù bằng dạng mới trong core-les.js (phiếu 1 bài lặp ≤ 12%). */
for(const g in LES_FIX)for(const id in LES_FIX[g]){let hit=0;
  for(const k in T){const t=T[k][id];if(t&&(t.g||8)===+g){t.les=[...LES_FIX[g][id]];hit=1}}
  if(!hit&&typeof console!=='undefined')console.warn('LES_FIX: không thấy dạng',g,id)}
/* Bài cuối của từng chương trong SGK Kết nối tri thức (chương I, II, …), để biết một bài thuộc chương nào. */
const LES_CH_END={6:[7,12,17,20,22,27,31,37,43],7:[4,7,11,16,19,23,28,30,35,37],8:[5,9,14,17,20,24,29,32,37,39],9:[3,6,10,12,17,21,24,26,30,32],
  10:[2,4,6,11,14,18,22,25,27],11:[4,7,9,14,17,21,27,30,33],12:[5,8,10,13,17,19]};
/* Chương để xếp một câu vào ma trận: theo bài học chính của câu (les[0]), không theo t.ch.
   t.ch là chương của ô trong khung đề, chỉ dùng để CHỌN dạng. LES_FIX có thể chuyển một dạng sang bài của chương sau
   (ví dụ 'tl8n2-12-third': ô hình chương III, cần Bài 16 của chương IV). Không sửa t.ch vì sẽ làm mã đề cũ ra đề khác.
   Bài ngoài phạm vi đề, lớp không có bảng (tiểu học, ôn tốt nghiệp theo chủ đề) thì giữ q.ch. */
function chMaTran(q,bp){
  const E=!bp.tn&&LES_CH_END[bp.grade],c=E&&q.les&&q.les.length?E.findIndex(b=>q.les[0]<=b)+1:0;
  return c&&bp.chapters.includes(c)?c:q.ch;
}
