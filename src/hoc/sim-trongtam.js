/* Trọng tâm: dời đỉnh A, ba trung tuyến vẫn đồng quy và GA = 2/3 AM */
{
moPhong({a:2,x:9,dap:[[5,9],[5,6],[-1,6]],oa:v=>simSo(v,0),ox:v=>v+' cm',
  ve(p,h){const u=22,B=[65,340],C=[285,340],A=[65+p*u,340-h*u],k=(P,Q)=>[(P[0]+Q[0])/2,(P[1]+Q[1])/2],M=k(B,C),N=k(C,A),P=k(A,B),G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3],f=z=>z.map(v=>v.toFixed(1)).join(' '),am=Math.hypot(p-5,h),d=v=>Number.isInteger(+(v*100).toFixed(6))?'= '+simSo(v,2):'≈ '+simSo(v,2);
    return{svg:`<path class="t" d="M${f(A)}L${f(B)}L${f(C)}Z"/><path class="p" stroke-dasharray="6 5" d="M${f(B)}L${f(N)}M${f(C)}L${f(P)}"/><path class="c" d="M${f(A)}L${f(G)}"/><path class="d" d="M${f(G)}L${f(M)}"/>`+simCham(...A,'A','var(--ink)')+simCham(...B,'B','var(--ink)',-6,24)+simCham(...C,'C','var(--ink)',6,24)+simCham(...M,'M','var(--ink)',0,24)+simCham(...N,'N','var(--ink)',15,0)+simCham(...P,'P','var(--ink)',-15,0)+simCham(...G,'G','var(--pen)',17,20),
      chu:`AM ${d(am)} cm; GA ${d(am*2/3)} cm; GM ${d(am/3)} cm.<br>GA : AM = <b>2/3</b>, GM : AM = <b>1/3</b>, dù A ở đâu.<br>Ba đường trung tuyến luôn gặp nhau tại G, bên trong tam giác.`}},
  tt:[['Dời A để tam giác cân tại A. Trung tuyến AM có gì đặc biệt?',p=>p===5],['Tạo tam giác có AM = 6 cm. Đọc GA và GM.',(p,h)=>Math.abs(Math.hypot(p-5,h)-6)<1e-9],['Kéo A để góc B tù. G có ra ngoài tam giác không?',p=>p<0]]});
}
