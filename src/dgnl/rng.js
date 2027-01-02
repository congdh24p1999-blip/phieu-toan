/* Bộ sinh số ngẫu nhiên có hạt giống, lấy nguyên từ core1.js để cùng mã cho cùng đề */
const fs=require('fs'),path=require('path'),vm=require('vm');
const s=fs.readFileSync(path.join(__dirname,'../core1.js'),'utf8'),i=s.indexOf('const MINUS');
module.exports={RNG:vm.runInThisContext('(()=>{'+s.slice(0,i)+';return RNG})()')};
