/* Bài học: Toán 6, Bài 33. Điểm nằm giữa hai điểm. Tia. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const T=(ten,P,o={})=>phang(ten,{...P,p:[0,-.35],q:[0,.45]},{noi:['xy'],tia:['x','y'],an:['p','q',...(o.an||[])],w:300,lech:Object.fromEntries(Object.keys(P).map(k=>[k,[0,-15]])),...(o.x||{})});
module.exports=bai({
  mon:'toan',lop:6,bai:33,ch:8,
  moTa:'Điểm nằm giữa hai điểm, cùng phía, khác phía, tia, hai tia đối nhau và trùng nhau; có hình vẽ và câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra điểm nằm giữa hai điểm.','Đọc đúng tên tia, nhận ra hai tia đối nhau, trùng nhau.','Đếm được số tia, số cặp tia đối nhau.'],
  lyThuyet:[
    {t:'Điểm nằm giữa hai điểm',
     h:`${T('Ba điểm A, B, C thẳng hàng, B nằm giữa A và C',{x:[0,0],A:[.7,0],B:[1.8,0],C:[3.3,0],y:[4,0]},{an:['x','y']})}
        <p>Trong ba điểm thẳng hàng có <b>một và chỉ một</b> điểm nằm giữa hai điểm còn lại. Ở hình trên:</p><ul><li>$B$ nằm giữa $A$ và $C$.</li><li>$B$ và $C$ nằm <b>cùng phía</b> đối với $A$.</li><li>$A$ và $C$ nằm <b>khác phía</b> đối với $B$.</li></ul>`,
     saiHay:'Nói “điểm nằm giữa” cho ba điểm không thẳng hàng. Chỉ dùng khi ba điểm thẳng hàng.',
     hoi:{q:'$M$ nằm giữa $N$ và $P$. Khẳng định nào sai?',o:['$N$, $P$ khác phía đối với $M$','$M$, $P$ cùng phía đối với $N$','$M$, $N$ cùng phía đối với $P$','$M$, $N$, $P$ không thẳng hàng'],d:3,g:'Có điểm nằm giữa thì ba điểm phải thẳng hàng.'}},
    {t:'Tia và hai tia đối nhau',
     h:`${T('Điểm O trên đường thẳng xy tạo hai tia đối nhau Ox và Oy',{x:[0,0],O:[2,0],y:[4,0]})}
        <p>Điểm $O$ trên đường thẳng $xy$ chia đường thẳng thành hai phần. Mỗi phần cùng với điểm $O$ là một <b>tia gốc $O$</b>. Hai tia $Ox$, $Oy$ là hai tia <b>đối nhau</b>: chung gốc và tạo thành đường thẳng.</p><p>Tên tia luôn viết <b>gốc trước</b>.</p>`,
     hoi:{q:'$O$ nằm giữa $A$ và $B$. Hai tia đối nhau là',o:['$AO$ và $AB$','$OA$ và $OB$','$AB$ và $BA$','$AO$ và $OB$'],d:1,g:'Chung gốc $O$ và tạo thành đường thẳng $AB$.'}},
    {t:'Hai tia trùng nhau',
     h:`${T('Tia Ax đi qua B và C',{A:[0,0],B:[1.4,0],C:[2.8,0],x:[4,0]},{x:{noi:['Ax']}})}
        <p>$B$, $C$ cùng nằm trên tia $Ax$ (khác $A$) thì các tia $Ax$, $AB$, $AC$ <b>trùng nhau</b>.</p>`,
     saiHay:'Tia $AB$ và tia $BA$ là hai tia <b>khác nhau</b>: gốc khác nhau, hướng ngược nhau. Chúng cũng không đối nhau vì không chung gốc.',
     hoi:{q:'$B$ nằm giữa $A$ và $C$. Tia trùng với tia $CB$ là',o:['tia $CA$','tia $BC$','tia $AC$','tia $BA$'],d:0,g:'Chung gốc $C$, $A$ và $B$ cùng phía đối với $C$.'}},
  ],
  nhoNhanh:[['Ba điểm thẳng hàng','Đúng một điểm nằm giữa'],['Tia','Viết gốc trước'],['Đối nhau','Chung gốc, tạo thành đường thẳng'],['Mỗi điểm trên $xy$','Gốc của 2 tia đối nhau']],
  dang:[
    {t:'Điểm nằm giữa, cùng phía, khác phía',ids:['m6g-33-order','m6g-33-mid','ds6x-32-line','ds6g-33-four'],
     nhan:'Cho thứ tự các điểm trên đường thẳng, hỏi điểm nào nằm giữa.',
     cach:['Vẽ đường thẳng, đặt các điểm đúng thứ tự.','Đọc điểm ở giữa từ hình.'],
     vd:{de:'Bốn điểm $M$, $K$, $H$, $N$ nằm trên đường thẳng theo thứ tự đó. Kể các điểm nằm giữa $M$ và $N$; điểm nào nằm giữa $K$ và $N$?',giai:['Giữa $M$ và $N$ có $K$, $H$.','Giữa $K$ và $N$ chỉ có $H$.']},
     sai:'Xếp điểm theo bảng chữ cái, không theo thứ tự đề cho.'},
    {t:'Tia đối nhau, trùng nhau',ids:['k6-33-ray','m6g-33-opp','m6l-33-opp','m6l-33-same','ds6l-33-ray'],
     nhan:'Hỏi hai tia nào đối nhau, tia nào trùng với tia đã cho.',
     cach:['Hai tia phải <b>chung gốc</b>, không chung thì loại ngay.','Hai đầu khác phía đối với gốc: đối nhau. Cùng phía: trùng nhau.'],
     vd:{de:'$P$ nằm giữa $Q$ và $R$. Tìm tia đối của tia $PQ$ và tia trùng với tia $QP$.',giai:['Gốc $P$: $Q$, $R$ khác phía nên tia đối của $PQ$ là $PR$.','Gốc $Q$: $P$, $R$ cùng phía nên tia trùng với $QP$ là $QR$.']},
     sai:'Chọn $QP$ và $RP$ là hai tia đối nhau dù khác gốc.'},
    {t:'Đếm tia, đếm đường thẳng',ids:['t6x-33-rays','t6g-33-rays','t6l-33-rays','t6n4-33-lines'],
     nhan:'Trên đường thẳng $xy$ lấy $n$ điểm, hỏi số tia, số cặp tia đối nhau.',
     cach:['Mỗi điểm là gốc của 2 tia: có $2*n$ tia.','Mỗi điểm cho 1 cặp tia đối nhau: có $n$ cặp.','Đếm đường thẳng qua các cặp điểm: dùng $n*(n - 1) : 2$, chỉnh lại nếu có nhiều điểm thẳng hàng.'],
     vd:{de:'Trên đường thẳng $xy$ lấy 4 điểm. Có bao nhiêu tia, bao nhiêu cặp tia đối nhau?',giai:['Số tia: $4*2 = 8$.','Số cặp tia đối nhau: 4.']},
     sai:'Đếm cả $AB$ và $AC$ là hai tia khi $B$, $C$ cùng phía đối với $A$. Đó là một tia.'},
  ],
  giai:{'m6g-33-order':['*'],'m6g-33-mid':['*','=>'],'k6-33-ray':['*','=>'],'m6g-33-opp':['*'],'m6l-33-opp':['*','=>'],'m6l-33-same':['*'],'t6x-33-rays':['*'],'t6g-33-rays':['*'],'t6l-33-rays':['*'],'t6n4-33-lines':['*']},
  tuLuyen:{so:8,nlc:5,ds:1,tln:2},
});
