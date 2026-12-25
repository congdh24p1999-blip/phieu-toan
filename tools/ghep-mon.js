/* Phần chung để ghép trang của một môn khác Toán từ bộ máy của trang Toán (dùng trong ghep-ly.js, ghep-hoa.js, ghep-khtn.js).
   core1.js, core2.js: giữ hàm dùng chung, bỏ các lệnh đăng kí dạng Toán 8.
   ghepMon({ma, thuMuc, lop, nen, cuoi, trang, ten, moTa, dai, MON}):
     ma: chữ đặt tên file core-<ma>.js; thuMuc: thư mục trong src/; lop: thứ tự ghép file dạng câu theo lớp; nen, cuoi: file ghép trước, sau các file dạng câu;
     trang: tên file html; ten: tên môn; moTa: thẻ description; dai: chữ chỉ lớp ("6 – 12"); nutLop: các lớp hiện ở ô chọn; MON: khai báo MON_HOC (xem mx.js; phamVi: dòng phạm vi bài học theo lớp đang chọn);
     riêng trang ghép nhiều phân môn (ghep-khtn.js): core (hàm tự ghép phần lõi), oPhamVi, giaoDien (ô chọn phạm vi, file giao diện riêng) */
const fs=require('fs'),path=require('path');
const SRC=path.join(__dirname,'../src'),rd=f=>fs.readFileSync(path.join(SRC,f),'utf8');
let acorn;for(const p of ['acorn','/opt/npm-tools/node_modules/acorn'])try{acorn=require(p);break}catch(e){}
if(!acorn)throw new Error('ghep-mon: cần gói acorn');
const REG=new Set(['NLC','DS','TLN','TL','reg']);
function boDang(js){
  let out='',i=0;
  for(const n of acorn.parse(js,{ecmaVersion:2022}).body)
    if(n.type==='ExpressionStatement'&&n.expression.type==='CallExpression'&&REG.has(n.expression.callee.name)){out+=js.slice(i,n.start);i=n.end}
  return out+js.slice(i);
}
/* ghi mon/<mã>.js đã nén (tên hàm, hằng ở cấp ngoài cùng giữ nguyên) */
let esbuild;for(const p of ['esbuild','/opt/npm-tools/node_modules/esbuild'])try{esbuild=require(p);break}catch(e){}
function ghiMon(ma,ten,js){
  const D=path.join(__dirname,'../mon');fs.mkdirSync(D,{recursive:true});
  const out=esbuild?esbuild.transformSync(js,{minify:true,legalComments:'none',charset:'utf8',target:'es2020'}).code:js;
  fs.writeFileSync(path.join(D,ma+'.js'),`/*! © 2026 ${ten} – bảo lưu mọi quyền. Không sao chép, phát hành lại khi chưa được đồng ý. */\n`+out);
  console.log(`mon/${ma}.js:`,js.length,'→',out.length,'kí tự');
}
module.exports=function ghepMon(o){
  const ds=(tm,ma,g)=>fs.readdirSync(path.join(SRC,tm)).filter(f=>new RegExp(`^${ma}${g}[a-z]\\.js$`).test(f)).sort(); /* các file dạng câu của một lớp */
  const core=o.core?o.core({rd,ds,boDang,acorn}):[boDang(rd('core1.js')),boDang(rd('core2.js')),rd('mon-nen.js'),...o.nen.map(f=>rd(o.thuMuc+'/'+f)),...o.lop.flatMap(g=>ds(o.thuMuc,o.ma,g)).map(f=>rd(o.thuMuc+'/'+f)),rd('core3.js'),rd('mon-pham-vi.js'),rd('mon-tot-nghiep.js'),...o.cuoi.map(f=>rd(o.thuMuc+'/'+f)),rd('core9ws.js'),o.chuong,rd('figtidy.js')].join('\n');
  fs.writeFileSync(path.join(SRC,`core-${o.ma}.js`),core);
  const pv=o.oPhamVi||`<span class="lbl" id="pvLbl">Phạm vi bài</span>
        <div class="pvbox"><label for="pvA">Từ</label><select id="pvA"></select><label for="pvB">đến</label><select id="pvB"></select></div>
        <button type="button" class="linkbtn" id="pvMac" hidden>Về phạm vi mặc định của kì</button>`;
  ghiMon(o.ma,`Xưởng đề ${o.ten}`,[core,o.MON,`MON_HOC.oPhamVi=${JSON.stringify(pv)};`,...(o.giaoDien||[]).map(rd)].join('\n'));
  const n={},vm=require('vm'),c={console};vm.createContext(c);vm.runInContext(core+'\n;this.T=T;',c);let t=0;for(const k in c.T)t+=n[k]=Object.keys(c.T[k]).length;console.log(`trang ${o.ten}:`,t,'dạng câu',JSON.stringify(n));
  return o;
};
module.exports.ghiMon=ghiMon;
