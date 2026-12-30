/* Bài học: Toán 6, Bài 13. Tập hợp các số nguyên. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{trucDiem}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:13,ch:3,
  moTa:'Số nguyên âm trong thực tế, tập hợp ℤ, trục số, so sánh hai số nguyên; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Dùng được số nguyên âm để ghi các đại lượng dưới mốc 0.','Biểu diễn được số nguyên trên trục số.','So sánh được hai số nguyên.'],
  lyThuyet:[
    {t:'Số nguyên âm',
     h:`<p>Các số $-1$; $-2$; $-3$; … là <b>số nguyên âm</b>, dùng để chỉ lượng ở phía dưới mốc 0:</p><ul><li>3 °C dưới 0 °C viết là $-3$ °C.</li><li>Độ sâu 50 m dưới mực nước biển: độ cao $-50$ m.</li><li>Nợ 200 nghìn đồng: có $-200$ nghìn đồng.</li></ul>
        <p>ℤ = {…; −3; −2; −1; 0; 1; 2; 3; …} là <b>tập hợp các số nguyên</b>. Số 0 không là số nguyên âm, cũng không là số nguyên dương.</p>`,
     hoi:{q:'Khẳng định nào sai?',o:['$-5$ ∈ ℤ','$0$ ∈ ℤ','$-5$ ∈ ℕ','$7$ ∈ ℤ'],d:2,g:'ℕ chỉ gồm 0; 1; 2; 3; … nên $-5$ ∉ ℕ.'}},
    {t:'Trục số',
     h:`<p>Trên trục số nằm ngang, chiều dương từ trái sang phải: số nguyên dương nằm bên phải gốc $O$, số nguyên âm nằm bên trái.</p>
        ${trucDiem('Trục số có các điểm −3 và 2',-5,5,[[-3,'M'],[2,'N']])}
        <p>Hai số cách đều gốc $O$, ở hai phía của $O$ là hai số <b>đối nhau</b>: 4 và $-4$.</p>`,
     saiHay:'Từ $-5$ đi sang trái 2 đơn vị được $-3$. Sang trái là nhỏ đi: $-7$.',
     hoi:{q:'Điểm cách gốc $O$ 6 đơn vị về bên trái biểu diễn số',o:['6','$-6$','0','$-7$'],d:1,g:'Bên trái gốc $O$ là số nguyên âm.'}},
    {t:'So sánh hai số nguyên',
     h:`<p>Trên trục số nằm ngang, điểm $a$ ở bên trái điểm $b$ thì $a < b$. Từ đó:</p><ul><li>Số nguyên âm < 0 < số nguyên dương.</li><li>Hai số nguyên âm: bỏ dấu “−” đi, số nào <b>lớn hơn</b> thì số âm đó <b>nhỏ hơn</b>. Vì $17 > 9$ nên $-17 < -9$.</li></ul>`,
     saiHay:'$-17 > -9$ vì $17 > 9$. Hãy nghĩ tới nhiệt độ: $-17$ °C lạnh hơn $-9$ °C.',
     hoi:{q:'Số nào lớn nhất?',o:['$-100$','$-2$','$-15$','$-3$'],d:1,g:'$-100 < -15 < -3 < -2$.'}},
  ],
  nhoNhanh:[['ℤ','Nguyên âm, 0, nguyên dương'],['Dưới mốc 0','Ghi bằng số âm'],['Trục số','Càng sang trái càng nhỏ'],['Hai số âm','Phần số lớn hơn thì nhỏ hơn']],
  dang:[
    {t:'Số nguyên trong thực tế',ids:['k6-13-real','m6f-13-sea','t6x-13-real'],
     nhan:'Nhiệt độ dưới 0, độ sâu, tiền nợ, năm trước Công nguyên.',
     cach:['Xác định mốc 0.','Trên mốc thì dương, dưới mốc thì âm.'],
     vd:{de:'Viết số nguyên chỉ: lãi 5 triệu đồng; lỗ 3 triệu đồng; độ sâu 120 m dưới mực nước biển.',giai:['Lãi 5 triệu: $5$ (triệu đồng).','Lỗ 3 triệu: $-3$ (triệu đồng).','Độ sâu 120 m: $-120$ m.']},
     sai:'Viết độ cao của tàu ngầm ở độ sâu 120 m là 120 m.'},
    {t:'So sánh, trục số, số đối',ids:['k6-13-cmp','m6f-13-axis','m6f-13-cmp2','ds6-13-int','ds6r-13-cmp'],
     nhan:'Sắp xếp các số nguyên, hỏi số lớn nhất, nhỏ nhất, hỏi điểm trên trục số.',
     cach:['Tách nhóm số âm và số không âm.','So các số âm: phần số càng lớn thì càng nhỏ.','Trên trục số: sang phải thì cộng, sang trái thì trừ.'],
     vd:{de:'Sắp xếp theo thứ tự tăng dần: 4; $-11$; 0; $-6$; 9.',giai:['Số âm: $-11 < -6$.','Số không âm: $0 < 4 < 9$.','Thứ tự: $-11$; $-6$; 0; 4; 9.']},
     sai:'Xếp $-6$ trước $-11$.'},
    {t:'Đếm và tính tổng các số nguyên trong khoảng',ids:['k6-13-opp','t6x-13-count','t6f-13-sum','ds6f-13-set'],
     nhan:'Cho $a < x ≤ b$ với $a$ là số âm, hỏi có bao nhiêu số nguyên $x$, tổng của chúng; hỏi số đối.',
     cach:['Tìm số nguyên nhỏ nhất và lớn nhất được lấy.','Đếm: các số âm + số 0 + các số dương.','Tính tổng: ghép các cặp số đối nhau, tổng mỗi cặp bằng 0.'],
     vd:{de:'Tính tổng các số nguyên $x$ thoả mãn $-4 < x < 7$.',giai:['$x$ nhận các giá trị $-3$; $-2$; …; 6.','Các cặp $-3$ và 3, $-2$ và 2, $-1$ và 1 có tổng bằng 0.','Còn lại $4 + 5 + 6 = 15$.']},
     sai:'Đếm quên số 0.'},
  ],
  giai:{'k6-13-real':['*','=>'],'m6f-13-sea':['*','=>'],'t6x-13-real':['*'],'k6-13-cmp':['*','=>'],'m6f-13-axis':['Đi sang phải thì cộng, đi sang trái thì trừ.','*'],'m6f-13-cmp2':['*','=>'],'k6-13-opp':['*'],'t6x-13-count':['*'],'t6f-13-sum':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
