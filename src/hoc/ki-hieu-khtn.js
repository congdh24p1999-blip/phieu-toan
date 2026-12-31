/* Kí hiệu khi viết bài học Khoa học tự nhiên 6 – 9. module.exports=bai(số bài, {…}, lớp).
   Phân môn của bài (Lí, Hoá, Sinh) lấy theo KH_PM, giống khPM ở src/khtn/khtn-nen.js; mỗi phân môn viết theo kí hiệu của môn đó:
     Lí: ki-hieu-ly.js ($v = [s|t]$); Hoá: ki-hieu-hoa.js (H2SO4, ->, $m = n*M$); Sinh: ki-hieu-sinh.js (CO2, F1, $[A|2]$).
   Hình lấy từ bộ vẽ của phân môn: hinh:'@hinhLuc([...])'. y([[tên, nội dung], …]) bảng hai cột; bang(đầu cột, hàng) bảng có tiêu đề; giua(…) dòng công thức đứng riêng. */
const DOI={ly:require('./ki-hieu-ly.js').bai,hoa:require('./ki-hieu-hoa.js').bai,sinh:require('./ki-hieu-sinh.js').bai},{giua,bang,y}=require('./ki-hieu-sinh.js');
const KH_PM=(g,l)=>g===6?(l<=8||l>=40?'ly':l<=17?'hoa':'sinh'):g===7?(l===1?'ly':l<=7?'hoa':l<=20?'ly':'sinh'):g===8?(l<=12?'hoa':l<=29?'ly':'sinh'):l<=17?'ly':l<=35?'hoa':'sinh';
module.exports={giua,bang,y,KH_PM,bai:(n,o,lop)=>{const pm=KH_PM(lop,n);return{...DOI[pm](n,o,lop),mon:'khtn',pm}}};
