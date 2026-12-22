import * as THREE from 'three';

// ===== NỘI DUNG: [tên, thông tin, câu hỏi, 4 đáp án, đáp án đúng (0-3), gợi ý, x, y, z, khoảng cách] =====
const P = {
np:['Tâm nhĩ phải','Nhận máu nghèo O₂ từ tĩnh mạch chủ trên và dưới rồi đẩy xuống tâm thất phải. Thành mỏng.','Máu vào tâm nhĩ phải đến từ đâu?',['Phổi','Tĩnh mạch chủ','Động mạch chủ','Tâm thất trái'],1,'Máu này vừa đi nuôi cơ thể về.',-.6,.35,0,5],
tp:['Tâm thất phải','Bơm máu nghèo O₂ vào động mạch phổi để lên phổi trao đổi khí.','Tâm thất phải bơm máu đến đâu?',['Toàn cơ thể','Tâm nhĩ trái','Phổi','Não'],2,'Máu này đang cần nhận thêm O₂.',-.25,-.45,.2,5],
nt:['Tâm nhĩ trái','Nhận máu giàu O₂ từ các tĩnh mạch phổi rồi đẩy xuống tâm thất trái.','Mạch nào đổ máu vào tâm nhĩ trái?',['Tĩnh mạch phổi','Động mạch phổi','Tĩnh mạch chủ','Động mạch vành'],0,'Mạch đưa máu từ phổi VỀ tim.',.5,.5,-.3,5],
tt:['Tâm thất trái','Thành cơ dày nhất, bơm máu giàu O₂ vào động mạch chủ đi khắp cơ thể.','Vì sao thành tâm thất trái dày nhất?',['Chứa nhiều máu nghèo O₂','Nằm thấp nhất','Phải lọc máu','Phải tạo áp lực lớn đẩy máu đi xa'],3,'So sánh quãng đường máu đi từ hai tâm thất.',.35,-.5,0,5],
van:['Van tim','Van nhĩ – thất và van động mạch giúp máu chỉ chảy một chiều.','Nếu van tim đóng không kín thì sao?',['Máu chảy ngược một phần','Máu đổi nhóm','Tim ngừng tạo máu','Phổi ngừng thở'],0,'Nhiệm vụ của van là giữ chiều chảy.',0,.1,0,4],
mv:['Mạch vành','Hệ mạch chạy trên bề mặt tim, cấp O₂ và chất dinh dưỡng cho chính cơ tim.','Tắc mạch vành gây nguy hiểm gì?',['Phổi xẹp','Cơ tim thiếu O₂','Mất hồng cầu','Van biến mất'],1,'Mạch này nuôi cơ quan nào?',0,-.4,.6,4.5],
dm:['Động mạch','Dẫn máu từ tim đi. Thành dày, đàn hồi, chịu áp lực cao. Giơ ✌️ để xem lát cắt.','Đặc điểm đúng của động mạch?',['Thành một lớp tế bào','Dẫn máu về tim','Thành dày, đàn hồi','Áp lực thấp nhất'],2,'Máu vừa được tim bơm mạnh ra.',.2,.5,0,11],
tm:['Tĩnh mạch','Dẫn máu về tim. Thành mỏng hơn, lòng rộng; nhiều tĩnh mạch chân tay có van.','Van trong tĩnh mạch chân giúp gì?',['Tăng nhịp tim','Lọc vi khuẩn','Trao đổi khí','Ngăn máu chảy ngược xuống'],3,'Máu phải đi ngược trọng lực.',-.6,0,0,11],
mm:['Mao mạch','Thành chỉ một lớp tế bào, máu chảy chậm: nơi trao đổi khí và chất với tế bào.','Vì sao mao mạch hợp để trao đổi chất?',['Thành rất mỏng, máu chảy chậm','Thành rất dày','Máu chảy nhanh nhất','Có nhiều van lớn'],0,'Trao đổi cần quãng ngắn và đủ thời gian.',0,-3,-.4,6],
nho:['Vòng tuần hoàn nhỏ','Thất phải → động mạch phổi → mao mạch phổi → tĩnh mạch phổi → nhĩ trái.','Sau khi qua phổi, máu thay đổi thế nào?',['Mất hồng cầu','Nhận O₂, thải CO₂','Nhận CO₂, thải O₂','Thành huyết tương'],1,'Nhớ lại sự trao đổi khí ở phế nang.',0,.7,0,11],
lon:['Vòng tuần hoàn lớn','Thất trái → động mạch chủ → mao mạch cơ thể → tĩnh mạch chủ → nhĩ phải.','Vòng tuần hoàn lớn bắt đầu từ đâu?',['Nhĩ phải','Thất phải','Thất trái','Nhĩ trái'],2,'Buồng tim có thành dày nhất.',0,0,0,14],
hc:['Hồng cầu','Hình đĩa lõm hai mặt, không nhân, chứa hemoglobin vận chuyển O₂ và CO₂.','Hình lõm hai mặt giúp hồng cầu?',['Diệt khuẩn','Đông máu','Tạo kháng thể','Tăng diện tích trao đổi khí'],3,'Nghĩ về diện tích bề mặt.',-1.8,.7,0,5],
bc:['Bạch cầu','Có nhân, bảo vệ cơ thể bằng thực bào và tạo kháng thể.','Chức năng chính của bạch cầu?',['Bảo vệ cơ thể','Chở O₂','Đông máu','Tiêu hóa mỡ'],0,'Khi nhiễm trùng, số lượng tế bào này tăng.',1.7,.8,0,5],
tc:['Tiểu cầu','Mảnh tế bào nhỏ, giúp hình thành cục máu đông bịt vết thương.','Thiếu tiểu cầu thì dễ?',['Khó thở','Chảy máu lâu cầm','Sốt cao','Mù màu'],1,'Liên hệ khi bị đứt tay.',-.8,-1.3,0,4.5],
ht:['Huyết tương','Phần lỏng, khoảng 55% thể tích máu, chủ yếu là nước; vận chuyển chất dinh dưỡng, hormone, chất thải.','Thành phần chủ yếu của huyết tương?',['Hemoglobin','Lipid','Nước','Muối khoáng'],2,'Nó là dung môi hòa tan các chất.',0,0,0,9],
esd:['Phổi, không khí và tim mạch','Ô nhiễm không khí liên quan đến bệnh tim mạch. Bụi mịn đi vào qua phổi và ảnh hưởng cả hệ tuần hoàn.','Ngày chỉ số bụi mịn cao, em nên làm gì?',['Chạy bộ cạnh đường lớn','Đốt rác ở sân','Không cần quan tâm','Hạn chế vận động ngoài trời, đeo khẩu trang lọc bụi mịn'],3,'Chọn cách giảm lượng bụi hít vào.',0,.6,0,11]};
const S=[['Tim',['np','tp','nt','tt','van','mv']],['Hệ mạch',['dm','tm','mm']],['Hai vòng tuần hoàn',['nho','lon']],['Máu',['hc','bc','tc','ht']],['Sức khỏe và môi trường',['esd']]];

// ===== CẢNH 3D =====
const $=id=>document.getElementById(id), V=(x,y,z)=>new THREE.Vector3(x,y,z), rnd=(a=1)=>(Math.random()-.5)*a;
const canvas=$('c'), ren=new THREE.WebGLRenderer({canvas,antialias:true}), scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(40,1,.1,100);
ren.setPixelRatio(Math.min(devicePixelRatio,2));
scene.add(new THREE.HemisphereLight(0xcfe4ff,0x30101a,1.6));
const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(3,5,6);scene.add(sun);
const pivot=new THREE.Group(), world=new THREE.Group(), body=new THREE.Group(), cells=new THREE.Group(), cuts=new THREE.Group();
scene.add(pivot);pivot.add(world);world.add(body,cells,cuts);
const meshes=[];
function add(part,geo,color,pos=[0,0,0],g=body,op=1){
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,roughness:.42,transparent:true,opacity:op,side:THREE.DoubleSide}));
  m.position.set(...pos);m.userData={part,op};g.add(m);meshes.push(m);return m;
}
const curve=a=>new THREE.CatmullRomCurve3(a.map(p=>V(...p)));
const tube=(part,pts,r,c,g)=>add(part,new THREE.TubeGeometry(curve(pts),64,r,14),c,[0,0,0],g);
// khối cơ quan: thuôn về đỉnh, bề mặt có thớ
function organ(part,[sx,sy,sz],taper,color,pos,rz=0,op=1){
  const g=new THREE.SphereGeometry(1,72,56),a=g.attributes.position,v=V(0,0,0);
  for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);
    const t=(1-v.y)/2,k=1-taper*t*t,n=1+.035*Math.sin(v.x*7+v.y*5)*Math.sin(v.z*6)+.012*Math.sin((v.y*2+v.x)*22);
    a.setXYZ(i,v.x*sx*k*n,v.y*sy*n,v.z*sz*k*n);}
  g.computeVertexNormals();const m=add(part,g,color,pos,body,op);m.rotation.z=rz;return m;
}
const RED=0xd6344c,BLUE=0x3567d6;
organ('np',[.5,.6,.48],.15,BLUE,[-.6,.35,0],-.2);
organ('nt',[.5,.45,.42],.15,RED,[.5,.5,-.3],.2);
organ('tp',[.62,.85,.55],.55,0x5b55b8,[-.25,-.45,.2],.4);
organ('tt',[.66,1.05,.6],.65,0xa92a40,[.35,-.5,-.08],.4);
// van: vòng + 3 lá van
for(const p of [[-.4,0,.2],[.38,.05,-.1],[-.05,.32,.28],[.1,.32,-.05]]){
  const r=add('van',new THREE.TorusGeometry(.19,.035,10,32),0xffd98a,p);r.rotation.x=1.3;
  for(let i=0;i<3;i++){const l=add('van',new THREE.ConeGeometry(.17,.12,12,3,true,i*2.094,1.9),0xfff0c8,p);l.rotation.x=Math.PI-.27;}
}
// mạch vành và các nhánh
for(const path of [[[0,.35,.55],[.08,-.1,.75],[.3,-.6,.62],[.62,-1.2,.3]],[[0,.35,.55],[-.45,.05,.65],[-.6,-.4,.6],[-.3,-.95,.55]]]){
  tube('mv',path,.035,0xffb03a);
  for(const i of [1,2])for(const s of [-1,1]){const [x,y,z]=path[i];tube('mv',[[x,y,z],[x+s*.18,y-.1,z-.01],[x+s*.3,y-.3,z-.12]],.018,0xffb03a);}
}
// động mạch chủ và nhánh, tĩnh mạch chủ
tube('dm',[[.15,.2,0],[.05,1,0],[.2,1.6,-.1],[.65,1.5,-.35],[.75,.7,-.6],[.45,-1,-.75],[.3,-2.7,-.5]],.17,RED);
for(const [a,b] of [[[.1,1.45,-.05],[-.35,2.7,0]],[[.3,1.62,-.15],[.2,2.75,0]],[[.55,1.57,-.28],[.8,2.7,-.1]]])tube('dm',[a,[(a[0]+b[0])/2,2.15,0],b],.07,RED);
tube('tm',[[-.65,.6,0],[-.7,1.6,-.1],[-.6,2.7,-.1]],.16,BLUE);
tube('tm',[[-.65,.1,-.1],[-.55,-1.3,-.6],[-.35,-2.7,-.5]],.17,BLUE);
// lưới mao mạch trên và dưới
for(const [y,ends] of [[3.05,[[.2,2.7,0],[-.6,2.7,-.1]]],[-3.05,[[.3,-2.7,-.5],[-.35,-2.7,-.5]]]])
  for(let i=0;i<22;i++){const m=[rnd(2),y+rnd(.8),rnd(.8)-.3];
    tube('mm',[ends[0],[m[0]+.3,m[1]+rnd(.3),m[2]],m,[m[0]-.3,m[1]+rnd(.3),m[2]],ends[1]],.014,i%2?0x9b59c8:0xc7507a);}
// tuần hoàn phổi
tube('nho',[[-.2,.1,.4],[0,.75,.45],[.05,1.15,.15]],.18,BLUE);
for(const s of [-1,1]){
  tube('nho',[[.05,1.15,.15],[s,1.05,-.1],[s*2.2,.8,0]],.09,BLUE);
  for(const y of [.25,-.2])tube('nho',[[s*2.2,y,-.1],[s*1.2,y+.15,-.45],[.45,.5,-.4]],.065,RED);
  organ('esd',[.82,1.35,.6],-.25,0xf29cab,[s*2.35,.4,-.1],s*.12,.28);
  tube('esd',[[0,1.6,-.6],[s*.8,1.15,-.55],[s*1.8,.7,-.2]],.07,0xd9e2ee);
  for(let i=0;i<9;i++){const e=[s*(2.3+rnd(.8)),-.6+i*.24,rnd(.6)];tube('esd',[[s*1.8,.7,-.2],[(s*1.8+e[0])/2,(.7+e[1])/2+.15,-.1],e],.018,0xd9e2ee);}
}
tube('esd',[[0,2.5,-.6],[0,2,-.6],[0,1.6,-.6]],.13,0xd9e2ee);
// tế bào máu
const prof=[];for(let i=0;i<=20;i++){const r=i/20;prof.push(new THREE.Vector2(r,Math.sqrt(1-r*r)*(.1+.5*r*r-.3*r**4)));}
const rbc=new THREE.LatheGeometry([...prof,...prof.slice().reverse().map(p=>new THREE.Vector2(p.x,-p.y))],48);
for(const [x,y,z] of [[-1.8,.7,0],[-2.6,-.1,-.5],[-1.3,1.6,-.4],[2.4,-.7,-.3],[.3,1.4,-.6],[1,-1.4,0]]){const m=add('hc',rbc,RED,[x,y,z],cells);m.scale.setScalar(.5);m.rotation.set(1.1+rnd(),0,rnd(2));}
function lumpy(r,d,amp){const g=new THREE.IcosahedronGeometry(r,d),a=g.attributes.position,v=V(0,0,0);
  for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);v.multiplyScalar(1+amp*Math.sin(v.x*17)*Math.sin(v.y*19)*Math.sin(v.z*15));a.setXYZ(i,v.x,v.y,v.z);}
  g.computeVertexNormals();return g;}
add('bc',lumpy(.75,20,.09),0xe8eefc,[1.7,.8,0],cells,.45);
tube('bc',[[1.35,1,0],[1.55,1.2,.15],[1.75,.85,0],[2.05,.95,-.1],[1.9,.55,.1],[1.55,.5,0]],.15,0x7b4bb8,cells);
for(let i=0;i<8;i++){const p=[-.8+rnd(1.4),-1.3+rnd(.8),rnd(.8)];add('tc',lumpy(.17,8,.5),0xffd45c,p,cells).scale.set(1.2,.6,1);}
add('ht',new THREE.CylinderGeometry(2.4,2.4,7,64,1,true),0xf3d36b,[0,0,0],cells,.13).rotation.z=Math.PI/2;
// lát cắt 3 loại mạch (cử chỉ hai ngón)
function ring(part,R,r,len,c,x){const s=new THREE.Shape().absarc(0,0,R,0,Math.PI*2);s.holes.push(new THREE.Path().absarc(0,0,r,0,Math.PI*2,true));
  add(part,new THREE.ExtrudeGeometry(s,{depth:len,bevelEnabled:false,curveSegments:48}),c,[x,0,-len/2],cuts);}
ring('dm',.9,.78,1,0xe7a58d,-2.2);ring('dm',.78,.45,1.4,0xc0394f,-2.2);ring('dm',.45,.38,1.8,0xffc4c4,-2.2);
ring('tm',.9,.8,1,0x8fa8e0,.1);ring('tm',.8,.66,1.4,0x4668b8,.1);ring('tm',.66,.6,1.8,0xc4d4ff,.1);
ring('mm',.32,.28,1.8,0xc98ad8,2);
// dòng máu chảy qua hai vòng tuần hoàn
const loop=new THREE.CatmullRomCurve3([[-.6,.35,0],[-.3,-.6,.3],[0,.75,.45],[1,1.05,-.1],[2.2,.8,0],[2.2,.25,-.1],[.45,.5,-.4],[.35,-.7,0],[.05,1,0],[.65,1.5,-.35],[.45,-1,-.75],[.3,-2.7,-.5],[0,-3.1,-.4],[-.35,-2.7,-.5],[-.55,-1.3,-.6]].map(p=>V(...p)),true);
const flow=Array.from({length:70},(_,i)=>{const m=new THREE.Mesh(rbc,new THREE.MeshBasicMaterial());m.scale.setScalar(.1);body.add(m);return{m,t:i/70};});

// ===== MÔ HÌNH TOÀN THÂN =====
const human=new THREE.Group();world.add(human);human.visible=false;
const bloods=[];
const mat=(c,o=1)=>new THREE.MeshStandardMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o===1});
function put(geo,c,pos=[0,0,0],o=1){const m=new THREE.Mesh(geo,mat(c,o));m.position.set(...pos);human.add(m);return m;}
const skin=(a,b,r)=>{const d=V(...b).sub(V(...a)),m=put(new THREE.CapsuleGeometry(r,d.length(),8,24),0x8fb8ff,V(...a).addScaledVector(d,.5).toArray(),.11);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());};
put(new THREE.SphereGeometry(.65,32,24),0x8fb8ff,[0,3.9,0],.11);
skin([0,2.9,0],[0,3.4,0],.25);skin([0,.2,0],[0,2,0],.95);
for(const s of [-1,1]){skin([s*1.15,2.4,0],[s*1.75,.7,0],.3);skin([s*1.75,.7,0],[s*2.2,-1,0],.22);skin([s*.5,-.6,0],[s*.7,-2.8,0],.42);skin([s*.7,-2.8,0],[s*.8,-5,0],.28);
  put(new THREE.SphereGeometry(1,24,18),0xf29cab,[s*.5,1.75,-.15],.3).scale.set(.38,.7,.3);
  put(new THREE.SphereGeometry(.18,20,14),0xb0553f,[s*.45,.35,-.2]).scale.set(1,1.5,.8);}
put(new THREE.SphereGeometry(.34,32,24),0xc7304a,[.1,1.5,.15]).scale.set(.9,1.15,.8);
// mỗi đường: [điểm đi từ tim..., đến mao mạch]; tĩnh mạch đi ngược lại, lệch sang bên
const heart=[.1,1.5,.2];
function route(pts,r=.055,lung=false){
  const go=curve([heart,...pts]),back=curve([...pts].reverse().slice(1).map(([x,y,z])=>[x-.11,y,z-.08]).reduce((a,p)=>(a.push(p),a),[pts.at(-1)]).concat([[-.05,1.5,.15]]));
  for(const [c,col] of [[go,lung?BLUE:RED],[back,lung?RED:BLUE]])human.add(new THREE.Mesh(new THREE.TubeGeometry(c,80,r,8),mat(col)));
  const end=pts.at(-1);
  for(let i=0;i<8;i++)human.add(new THREE.Mesh(new THREE.TubeGeometry(curve([end,[end[0]+rnd(.5),end[1]+rnd(.5),end[2]+rnd(.3)],[end[0]+rnd(.7),end[1]+rnd(.7),end[2]]]),12,.012,5),mat(0xc98ad8)));
  for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial());human.add(m);bloods.push({m,go,back,lung,t:i/14});}
}
for(const s of [-1,1]){
  route([[0,2.3,.1],[s*.16,3.2,.1],[s*.25,4,.2]],.06);
  route([[0,2.3,.1],[s*1.1,2.35,0],[s*1.75,.75,0],[s*2.2,-1,0],[s*2.3,-1.35,0]]);
  route([[.1,2,-.3],[.05,.2,-.2],[s*.45,-.7,0],[s*.7,-2.8,0],[s*.8,-4.6,0],[s*.85,-5,.2]],.07);
  route([[0,1.9,.25],[s*.55,1.75,0]],.08,true);
}
route([[.1,2,-.3],[.05,.6,-.2],[0,.1,.3]],.05);
function label(t,x,y){const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.font='600 46px sans-serif';g.fillStyle='#fff';g.textAlign='center';g.fillText(t,256,62);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));s.position.set(x,y,.5);s.scale.set(2.4,.45,1);human.add(s);}
[['Não',0,4.75],['Phổi',-1.5,1.9],['Tim',1.45,1.5],['Thận',-1.35,.35],['Ruột',1.3,0],['Tay',-2.9,-1.2],['Chân',1.8,-4.2]].forEach(a=>label(...a));
function fullBody(){sel=null;reset();draw(unlocked());body.visible=cells.visible=cuts.visible=false;human.visible=true;focus.set(0,0,0);dist=15;yaw=pitch=0;
  say('Toàn thân: đỏ là máu giàu O₂, xanh là máu nghèo O₂. Xòe tay lướt lên/xuống để xem, chụm ngón để phóng to.');}
$('full').onclick=fullBody;
const pan=dy=>focus.y=Math.max(-4.5,Math.min(4.2,focus.y+dy));

// ===== ÂM THANH =====
let ac,au;
function sfx(ok){ac??=new AudioContext();ac.resume();
  (ok?[523,659,784,1047]:[220,155]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*(ok?.1:.2);
    o.type=ok?'triangle':'sawtooth';o.frequency.value=f;g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.3);});}
addEventListener('pointerdown',()=>{ac??=new AudioContext();ac.resume();});
function stopSound(){au?.pause();window.speechSynthesis?.cancel();}
// ưu tiên file audio/<mã>.mp3, không có thì dùng giọng đọc của trình duyệt
function readQ(){stopSound();const d=P[sel],a=au=new Audio('audio/'+sel+'.mp3');let used=false;
  const tts=()=>{if(used||a!==au||!quizOn||!window.speechSynthesis)return;used=true;
    const u=new SpeechSynthesisUtterance(d[2]+' '+d[3].map((t,i)=>['A','Bê','Xê','Đê'][i]+'. '+t).join('. '));u.lang='vi-VN';
    const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('vi'));if(v)u.voice=v;speechSynthesis.speak(u);};
  a.onerror=tts;a.play().catch(tts);}

// ===== BÀI HỌC =====
let done=new Set();try{done=new Set(JSON.parse(localStorage.getItem('tuanhoan')||'[]'));}catch{}
let sel=null,quizOn=false,cut=false,dist=14,yaw=0,pitch=0,mode=0,lockUntil=0;const focus=V(0,0,0);
const stageOf=id=>S.findIndex(s=>s[1].includes(id));
const unlocked=()=>{const i=S.findIndex(s=>!s[1].every(p=>done.has(p)));return i<0?S.length-1:i;};
const say=t=>$('msg').textContent=t;
function btn(box,text,fn,cls='',off=false){const b=document.createElement('button');b.textContent=text;b.className=cls;b.disabled=off;b.onclick=fn;$(box).append(b);}
function draw(stage){
  $('stages').innerHTML='<h2>Chặng học</h2>';
  S.forEach((s,i)=>btn('stages',(i>unlocked()?'🔒 ':'')+s[0],()=>{sel=null;reset();draw(i);view(i);},i===stage?'on':'',i>unlocked()));
  $('parts').innerHTML='<h2>Cần khám phá</h2>';
  S[stage][1].forEach(p=>btn('parts',P[p][0],()=>select(p),(done.has(p)?'done ':'')+(p===sel?'on':'')));
}
function view(i){human.visible=false;body.visible=i!==3;cells.visible=i===3;cuts.visible=false;focus.set(0,0,0);dist=i===0?6.5:i===3?9:14;paint();}
function reset(){quizOn=cut=false;stopSound();$('info').innerHTML=$('quiz').innerHTML='';}
function paint(){
  const set=!sel?null:sel==='lon'?['dm','tm','mm']:sel==='ht'?['ht','hc','bc','tc']:[sel];
  const inside=sel==='van'||(cut&&stageOf(sel)===0);
  for(const m of meshes){const{part,op}=m.userData;let o=!set||set.includes(part)?op:op*.1;
    if(inside&&['np','nt','tp','tt'].includes(part))o=.16;
    m.material.opacity=o;m.material.depthWrite=o>.5;}
}
function select(id){
  const st=stageOf(id);
  if(st>unlocked())return say('🔒 Hãy hoàn thành chặng “'+S[unlocked()][0]+'” trước.');
  reset();sel=id;const d=P[id];view(st);focus.set(d[6],d[7],d[8]);dist=d[9];draw(st);
  $('info').innerHTML=`<h2>${d[0]}</h2><p>${d[1]}</p>`;
  btn('info','👍 Em đã hiểu, kiểm tra em',openQuiz);say('Quan sát kỹ, xoay mô hình rồi giơ 👍 để trả lời.');
}
function openQuiz(){
  if(!sel||quizOn)return;quizOn=true;
  $('quiz').innerHTML=`<h2>${P[sel][2]}</h2>`;
  P[sel][3].forEach((t,i)=>btn('quiz','ABCD'[i]+'. '+t,()=>answer(i)));
  btn('quiz','🔊 Nghe lại câu hỏi',readQ,'replay');lockUntil=Date.now()+1500;readQ();
  say('Chỉ ngón trỏ vào ô đáp án và giữ 1,5 giây.');
}
function answer(i){
  if(!quizOn||Date.now()<lockUntil)return;
  const d=P[sel],st=stageOf(sel);
  stopSound();sfx(i===d[4]);
  if(i!==d[4]){lockUntil=Date.now()+3000;return say('Chưa đúng. '+d[5]+' Thử lại sau 3 giây.');}
  const before=unlocked();done.add(sel);try{localStorage.setItem('tuanhoan',JSON.stringify([...done]));}catch{}
  quizOn=false;$('quiz').innerHTML='';draw(st);
  say(done.size===Object.keys(P).length?'🎉 Em đã hoàn thành cả hành trình!':unlocked()>before?'🔓 Mở khóa chặng “'+S[unlocked()][0]+'”!':'✅ Chính xác! Chọn bộ phận tiếp theo.');
}
function toggleCut(){
  if(!sel)return say('Hãy chọn một bộ phận trước.');
  cut=!cut;
  if(stageOf(sel)===1){cuts.visible=cut;body.visible=!cut;if(cut){focus.set(0,0,0);dist=10;yaw=.5;pitch=.3;say('Lát cắt từ trái sang: động mạch, tĩnh mạch, mao mạch. So sánh độ dày thành!');}else select(sel);}
  paint();
}
const hint=()=>say(sel?'🤔 Gợi mở: '+P[sel][5]:'🤔 Theo em, máu đi từ tim đến đâu rồi quay về bằng đường nào?');
const home=()=>{sel=null;reset();yaw=pitch=0;draw(unlocked());view(unlocked());};
$('holo').onclick=()=>{mode=(mode+1)%3;$('holo').textContent='Chế độ: '+['Màn hình','Hologram 1 tấm kính','Hologram tháp 4 mặt'][mode];canvas.style.transform=mode===1?'scaleY(-1)':'';};
$('reset').onclick=()=>{done.clear();try{localStorage.removeItem('tuanhoan');}catch{}home();};

// ===== CHUỘT / CẢM ỨNG =====
const ray=new THREE.Raycaster();
function pick(x,y){
  const r=canvas.getBoundingClientRect();if(mode===2||x>r.right||y>r.bottom)return null;
  const n=new THREE.Vector2((x-r.left)/r.width*2-1,-((y-r.top)/r.height*2-1));if(mode===1)n.y*=-1;
  ray.setFromCamera(n,cam);
  const h=ray.intersectObjects(meshes.filter(m=>m.parent.visible&&m.material.opacity>.15&&m.userData.part!=='ht'),false)[0];
  return h?h.object.userData.part:null;
}
let down=null;
canvas.onpointerdown=e=>down={x:e.clientX,y:e.clientY,moved:0};
addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;yaw+=dx*.01;if(human.visible)pan(dy*.015);else pitch+=dy*.01;down.moved+=Math.abs(dx)+Math.abs(dy);down.x=e.clientX;down.y=e.clientY;});
addEventListener('pointerup',e=>{if(down&&down.moved<6){const p=pick(e.clientX,e.clientY);if(p)select(p);}down=null;});
canvas.addEventListener('wheel',e=>{dist*=1+e.deltaY*.001;},{passive:true});

// ===== CỬ CHỈ TAY =====
let hands,video=$('video'),lastT=-1,held='',since=0,fired=false,prev=null;
$('cam').onclick=async()=>{
  $('cam').disabled=true;say('Đang tải bộ nhận diện tay…');
  try{
    const base='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
    const v=await import(base+'/vision_bundle.mjs');
    hands=await v.HandLandmarker.createFromOptions(await v.FilesetResolver.forVisionTasks(base+'/wasm'),{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'},runningMode:'VIDEO',numHands:1});
    video.srcObject=await navigator.mediaDevices.getUserMedia({video:true});await video.play();
    video.style.display='block';say('Camera đã bật. Đưa một bàn tay vào khung hình.');
  }catch(e){$('cam').disabled=false;say('Không bật được camera. Hãy mở bằng HTTPS và cho phép quyền camera. ('+e.message+')');}
};
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function gesture(l){
  const f=[[8,6],[12,10],[16,14],[20,18]].map(([t,p])=>gap(l[t],l[0])>gap(l[p],l[0])*1.15),n=f.filter(Boolean).length;
  if(gap(l[4],l[8])<gap(l[0],l[9])*.35&&f[1]&&f[2])return'pinch';
  if(!n)return gap(l[4],l[17])>gap(l[3],l[17])*1.1&&l[4].y<l[5].y-.05?'up':'fist';
  if(n===1&&f[0])return'point';
  if(n===2&&f[0]&&f[1])return'two';
  return n===3?'three':n===4?'open':'';
}
function track(now){
  if(!hands||video.readyState<2||video.currentTime===lastT)return;lastT=video.currentTime;
  const l=hands.detectForVideo(video,now).landmarks[0],cur=$('cur');
  if(!l){held='';prev=null;cur.style.display='none';return;}
  const g=gesture(l),x=(1-l[8].x)*innerWidth,y=l[8].y*innerHeight,palm={x:1-l[9].x,y:l[9].y};
  cur.style.display='block';cur.style.left=x+'px';cur.style.top=y+'px';
  if(prev&&g===held){const dx=palm.x-prev.x,dy=palm.y-prev.y;
    if(g==='open'){yaw+=dx*6;if(human.visible)pan(dy*14);else pitch+=dy*4;}
    if(g==='pinch')dist*=1+dy*2.5;}
  prev=palm;
  const el=g==='point'?document.elementFromPoint(x,y)?.closest('button'):null;
  const part=g==='point'&&!el&&!quizOn?pick(x,y):null, key=g+(el?.textContent||part||'');
  if(key!==cur.dataset.key){cur.dataset.key=key;since=now;fired=false;}
  held=g;
  if(quizOn&&Date.now()<lockUntil)since=now;
  document.querySelectorAll('.hov').forEach(b=>b.classList.remove('hov'));el?.classList.add('hov');
  const need=quizOn?{point:1500,fist:900}[g]:{point:1000,two:900,three:900,up:900,fist:900}[g];
  const pct=need&&!fired?Math.min(100,(now-since)/need*100):0;
  cur.textContent=pct?Math.round(pct):'';
  if(pct<100)return;fired=true;
  if(g==='point'){if(el)el.click();else if(part)select(part);}
  else({two:toggleCut,three:hint,up:openQuiz,fist:home})[g]();
}

// ===== VẼ =====
function frame(now){
  const wide=innerWidth>760,W=wide?innerWidth-340:innerWidth,H=wide?innerHeight:Math.floor(innerHeight*.55);
  if(canvas.style.width!==W+'px'||canvas.style.height!==H+'px')ren.setSize(W,H);
  track(now);
  dist=Math.min(30,Math.max(2.5,dist));
  for(const f of flow){f.t=(f.t+.0009)%1;f.m.position.copy(loop.getPoint(f.t));f.m.rotation.set(f.t*40,f.t*25,0);
    const i=f.t*15;f.m.material.color.set(i>4&&i<12?0xff5a6e:0x5a8cff);f.m.visible=!sel||sel==='nho'||sel==='lon';}
  for(const b of bloods){b.t=(b.t+.0018)%1;const first=b.t<.5;b.m.position.copy((first?b.go:b.back).getPoint(first?b.t*2:b.t*2-1));b.m.material.color.set(first!==b.lung?0xff5a6e:0x5a8cff);}
  const beat=1+.025*Math.max(0,Math.sin(now*.007))**4;
  for(const m of meshes)if(['np','nt','tp','tt'].includes(m.userData.part))m.scale.setScalar(beat);
  world.position.lerp(focus.clone().negate(),.1);
  const draw1=(turn,up)=>{pivot.rotation.set(pitch,yaw+turn,0);
    cam.up.set(...up);const d=cam.userData.d=(cam.userData.d||dist)+(dist-(cam.userData.d||dist))*.1;
    cam.position.set(0,0,d*Math.max(1,.9/cam.aspect));cam.lookAt(0,0,0);ren.render(scene,cam);};
  if(mode<2){ren.setScissorTest(false);ren.setViewport(0,0,W,H);cam.aspect=W/H;cam.updateProjectionMatrix();draw1(0,[0,1,0]);}
  else{const s=Math.min(W,H)/3,cx=(W-s)/2,cy=(H-s)/2;
    ren.setScissorTest(false);ren.clear();ren.setScissorTest(true);cam.aspect=1;cam.updateProjectionMatrix();
    [[cx,cy+s,[0,1,0]],[cx+s,cy,[-1,0,0]],[cx,cy-s,[0,-1,0]],[cx-s,cy,[1,0,0]]].forEach(([x,y,up],i)=>{ren.setViewport(x,y,s,s);ren.setScissor(x,y,s,s);draw1(i*Math.PI/2,up);});}
}
draw(unlocked());view(unlocked());
ren.setAnimationLoop(frame);
