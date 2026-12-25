/* ================================================================
   Phần Hoá học của Khoa học tự nhiên 8 – Bổ sung sau lần rà soát 12/2026: pha dung dịch từ tinh thể ngậm nước (Bài 4), mưa acid (Bài 10)
   ================================================================ */
LY_G=8;
{
const TT5='Tinh thể copper(II) sulfate ngậm nước có công thức CuSO4·5H2O (<i>M</i> = 250 g/mol), khi tan trong nước tạo thành dung dịch CuSO4 (<i>M</i> = 160 g/mol).';
BT(4,{
  ngam:['VD',r=>{const [V,c]=r.pick([[100,.5],[200,.1],[500,.2],[250,.4],[100,.1],[50,1],[200,.5],[400,.1],[500,.1]]),n=V*c/1e3;return{d:`${TT5} Một học sinh cần pha ${V} mL dung dịch CuSO4 ${so(c)} M.`,h:'khối lượng tinh thể CuSO4·5H2O cần dùng',a:250*n,u:'g',w:[160*n,250*n*2,90*n],s:`n(CuSO4) = ${so(V/1e3)}·${so(c)} = ${so(n)} mol = n(tinh thể); m = ${so(n)}·250 = ${so(250*n)} g.`}}],
  ngamp:['VDC',r=>{const [m,w]=r.pick([[25,175],[25,135],[12.5,87.5],[50,270],[50,350],[12.5,67.5],[25,295],[50,150],[25,55]]),dd=m+w,ct=m*160/250;return{d:`${TT5} Hoà tan ${so(m)} g tinh thể CuSO4·5H2O vào ${so(w)} g nước.`,h:'nồng độ phần trăm của dung dịch CuSO4 thu được',a:ct/dd*100,tr:1,u:'%',w:[m/dd*100,ct/w*100,m/w*100],s:`m(CuSO4) = ${so(m)}·160/250 = ${so(ct)} g; m(dung dịch) = ${so(m)} + ${so(w)} = ${so(dd)} g; C% = ${so(ct)}/${so(dd)}·100% ${xi(ct/dd*100,1)}%.`}}]
});
TA(4,{t5:['VD',r=>{const [V,c]=r.pick([[100,.5],[250,.4],[500,.1],[100,.2],[200,.1]]),n=V*c/1e3;return{d:`${TT5} Từ tinh thể này, nước cất và các dụng cụ cần thiết (cân, cốc thuỷ tinh, đũa thuỷ tinh, ống đong), hãy pha ${V} mL dung dịch CuSO4 ${so(c)} M.`,p:[
  ['Tính khối lượng tinh thể cần dùng.',[[`n(CuSO4) = ${so(V/1e3)}·${so(c)} = ${so(n)} mol`,.25],[`m = ${so(n)}·250 = ${so(250*n)} g`,.25]]],
  ['Nêu các bước pha chế.',[[`Cân ${so(250*n)} g tinh thể cho vào cốc, thêm một ít nước cất, khuấy cho tan hết`,.25],[`Rót dung dịch vào ống đong, thêm nước cất đến vạch ${V} mL rồi khuấy đều`,.25]]]]}}]});

/* ---- Mưa acid ---- */
CH(10,{mua:['TH',[
  ['Khí nào sau đây trong khí thải nhà máy là nguyên nhân chính gây ra mưa acid?','SO2.',['O2.','N2.','CO.'],'SO2 tan trong nước mưa và bị oxi hoá tạo thành acid; NO2 cũng có tác dụng tương tự.'],
  ['Biện pháp nào sau đây giúp hạn chế mưa acid?','Xử lí khí SO2 trong khí thải trước khi thải ra môi trường.',['Tăng cường sử dụng than đá có nhiều sulfur.','Xây ống khói nhà máy cao hơn.','Thải trực tiếp khí thải vào ban đêm.'],'Phải giảm lượng SO2, NO2 thải ra; ống khói cao chỉ đưa khí thải đi xa hơn.'],
  ['Để loại bỏ khí SO2 trong khí thải nhà máy, có thể dẫn khí thải qua','sữa vôi Ca(OH)2.',['dung dịch HCl.','dung dịch NaCl.','dung dịch H2SO4 loãng.'],'SO2 là oxide acid nên tác dụng với base: SO2 + Ca(OH)2 -> CaSO3 + H2O.'],
  ['Mưa acid làm hư hại các tượng đài bằng đá vôi vì trong nước mưa có acid tác dụng với','CaCO3.',['CaCl2.','CaSO4.','NaCl.'],'Ví dụ: CaCO3 + H2SO4 -> CaSO4 + H2O + CO2.']]]});
BT(10,{muas:['VDC',r=>{const m=r.pick([1,2,5,10]),p=r.pick([.5,1,1.5,2]),h=r.pick([100,90,80]),S=m*1e3*p/100,a=S*2;return h===100?{d:`Một lò hơi đốt cháy hoàn toàn ${m} tấn than đá chứa ${so(p)}% sulfur về khối lượng, toàn bộ sulfur chuyển thành khí SO2 theo phản ứng: S + O2 ->{t°} SO2.`,h:'khối lượng khí SO2 sinh ra',a,u:'kg',w:[S,a*2,a*1.5],s:`m(S) = ${so(m*1e3)}·${so(p)}% = ${so(S)} kg; cứ 32 g S tạo 64 g SO2 nên m(SO2) = ${so(S)}·64/32 = ${so(a)} kg.`}:{d:`Khí thải của một nhà máy chứa ${so(a)} kg SO2. Người ta dùng bột CaO để xử lí theo phản ứng: SO2 + CaO -> CaSO3, loại bỏ được ${h}% lượng SO2.`,h:'khối lượng CaO đã phản ứng',a:a*h/100*56/64,tr:1,u:'kg',w:[a*56/64,a*h/100,a*h/100*64/56],s:`m(SO2 phản ứng) = ${so(a)}·${h}% = ${so(a*h/100)} kg; cứ 64 g SO2 phản ứng với 56 g CaO nên m(CaO) = ${so(a*h/100)}·56/64 ${xi(a*h/100*56/64,1)} kg.`}}]});
TA(10,{t5:['VD',r=>{const m=r.pick([1,2,5]),p=r.pick([1,2,.8]),S=m*1e3*p/100;return{d:'Than đá chứa một lượng nhỏ sulfur. Khi đốt than, sulfur cháy tạo ra khí SO2, là một nguyên nhân gây mưa acid.',p:[
  ['Viết phương trình hoá học của phản ứng đốt cháy sulfur và phản ứng của SO2 với nước tạo thành H2SO3.',[['S + O2 ->{t°} SO2',.25],['SO2 + H2O -> H2SO3',.25]]],
  [`Tính khối lượng khí SO2 sinh ra khi đốt cháy hoàn toàn ${m} tấn than chứa ${so(p)}% sulfur về khối lượng.`,[[`m(S) = ${so(S)} kg nên m(SO2) = ${so(S)}·64/32 = ${so(2*S)} kg`,.25]]],
  ['Nêu một biện pháp làm giảm lượng SO2 thải ra môi trường.',[['Xử lí khí thải bằng sữa vôi, hoặc dùng than ít sulfur, hoặc thay than bằng năng lượng sạch',.25]]]]}}]});
}
