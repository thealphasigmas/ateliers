import * as T from './three.module.min.js'
import {OrbitControls} from './OrbitControls.js'
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js'
const mobile=matchMedia('(pointer:coarse), (max-width:800px)').matches
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,5,-5,.05,100),r=new T.WebGLRenderer({canvas,alpha:true,antialias:!mobile,preserveDrawingBuffer:true})
r.setPixelRatio(Math.min(devicePixelRatio,mobile?1:1.45))
function light(s){s.add(new T.HemisphereLight(0xfffaff,0xffebd8,1.85));let l=new T.DirectionalLight(0xfff3df,2.05);l.position.set(-4,9,4);s.add(l)}
light(scene)
const wood='#aa7047',oak='#d2a170',dark='#303632',white='#fffaf1',silver='#889599',ivory='#e2d8c6',geo=new Map(),mat=new Map()
let g
function orb(u,w,h){let k='orb'+u;if(!geo.has(k))geo.set(k,new T.SphereGeometry(u,w,h));return geo.get(k)}
function mesh(shape,c,x,y,z){if(!mat.has(c))mat.set(c,new T.MeshStandardMaterial({color:c}));let o=new T.Mesh(shape,mat.get(c));o.position.set(x,y,z);g.add(o);return o}
function b(x,y,z,w,h,d,c,a=0){let key=[w,h,d,a].join();if(!geo.has(key))geo.set(key,a?new RoundedBoxGeometry(w,h,d,2,a):new T.BoxGeometry(w,h,d));return mesh(geo.get(key),c,x,y,z)}
function cyl(x,y,z,u,h,c,v=u){let k='c'+[u,v,h];if(!geo.has(k))geo.set(k,new T.CylinderGeometry(u,v,h,32));return mesh(geo.get(k),c,x,y,z)}
let pad=document.createElement('canvas');pad.width=pad.height=128
let ctx=pad.getContext('2d')
for(let i=0;i<26;i++){ctx.fillStyle='rgba(42,25,8,.018)';ctx.fillRect(i,i,128-i*2,128-i*2)}
let sm=new T.MeshBasicMaterial({map:new T.CanvasTexture(pad),transparent:true,depthWrite:false})
function shade(x,z,w,d,y=.012){let m=new T.Mesh(flat,sm);m.scale.set(w,d,1);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);g.add(m)}
const catalog={}
function item(name,cat,w,d,c,make){catalog[name]={cat,w,d,c,make}}
function legs(w,d,h,c=wood){for(let x of [-1,1])for(let z of [-1,1])b(x*(w/2-.07),h/2,z*(d/2-.07),.055,h,.055,c)}
for(let [name,w,n] of [['Sofa',2.15,3],['Armchair',.9,1],['Loveseat',1.56,2]])item(name,'Living',w,.88,n==1?'#c78052':'#668579',c=>{
legs(w,.84,.19);b(0,.25,0,w,.26,.86,c,.07)
for(let i=0;i<n;i++){let a=(w-.28)/n,x=(i-(n-1)/2)*a;b(x,.433,.09,a-.012,.19,.69,c,.075);b(x,.61,-.3,a-.01,.57,.23,c,.08).rotation.x=-.12}
for(let k of [-1,1]){b(k*(w/2-.08),.43,0,.16,.47,.85,c,.06);if(n>1)b(k*(w/2-.38),.674,-.05,.37,.36,.15,k==1?ivory:palette()[4],.07).rotation.z=k*.25}})
item('TV unit','Living',1.6,.4,wood,c=>{b(0,.24,0,1.6,.39,.4,c,.025);for(let i=-1;i<=1;i++)b(i*.53,.24,.21,.516,.33,.03,c);b(0,.5,0,.32,.15,.13,dark);b(0,.93,0,1.35,.78,.065,dark,.025);b(0,.93,.034,1.3,.73,.01,'#172633')})
item('Bed','Bedroom',1.65,2.08,'#799295',c=>{b(0,.2,0,1.65,.36,2.08,wood,.045);b(0,.6,-1,1.67,1,.105,c,.04);for(let i=-5;i<=5;i++)b(i*.148,.84,-.937,.14,.48,.048,c,.023);b(0,.47,0,1.61,.27,1.98,white,.09);for(let x of [-.39,.39])b(x,.675,-.66,.71,.17,.42,ivory,.075);b(0,.595,.324,1.64,.16,1.4,c,.075);b(0,.682,-.24,1.62,.066,.24,ivory,.03);b(0,.685,.74,1.63,.045,.37,palette()[4],.02)})
function tap(y){cyl(0,y+.1,-.18,.022,.2,silver);b(0,y+.19,-.105,.04,.04,.18,silver)}
item('Basin','Utility',.75,.53,wood,c=>{b(0,.4,0,.72,.75,.5,c,.02);b(0,.8,0,.75,.09,.53,white,.04);cyl(0,.85,.03,.19,.065,white,.16);cyl(0,.884,.03,.157,.005,'#bdcece');tap(.85)})
item('Washer','Utility',.62,.63,'#e5e7e5',c=>{b(0,.44,0,.62,.86,.61,c,.03);b(0,.768,.308,.58,.108,.02,silver);b(.14,.77,.32,.21,.07,.02,dark);for(let [u,z,col] of [[.228,.315,silver],[.19,.333,dark],[.155,.35,'#395063']])cyl(0,.395,z,u,.035,col).rotation.x=Math.PI/2})
for(let [name,w,d,h,cat,col] of [['Fridge',.72,.68,1.84,'Utility',silver],['Wardrobe',1.5,.6,2.12,'Bedroom',oak],['Nightstand',.46,.43,.49,'Bedroom',wood],['Cabinet',1.1,.41,.94,'Living','#607c71']])item(name,cat,w,d,col,c=>{b(0,h/2,0,w,h,d,c,.025);for(let k of [-1,1]){b(k*w*.246,h/2,d/2,w*.483,h-.055,.035,c,.015);b(k*.048,h*.59,d/2+.029,.021,h*.21,.033,palette()[6])}})
for(let [name,w,d,h] of [['Coffee table',1,.55,.41],['Dining table',1.4,.84,.75],['Desk',1.15,.55,.76],['Chair',.46,.46,.46]])item(name,h<.45?'Living':'Dining & work',w,d,oak,c=>{legs(w,d,h,dark);b(0,h,0,w,.07,d,c,.03);if(w<.5)b(0,.66,-.21,w,.47,.055,c,.025)})
item('Plant','Decor',.51,.51,'#b55f40',c=>{cyl(0,.185,0,.188,.37,c,.135);cyl(0,.37,0,.16,.01,wood);for(let i=0;i<17;i++){let a=i*2.4,l=.25+i%4*.07,m=mesh(orb(1,10,8),['#396748','#699353','#487e62'][i%3],.102*Math.sin(a),.4+l*.65,.102*Math.cos(a));m.scale.set(.074,l,.05);m.rotation.order='YXZ';m.rotation.y=a;m.rotation.x=.25+i%5*.18}})
item('Rug','Decor',1.63,2.32,'#cfb394',c=>{b(0,.012,0,1.63,.019,2.32,c);for(let i of [-1,1])for(let j of [1,2,4])b(0,.023,i*(1.15-j*.036),1.63,.002,.015,palette()[6])})
item('Floor lamp','Decor',.42,.42,'#eac993',c=>{cyl(0,.03,0,.16,.06,dark);cyl(0,.76,0,.018,1.5,dark);cyl(0,1.49,0,.145,.36,c,.21)})
item('Hob','Utility',.58,.45,dark,c=>{b(0,.91,0,.58,.045,.45,c,.02);for(let x of [-.14,.14])cyl(x,.95,0,.105,.035,silver)})
item('Toilet','Utility',.43,.69,white,c=>{b(0,.4,-.235,.43,.8,.2,c,.06);cyl(0,.22,.07,.21,.43,c,.145).scale.z=1.25;cyl(0,.45,.07,.217,.05,c).scale.z=1.25})
function oval(x,y,z,w,h,d,c){let o=mesh(orb(1,12,9),c,x,y,z);o.scale.set(w,h,d);return o}
function ganpati(){
let gold='#dfa54b',skin='#f1b385',red='#b3272d'
cyl(0,1.191,.002,.149,.035,gold)
oval(0,1.236,.005,.157,.049,.097,red)
oval(0,1.317,0,.096,.117,.081,skin)
oval(0,1.456,.014,.093,.094,.081,skin)
for(let k of [-1,1]){
oval(k*.103,1.456,.013,.058,.075,.025,skin).rotation.z=k*.4
oval(k*.112,1.455,.035,.035,.053,.012,'#d88059')
oval(k*.041,1.467,.087,.011,.007,.006,'#281713')
oval(k*.051,1.403,.094,.007,.033,.007,ivory).rotation.z=k*.45
oval(k*.112,1.328,.013,.029,.068,.037,skin).rotation.z=k*.43
oval(k*.138,1.339,.055,.022,.032,.018,skin)
oval(k*.088,1.258,.071,.057,.034,.047,'#ef9727')
for(let i=0;i<6;i++)oval(k*.078*(1-i*.14),1.362-.073*Math.sin(i*.26),.083,.009,.009,.009,i%2?gold:red)}
for(let i=0;i<=14;i++){let t=i/14,w=.03-.019*t;oval(-.066*t*t,1.446-.115*Math.sin(t*2.08),.099+.031*t,w,w,w,skin)}
cyl(0,1.56,.013,.031,.102,gold,.092);cyl(0,1.519,.013,.093,.017,red);oval(0,1.623,.014,.016,.025,.016,gold)
oval(0,1.496,.092,.005,.014,.005,red)
}
let hands=[],children=[],football,camHeight=1.58
const lowerGarden=7.5
function clockHands(){
hands=[];let parent=g
for(let i=0;i<12;i++){let a=i*Math.PI/6;b(3.385,2.03+.155*Math.cos(a),4.88+.155*Math.sin(a),.006,.024,.008,dark).rotation.x=a}
for(let i=0;i<3;i++){let pivot=new T.Group();parent.add(pivot);g=pivot;hands.push(pivot);pivot.position.set(3.377-.009*i,2.03,4.88);let len=[.092,.135,.148][i];b(0,len/2,0,.006,len,[.015,.01,.005][i],i===2?'#b52b25':dark)}
g=parent;oval(3.35,2.03,4.88,.011,.014,.014,brass);tickClock()}
function tickClock(){let d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,h=d.getHours()+m/60
hands.forEach((o,i)=>o.rotation.x=[h/12,m/60,s/60][i]*Math.PI*2)}
function players(){
let parent=g,field=new T.Group();outside.add(field);field.position.y=-3.485
for(let k of [-1,1]){
let body=new T.Group();field.add(body);g=body
body.position.set(5+k*1.57,0,-7.5);body.rotation.y=-k*Math.PI/2
let shirt=k>0?'#f1a521':'#287fd2',skin=k>0?'#ad6740':'#d18e54'
cyl(0,.714,0,.152,.34,shirt,.13);oval(0,.96,0,.113,.138,.12,skin);oval(0,1.053,-.017,.119,.074,.121,'#27212a')
let limbs=[]
for(let j of [-1,1]){
oval(.045*j,.966,.113,.01,.012,.007,dark)
let arm=new T.Group();body.add(arm);arm.position.set(j*.148,.831,0);g=arm
cyl(0,-.155,0,.043,.305,skin,.031);cyl(0,-.058,0,.059,.126,shirt);arm.rotation.z=j*.22;limbs.push(arm)
let leg=new T.Group();body.add(leg);leg.position.set(j*.075,.563,0);g=leg
cyl(0,-.311,0,.047,.355,skin,.038);cyl(0,-.105,0,.082,.229,'#28395b',.068)
oval(0,-.506,.035,.058,.049,.108,white);limbs.push(leg)}
children.push({body,limbs,k})}
g=field;football=oval(5,.13,-7.5,.13,.13,.13,'#ef4b32')
g=parent;game(0)}
function game(t){
let a=t*.00195
football.position.set(5+1.29*Math.cos(a),.135+.28*Math.abs(Math.sin(a*2)),-7.5)
for(let {limbs,k,body} of children){
let kick=Math.pow(Math.max(0,Math.cos(a)*k),12)
limbs[1].rotation.x=-.57*kick;limbs[0].rotation.x=.35*kick;limbs[2].rotation.x=-.36*kick;body.rotation.x=.05*Math.sin(a*2)
}}
function washerDrum(on){
let root=g;let wheel=new T.Group();wheel.position.set(0,.395,.374);root.add(wheel);g=wheel
cyl(0,0,0,.148,.009,'#27333f').rotation.x=Math.PI/2
for(let j=0;j<12;j++){let a=j*Math.PI/6;oval(.132*Math.sin(a),.132*Math.cos(a),.007,.008,.008,.004,j%3?silver:white)}
for(let j=0;j<5;j++){let a=j*Math.PI*2/5;let cloth=oval(.061*Math.sin(a),.061*Math.cos(a),.016,.06,.041,.019,['#b9d9dd','#3d6592','#d19664','#5c8e98','#dfe5f2'][j]);cloth.rotation.z=-a}
wheel.userData.spin=!!on;g=root
if(!mat.has('drumGlass'))mat.set('drumGlass',new T.MeshStandardMaterial({color:'#678499',transparent:true,opacity:.29,roughness:.18}))
cyl(0,.395,.417,.15,.012,silver).rotateX(Math.PI/2).material=mat.get('drumGlass')
if(on)lit(b(.14,.77,.337,.12,.016,.01,white),0x79e8da)}

const brass='#d5a251'
function glow(x,y,z,w,h){
let o=b(x,y,z,w,h,.009,white)
if(!mat.has('lightStrip'))mat.set('lightStrip',new T.MeshBasicMaterial({color:'#ffe4aa'}))
o.material=mat.get('lightStrip')}
function upper(w,h,y,c){
b(0,y,0,w,h,.36,c,.016)
for(let k of [-1,1]){
b(k*w*.248,y,.19,w*.49,h-.015,.036,c,.009)
b(k*.042,y-h*.28,.214,.013,.129,.018,palette()[6],.005)}
glow(0,y-h/2,.165,w-.06,.016)}
item('Wall cabinet','Utility',.94,.43,wood,c=>upper(.94,.78,2.13,c))
item('Loft','Bedroom',1.5,.57,wood,c=>{upper(1.5,.58,2.46,c);b(0,2.46,-.10,1.49,.57,.36,c)})
item('Devghar','Decor',.92,.46,'#633b27',c=>{
b(0,1.57,-.18,.87,1.24,.065,c,.018)
b(0,1.60,-.14,.76,1.06,.02,'#e2b77d')
b(0,1.59,-.12,.67,.97,.02,'#6b3924')
for(let [y,w,h] of [[.97,.91,.13],[1.06,.92,.043],[2.12,.93,.075],[2.18,.8,.045],[2.22,.64,.04]])b(0,y,0,w,h,.44,c,.014)
for(let k of [-1,1]){
b(.214*k,.97,.226,.407,.097,.02,c,.01);b(.214*k,.973,.24,.104,.012,.02,brass)
for(let z of [-.1,.174]){cyl(.388*k,1.59,z,.027,1.02,c);for(let y of [1.13,1.19,2.01,2.06])cyl(.388*k,y,z,.042,.035,brass)}
for(let i=0;i<7;i++)for(let s of [-1,1])b(.393*k,1.19+i*.132,.038,.023,.182,.019,oak).rotation.x=s*.8
cyl(.26*k,1.96,.126,.004,.235,brass);cyl(.26*k,1.835,.126,.018,.075,brass,.052);cyl(.26*k,1.789,.126,.012,.022,brass)
cyl(k*.274,1.154,.115,.014,.14,brass,.03);cyl(k*.274,1.235,.115,.053,.034,brass,.02)
let flame=mesh(orb(.017,10,8),'#ffba39',k*.274,1.278,.115);flame.scale.y=1.75;flame.material.emissive.setHex(0xff9025)
}
for(let i=-4;i<=4;i++)b(.068*i,1.922+.118*Math.cos(i*.36),.17,.08,.035,.055,brass,.006).rotation.z=-i*.11
cyl(0,2.28,0,.013,.105,brass,.063)
b(0,1.127,-.025,.366,.09,.23,oak,.013)
for(let i=0;i<24;i++)mesh(orb(.022,7,6),i%4?'#e48a20':'#b33919',.029*i-.334,2.027-.126*Math.abs(Math.sin(i*Math.PI/11.5)),.208)
glow(0,2.075,.099,.67,.018)
if(!mat.has('om')){
let t=document.createElement('canvas');t.width=t.height=256;let a=t.getContext('2d');a.fillStyle='#f9cd83';a.font='168px "Noto Sans Devanagari",sans-serif';a.textAlign='center';a.textBaseline='middle';a.fillText('ॐ',128,140)
let tex=new T.CanvasTexture(t);tex.colorSpace=T.SRGBColorSpace;mat.set('om',new T.MeshBasicMaterial({map:tex,transparent:true}))}
ganpati();let icon=new T.Mesh(new T.PlaneGeometry(.244,.244),mat.get('om'));icon.position.set(0,1.772,-.105);g.add(icon)
let lamp=new T.PointLight(0xffb55c,.39,1.6,1.55);lamp.position.set(0,1.79,.116);g.add(lamp)
})
item('Ottoman','Living',.64,.64,'#965349',c=>{cyl(0,.07,0,.28,.14,dark);cyl(0,.23,0,.315,.27,c);cyl(0,.368,0,.316,.018,palette()[6]);cyl(0,.405,0,.32,.066,c)})
for(let [name,h,radius] of [['Round table',.4,.38],['Bistro table',.75,.43]])item(name,h>.5?'Dining & work':'Living',radius*2,radius*2,wood,c=>{cyl(0,.03,0,.24,.06,dark);cyl(0,h/2,0,.065,h,dark,.105);cyl(0,h-.04,0,radius,.017,palette()[6]);cyl(0,h,0,radius,.065,c)})
const cartoon=new T.TextureLoader().load('./cartoon.jpg',()=>{cartoon.colorSpace=T.SRGBColorSpace;cartoon.needsUpdate=true;lastReflect=0;draw()})
function interactive(p){
let c=p.c,n=p.n,on=p.on
if(['Wardrobe','Fridge','Cabinet','Wall cabinet','Loft'].includes(n)){
let {w,d}=catalog[n],h=({Wardrobe:2.12,Fridge:1.84,Cabinet:.94,'Wall cabinet':.78,Loft:.58})[n],y=n=='Wall cabinet'?2.13:n=='Loft'?2.46:h/2
g.clear();let root=g
b(0,y,-d*.45,w,h,.045,c)
for(let k of [-1,1]){b(k*(w/2-.021),y,0,.042,h,d,c);b(0,y+k*(h/2-.02),0,w,.04,d,c)}
for(let i=1;i<4;i++){b(0,y+h*(i/4-.5),0,w-.06,.024,d*.85,n=='Fridge'?white:c)
for(let j=-1;j<=1;j++){let u=j*w*.24,v=y+h*(i/4-.5)
if(n=='Fridge'||n=='Wall cabinet'){cyl(u,v+h*.077,.02,w*.063,h*.13,j==1?'#537865':'#e6c691');cyl(u,v+h*.146,.02,w*.065,.016,brass)}
else b(u,v+.048,0,w*.214,.071,d*.54,j==0?'#918476':ivory,.016)}}
for(let k of [-1,1]){
let hinge=new T.Group();hinge.position.set(k*w*.495,y,d*.47);root.add(hinge);if(n==='Wardrobe'||n==='Loft'){if(k<0){hinge.position.z+=.054;if(on)hinge.position.x+=w*.46}}
else hinge.rotation.y=on?k*1.42:0
g=hinge
b(-k*w*.247,0,0,w*.486,h-.01,.038,c,.008)
b(-k*w*.425,n=='Wall cabinet'?-.18:0,.035,.018,h*.22,.034,brass,.006)}
g=root
if(n=='Wall cabinet')glow(0,y-h/2,.165,w-.06,.016)
}
if(n=='TV unit'&&on){let o=b(0,.93,.044,1.29,.723,.008,white);if(!mat.has('display'))mat.set('display',new T.MeshBasicMaterial({map:cartoon}));o.material=mat.get('display')}
if(n=='Washer')washerDrum(on)
if(n=='Devghar'&&on===false)for(let o of g.children){if(o.isLight||o.material===mat.get('#ffba39')||o.material===mat.get('lightStrip'))o.visible=false}
if(n=='Rug')for(let k of [-1,1]){b(k*.762,.023,0,.018,.003,2.14,palette()[6]);for(let j=0;j<9;j++)b(k*.67,.025,j*.217-.868,.081,.003,.081,palette()[6]).rotation.y=.785}
if(n=='Nightstand'){
cyl(0,.51,0,.109,.036,brass);cyl(0,.65,0,.016,.28,brass);let shade=cyl(0,.845,0,.105,.217,ivory,.149)
if(on!==false&&env.lamps[1]){lit(shade,0xffdaa0);pool(0,.863,-.206,.44,.84,0,0,0,0xffc680,.43)}}
if(n=='Basin'){let mirror=cyl(0,1.48,-.22,.314,.035,brass);mirror.rotation.x=Math.PI/2;cyl(0,1.48,-.193,.294,.023,'#99b8c4').rotation.x=Math.PI/2;for(let k of [-1,1])glow(k*.327,1.48,-.2,.016,.48)}
if(n=='Floor lamp'&&on!==false&&env.lamps[0])lit(g.children[2],0xffd697)
let kind=p.material||(['Rug','Bed','Loveseat','Sofa','Armchair','Ottoman','Chair'].includes(n)?'fabric':['Fridge','Washer','Hob'].includes(n)?'metal':['Toilet','Plant','Floor lamp'].includes(n)?'plain':'wood')
g.traverse(o=>{if(!o.isMesh)return;if(o.material===mat.get(c))surface(o,kind);else if(o.material===mat.get(wood)||o.material===mat.get(oak))surface(o,'wood');o.castShadow=o.receiveShadow=!o.material.transparent})
}
function sizeOf(p){let a=catalog[p.n];return [(p.w||a.w)*p.s,(p.d||a.d)*p.s]}
function resizeModel(o,p){let a=catalog[p.n],[w,d]=sizeOf(p);o.scale.set(w/a.w,p.s,d/a.d)}
function batchStatic(root){
let groups=new Map()
for(let o of root.children){
if(!o.isMesh||o.material.transparent||o.userData.action||o.userData.led||o.children.length||!o.visible||!o.geometry.attributes.uv)continue
let k=o.material.uuid+':'+o.layers.mask
if(!groups.has(k))groups.set(k,[])
groups.get(k).push(o)}
for(let list of groups.values()){
if(list.length<4)continue
let coords=[],normals=[],uv=[],indices=[],first=list[0]
for(let o of list){
o.updateMatrix()
let a=o.geometry.clone().applyMatrix4(o.matrix),start=coords.length/3
for(let i=0;i<(a.index?.count||a.attributes.position.count);i++)indices.push(start+(a.index?a.index.getX(i):i))
coords.push(...a.attributes.position.array);normals.push(...a.attributes.normal.array);uv.push(...a.attributes.uv.array)
root.remove(o);a.dispose()}
let buff=new T.BufferGeometry()
for(let [key,arr,n] of [['position',coords,3],['normal',normals,3],['uv',uv,2]])buff.setAttribute(key,new T.Float32BufferAttribute(arr,n))
buff.setIndex(indices)
let m=new T.Mesh(buff,first.material);m.layers.mask=first.layers.mask;m.userData.floor=first.userData.floor;m.userData.batch=true;root.add(m)}
}
function finishShell(){
batchStatic(shell);dimLights(false)
shell.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=!o.material.transparent&&!o.userData.floor}})
outside.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=env.garden}})
lighting()
}
function floorPiece(o){o.userData.floor=true;o.layers.set(1);return o}
const bounce=new T.WebGLRenderTarget(320,320),reflection=new T.PerspectiveCamera()
let lastReflect=0
const polish=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{image:{value:bounce.texture},screen:{value:new T.Vector2()}},vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D image;uniform vec2 screen;
void main(){vec2 s=gl_FragCoord.xy/screen;vec2 u=vec2(s.x,1.-s.y);vec3 c=texture2D(image,u).rgb*.4;
for(int i=0;i<6;i++){float a=float(i)*1.047;c+=.1*texture2D(image,u+.005*vec2(sin(a),cos(a))).rgb;}
gl_FragColor=vec4(c,.085+.08*s.y);
#include <colorspace_fragment>
}`})
function renderTour(){
if(walking){tickClock();let time=performance.now();game(time)
for(let o of rotors)o.rotation.y=time*env.fan*.0023
for(let o of spinners)o.rotation.z=time*.0052
for(let o of objects.children){let p=o.userData.p
o.visible=!env.garden&&!(env.quality===0&&((p.x>6.25*scale&&eye.position.x<3.28*scale)||(p.x<3.55*scale&&eye.position.x>6.51*scale)))&&draft?.old!==p}
}else for(let o of objects.children)o.visible=true
let now=performance.now()
if(walking&&!env.garden&&env.quality>0&&now-lastReflect>(env.quality===2?65:190)){
lastReflect=now;reflection.copy(eye);reflection.layers.set(0);reflection.position.y=-eye.position.y;reflection.rotation.set(-pitch,yaw,0,'YXZ')
r.getDrawingBufferSize(polish.uniforms.screen.value);r.setRenderTarget(bounce);r.render(scene,reflection);r.setRenderTarget(null)}
r.render(scene,walking?eye:cam)}
function spinFrame(t){
if(!walking){pulse=0;return}
if(t-(spinFrame.prev||0)>=(env.quality==0?48:32)){
spinFrame.prev=t
if(media||env.garden||performance.now()-(spinFrame.last||0)>1000||pitch>-.45&&env.fan||spinners.length&&eye.position.x>3.3*scale||Math.cos(yaw)>.55&&eye.position.z<2.65*scale){
spinFrame.last=t;for(let o of rotors)o.rotation.y=t*env.fan*.0023
for(let o of spinners)o.rotation.z=t*.0052
if(!frame&&!pendingDraw&&!document.hidden&&!document.querySelector('dialog[open]'))draw()}}
pulse=requestAnimationFrame(spinFrame)}

function model(p){let a=catalog[p.n];g=new T.Group();a.make(p.c);interactive(p);if(['Devghar','Plant','Bed','Sofa','Armchair','Rug','Wardrobe','Loft','Fridge','Cabinet','Wall cabinet'].includes(p.n)){batchStatic(g);g.children.forEach(o=>{if(o.userData.batch)o.castShadow=o.receiveShadow=true})}if(!['Hob','Loft','Wall cabinet','Devghar'].includes(p.n))shade(0,0,a.w*1.45,a.d*1.45);g.userData.p=p;g.position.set(p.x,0,p.z);g.rotation.y=p.a;resizeModel(g,p);return g}
let shell=new T.Group(),outside=new T.Group(),high=false,walking=false,scale=1,barriers=[]
const eye=new T.PerspectiveCamera(72,1,.025,110)
eye.layers.enable(1);cam.layers.enable(1)
try{scale=+localStorage.getItem('roomScale')||1}catch{}
scene.add(shell,outside)
scene.background=new T.Color('#34373b')
let drawers=new Set();let env={time:1,temp:0,fan:1,curtain:0,glass:false,lamps:[true,true,true,true],brightness:1,quality:mobile?0:1,doors:[false,true,true,true],garden:false}
let rotors=[],spinners=[],pulse=0,returnPose=null,draft=null,ruler=false,measureA=null,guide=null,media=null,aim=null,velocity=0,walkDist=0
let [sky,sun]=scene.children
scene.add(sun.target);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-11,right:11,top:10,bottom:-10,near:.1,far:55})
sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.018;sun.shadow.bias=-.00016
r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false
const textureStore={},finishCache=new Map()
function texture(kind){
if(textureStore[kind])return textureStore[kind]
let cv=document.createElement('canvas');cv.width=cv.height=512;let a=cv.getContext('2d')
a.fillStyle='#f6f6f6';a.fillRect(0,0,512,512)
let seed=72;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
if(kind=='wood')for(let i=0;i<1500;i++){let x=rand()*512;a.strokeStyle='rgba(72,36,8,'+rand()*.22+')';a.lineWidth=.2+rand()*1.9;a.beginPath();a.moveTo(x,0);a.bezierCurveTo(x+6,154,x-8+rand()*16,371,x,512);a.stroke()}
else if(kind=='fabric'){for(let i=0;i<512;i+=3){a.fillStyle='rgba(10,5,0,'+rand()*.19+')';a.fillRect(i,0,1,512);a.fillRect(0,i,512,1)}}
else if(kind=='marble'){for(let i=0;i<17;i++){let v=rand()*650-50;a.beginPath();a.moveTo(v,0);for(let j=0;j<=512;j+=3){v+=rand()*7-2;a.lineTo(v,j)}for(let l of [27,9,2,.7]){a.strokeStyle='rgba(100,95,85,'+(l<3?.073:.022)+')';a.lineWidth=l;a.stroke()}}}
else if(kind=='tv'||kind=='art'){
let grad=a.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#182d51');grad.addColorStop(.61,'#eab073');grad.addColorStop(1,'#3d7777');a.fillStyle=grad;a.fillRect(0,0,512,512)
a.fillStyle='#ffdc93';a.beginPath();a.arc(322,184,62,0,7);a.fill()
for(let j=0;j<5;j++){a.beginPath();a.moveTo(0,512);for(let i=0;i<=512;i+=2)a.lineTo(i,244+j*48+Math.sin(i*.016+j*4)*44+Math.cos(i*.035)*15+rand()*3);a.lineTo(512,512);a.fillStyle=['#ae8158','#805650','#384d53','#1f4145','#0e292f'][j];a.fill()}
}else if(kind=='wash'){let grad=a.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#fff');grad.addColorStop(.45,'#505050');grad.addColorStop(1,'#000');a.fillStyle=grad;a.fillRect(0,0,512,512)}
else if(kind=='halo'){let grad=a.createRadialGradient(256,256,0,256,256,256);grad.addColorStop(0,'white');grad.addColorStop(.35,'#777');grad.addColorStop(1,'black');a.fillStyle=grad;a.fillRect(0,0,512,512)}
let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return textureStore[kind]=t}
function surface(o,kind,c){
if(!kind||!o.isMesh||!o.material.isMeshStandardMaterial)return o
let color=c||o.material.color.getHex(),key=kind+color
if(!finishCache.has(key))finishCache.set(key,new T.MeshStandardMaterial({color,map:['fabric','wood','marble'].includes(kind)?texture(kind):null,roughness:({wood:.54,marble:.24,metal:.32,leather:.45})[kind]||.94,metalness:kind=='metal'?.34:0}))
o.material=finishCache.get(key);return o}
function lit(o,c,level=1){let key='lit'+c+level;if(!mat.has(key))mat.set(key,new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(level)}));o.material=mat.get(key);return o}
function pool(x,y,z,w,h,rx,ry,rz,c,strength,linear=false){
let id='pool'+c+strength+linear+(c===tone()?'room':'fixed')
if(!mat.has(id))mat.set(id,new T.MeshBasicMaterial({alphaMap:texture(linear?'wash':'halo'),color:c,opacity:strength,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide}))
let o=new T.Mesh(flat,mat.get(id));o.scale.set(w,h,1);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);if(c===tone())o.userData.halo=strength;o.renderOrder=2;g.add(o);return o}
const flat=new T.PlaneGeometry(1,1)
function lighting(){
let n=env.time,day=walking?[1.45,1.86,.85,.055][n]:1.9
sky.intensity=walking?[1.22,1.43,.81,.33][n]:1.7
sky.color.set(walking?[0xfff5ee,0xe3eeff,0xffceac,0x8196bc][n]:0xfffaff)
sky.groundColor.set(walking?0xd5c7bb:0xffebd8)
sun.intensity=day;sun.color.set(walking?[0xffdfa8,0xffefd3,0xffab6a,0x98acff][n]:0xfff3df)
sun.target.position.set(5,env.garden?-9:0,env.garden?-10:-2);sun.position.set(5+(walking?[-8,-4,8,-2][n]:-5),walking?[11,17,6,11][n]:12,walking?-21:7)
sun.shadow.mapSize.setScalar(env.quality==2?2048:1024)
r.shadowMap.enabled=walking&&env.quality>0;r.shadowMap.needsUpdate=true
if(walking){let c=[0xffe2bc,0xc2e2ff,0xf4a57a,0x152443][n];scene.background=new T.Color(c);scene.fog=new T.FogExp2(c,n===3?.044:.022)}
}
function fabricPanel(x,z,len,k,c,sheer){
let key='drape'+len+k+sheer
if(!geo.has(key)){let a=new T.PlaneGeometry(1,1,88,14),v=a.attributes.position
for(let i=0;i<v.count;i++){let u=v.getX(i)+.5,t=.5-v.getY(i),f=u*Math.PI*14+.19*Math.sin(t*4+u*3);v.setXYZ(i,k*(len*u+Math.sin(f)*t*.008),2.73-t*2.675+.009*t*Math.sin(f),(.036+.016*t)*Math.cos(f)+t*t*.016)}
a.computeVertexNormals();geo.set(key,a)}
let m='cloth'+c+sheer;if(!mat.has(m))mat.set(m,new T.MeshStandardMaterial({map:texture('fabric'),color:c,side:T.DoubleSide,roughness:.93,transparent:sheer,opacity:sheer?.34:1,depthWrite:!sheer}))
let o=new T.Mesh(geo.get(key),mat.get(m));o.userData.action='curtain';o.position.set(x,0,z);g.add(o)}
function ceiling(x,d,zone){
let on=env.lamps[zone],accent=palette()[6],c=tone(),plaster='#ede9e2',w=zone?3.6:3.55
for(let k of [-1,1]){
let u=x+k*(w/2-.26)
b(u,2.84,d/2,.52,.18,d,plaster)
b(x,2.84,d/2+k*(d/2-.26),w-1.04,.18,.52,plaster)
for(let [X,Z,W,D] of [[x+k*(w/2-.523),d/2,.012,d-1.04],[x,d/2+k*(d/2-.523),w-1.04,.012]]){
let strip=b(X,2.91,Z,W,.031,D,white);if(on){lit(strip,c);strip.userData.led=true}
if(on){let side=W<.1;pool(X-(side?k*.185:0),2.944,Z-(!side?k*.185:0),side?D:.38===D?W:W,.38,-Math.PI/2,0,side?k*Math.PI/2:k<0?0:Math.PI,c,.82,true)}
}
for(let i=0;i<(zone?3:4);i++){let z=.68+i*(d-1.36)/(zone?2:3);spot(u,2.749,z,on)
if(on)pool(x+k*(w/2-.087),1.89,z,1.06,1.78,0,-k*Math.PI/2,0,c,.19)}
fabricPanel(x-k*1.49,.16,env.curtain===0?.62:1.51,k,'#f7efe3',true)
fabricPanel(x-k*1.57,.284,env.curtain===2?1.59:.43,k,active===0?'#715645':palette()[2],false)
}
let z=zone?1.98:2.43
cyl(x,2.92,z,.107,.077,dark,.137);cyl(x,2.76,z,.021,.31,brass)
let rotor=new T.Group();rotor.position.set(x,2.59,z);g.add(rotor);let root=g;g=rotor;rotors.push(rotor)
cyl(0,0,0,.15,.115,dark,.12);cyl(0,-.047,0,.14,.018,accent);cyl(0,-.079,0,.085,.047,dark,.058)
for(let j=0;j<3;j++){let pivot=new T.Group();pivot.rotation.y=j*Math.PI*2/3;rotor.add(pivot);g=pivot
b(.165,0,0,.15,.021,.065,brass,.009);let blade=surface(b(.407,0,0,.47,.024,.124,palette()[3],.012),'wood');blade.rotation.x=.12;blade.rotation.y=.087}
g=root
if(on){let p=new T.PointLight(c,zone?5.5:7.3,5.6,1.65);p.position.set(x,2.54,d*.57);g.add(p)}
}
function tone(){return [0xffcf91,0xfff1de,0xddeeff,0xff90ae,0xab96ff][env.temp]}
function spot(x,y,z,on){cyl(x,y,z,.068,.018,dark);let led=cyl(x,y-.014,z,.054,.011,white);if(on){lit(led,tone());led.userData.led=true;pool(x,y-.022,z,.38,.38,Math.PI/2,0,0,tone(),.68)}}
function details(){
b(.65,-.06,7.46,3,.12,2.6,'#a39e95')
b(.65,1.45,8.68,3,2.9,.14,'#958675')
for(let x of [-.77,2.07])b(x,1.46,7.46,.14,2.92,2.6,'#aea394')
b(.65,2.88,7.46,3,.12,2.6,'#e3ded4')
b(.67,.017,6.68,.83,.026,.46,'#6f5340')

ceiling(1.775,6.2,0);ceiling(8.05,3.94,1)
for(let [x,z,i] of [[4.9,1,2],[4.9,2.15,2],[4.9,3.48,2],[4.9,5.2,3],[8.6,4.65,3],[6.76,4.56,3]])spot(x,2.937,z,env.lamps[i])
for(let [x,z,i] of [[4.9,1.94,2],[4.9,5,3],[8.6,4.54,3]]){
if(!env.lamps[i])continue
let l=new T.PointLight(tone(),i==2?5.7:3.2,3.32,1.7);l.position.set(x,2.52,z);g.add(l)}
for(let x of [3.933,5.87])for(let i=0;i<6;i++){let z=.312+i*(x<5?.325:.302)
let key=x+'-'+i,u=x<5?1:-1,shift=drawers.has(key)?.34:0,depth=x<5?.318:.295
b(x-u*.21,.42,z,.14,.74,depth,dark)
let front=surface(b(x+u*(.306+shift),.419,z,.034,.746,depth,palette()[3],.01),'wood')
let pull=b(x+u*(.334+shift),.69,z,.026,.021,.157,brass)
front.userData=pull.userData={action:'drawer',key}
if(shift){for(let y of [.15,.47]){b(x+u*.38,y,z,.49,.02,depth,oak);for(let k=0;k<2;k++)cyl(x+u*(.27+k*.18),y+.09,z,.068,.15,k?ivory:'#667e72')}}}
if(env.lamps[2])for(let x of [3.93,5.87])pool(x,.889,1.35,.61,2.14,-Math.PI/2,0,0,tone(),.4)
for(let [x,y,z] of [[.111,1.73,1.87],[.111,1.73,2.56],[.111,1.73,3.25]]){
b(x,y,z,.051,.94,.63,brass);let pic=b(x+.03,y,z,.016,.88,.57,white);if(!mat.has('art'))mat.set('art',new T.MeshStandardMaterial({map:texture('art')}));pic.material=mat.get('art')}
for(let [x,z] of [[8.03,3.73],[1.99,5.995]]){b(x,2.435,z,1.02,.30,.23,white,.046);b(x,2.36,z-.119,.89,.056,.013,dark);b(x,2.35,z-.134,.89,.018,.043,silver);lit(b(x+.38,2.45,z-.12,.03,.008,.01,white),0x75e8cb)}
for(let [x,z] of [[3.68,5.45],[7.51,4.29]]){cyl(x,1.39,z,.018,1.5,silver);b(x+.13,2.1,z,.285,.033,.03,silver);cyl(x+.25,2.06,z,.126,.037,silver);b(x,.98,z,.09,.12,.24,silver,.021);b(x+.064,.99,z,.07,.035,.128,dark)}
let clock=cyl(3.423,2.03,4.88,.199,.038,brass);clock.rotation.z=Math.PI/2
cyl(3.398,2.03,4.88,.18,.015,white).rotation.z=Math.PI/2
clockHands()
for(let [x,z] of [[3.453,1.77],[.096,4.36],[9.755,3.4]]){b(x,.38,z,.031,.105,.18,white);for(let j of [-1,1])for(let k of [-1,1])b(x,.38,z+j*.04+k*.012,.036,.014,.009,dark)}
for(let [i,x,z,w,turn] of [[0,.14,6.19,1.04,0],[1,4.45,4.25,.85,0],[2,7.39,4.99,.87,Math.PI/2],[3,6.25,3.07,1.15,-Math.PI/2]]){
let root=g,hinge=new T.Group();hinge.position.set(x,0,z);hinge.rotation.y=turn+(env.doors[i]?(i===2?-1:1)*1.52:0);g.add(hinge);g=hinge
surface(b(w/2,1.09,0,w,2.18,.05,palette()[3]),'wood')
for(let k of [-1,1]){b(.125,1.09,k*.028,.012,2.14,.006,brass);b(w-.129,1.04,k*.053,.153,.03,.05,brass)}
hinge.userData.door=i;g=root}
}

const finishes=[
['#ded6ca','#66574e','#494649','#a49b90','#654937','#77726e','#e4dcd0','#e8e0d3','#e6ded2'],
['#e1e1d4','#426159','#354f46','#91a79c','#513e31','#737d79','#e2ded2','#e4e1d6','#e6e3d9'],
['#d9dfe3','#40536b','#334360','#92a8b5','#725440','#677482','#dae0e3','#dfe3e6','#dde1e3'],
['#e6dbd6','#77545d','#553646','#b39c96','#523637','#87777a','#e9ded7','#e6dcd7','#e4dad5'],
['#efe4cf','#857361','#787c5b','#cfb88e','#835536','#82766c','#e7dece','#eae2d5','#ece3d8'],
['#e7e2d8','#c9bca9','#ab9b89','#ddd7cc','#856448','#999088','#f3eee5','#f0ebe2','#f4eee5']]
function build(){
const [paint,accent,bedWall,splash,trim,stone,...flooring]=finishes[active]
rotors=[];for(let o of shell.children)if(o.userData.batch)o.geometry.dispose();shell.clear();g=shell;barriers=[];shell.scale.set(scale,1,scale);outside.scale.set(scale,1,scale);outside.visible=walking
const tall=walking||high,H=2.95
function wall(x,z,w,d,h=tall?H:.64,col=paint){
b(x,h/2,z,w,h,d,col);b(x,.05,z,w+.02,.105,d+.02,trim);shade(x,z,w+.36,d+.36,.005);barriers.push([x,z,w,d])}
function wx(a,e,z,col){wall((a+e)/2,z,e-a,.14,undefined,col)}
function wz(x,a,e,col){wall(x,(a+e)/2,.14,e-a,undefined,col)}
function floor(x,z,w,d,n,m,wet=false){
floorPiece(b(x,-.13,z,w,.22,d,'#a49b90'))
for(let i=0;i<n;i++)for(let j=0;j<m;j++)floorPiece(surface(b(x-w/2+(i+.5)*w/n,-.02,z-d/2+(j+.5)*d/m,w/n-.003,.04,d/m-.003,wet?stone:flooring[(i+j*2)%3]),'marble'))
if(walking&&!env.garden&&env.quality){let patch=new T.Mesh(flat,polish);patch.position.set(x,.002,z);patch.scale.set(w,d,1);patch.rotation.x=-Math.PI/2;floorPiece(patch);g.add(patch)}
if(walking)b(x,H+.05,z,w,.1,d,'#fffdf6')}
floor(1.775,3.1,3.55,6.2,6,10);floor(4.9,2.125,2.7,4.25,5,7);floor(4.9,5.225,2.7,1.95,5,4,true)
floor(8.05,1.97,3.6,3.94,6,7);floor(6.82,4.63,1.14,1.38,2,2);floor(8.62,4.63,2.46,1.38,4,2,true)
for(let [x,w,v,dir] of [[1.775,3.55,2.38,1],[4.9,2.7,1.65,1],[8.05,3.6,2.45,-1]]){
for(let k of [-1,1])wall(x+k*(w+v)/4,0,(w-v)/2,.14,2.95)
wall(x,0,v,.14,.16);b(x,2.68,0,v,.54,.14,ivory)
let upper=x==4.9?2.03:2.4
for(let k of [-1,1])b(x+k*v/2,1.28,0,.055,2.28,.12,silver)
for(let y of [.18,1.14,2.4,...(x==4.9?[2.03]:[])])b(x,y,0,v,.061,.122,silver)
b(x,.66,0,.048,.97,.09,silver).userData.action='glass'
for(let u of (walking&&env.glass?[.43,.48]:[0,.13]))b(x+u*dir*v,(1.14+upper)/2,.01,.045,upper-1.14,.097,silver)
for(let [cx,y,wid,h,tint] of [[x,.65,v,.94,false],[x+dir*v*.25,(1.14+upper)/2,v*.5,upper-1.14,true],[x-dir*v*.25,(1.14+upper)/2,v*.5,upper-1.14,false]]){
if(env.glass&&walking&&!tint&&y>.8)continue;let pane=b(cx,y,-.017,wid,h,.012,white)
pane.userData.action='glass';pane.material=mat.get('glass'+tint)||new T.MeshBasicMaterial({color:tint?'#bb723c':'#b4daeb',transparent:true,opacity:tint?.36:.095,depthWrite:false});mat.set('glass'+tint,pane.material)}
b(x,.15,0,v+.09,.06,.32,'#b9b1a6')
if(walking){b(x,2.43,-.49,v+.25,.135,.93,'#c6c4bc');for(let k of [-1,1])b(x+k*(v/2+.07),1.24,-.38,.14,2.47,.78,'#cecac3')}
}
let tile=splash
wz(0,0,6.2,accent);wz(9.85,0,3.94,bedWall);wz(9.85,3.94,5.32,tile);wx(0,.13,6.2);wx(1.19,6.25,6.2);b(.66,.012,6.15,1.06,.024,.15,wood)
wz(3.55,0,3.00);wz(3.55,3.94,6.2)
wz(6.25,0,3.07);wz(6.25,4.23,6.2)
wx(3.55,4.44,4.25,tile);wx(5.31,6.25,4.25,tile)
wx(7.39,9.85,3.94);wx(6.25,9.85,5.32,tile)
wz(7.39,3.94,4.1,tile);wz(7.39,4.98,5.32,tile)
if(tall){
b(3.47,1.43,1.46,.018,2.63,2.48,bedWall)
for(let i=0;i<7;i++)for(let edge of [.26,2.31])b(3.45,1.43,edge+.056*i,.035,2.63,.032,trim)
for(let z of [.7,3.25])b(9.77,1.51,z,.018,2.75,.022,palette()[6])
for(let [x,z,w,d] of [[3.55,3.47,.14,.94],[6.25,3.65,.14,1.16],[4.875,4.25,.87,.14],[7.39,4.54,.14,.88],[.66,6.2,1.06,.14]])b(x,2.57,z,w,.76,d,paint)
b(.66,1.1,6.2,1.06,2.2,.08,trim);b(1.01,1.03,6.14,.16,.04,.08,dark)
for(let x of [3.464,6.336,7.305])for(let z of x==7.305?[4.095,4.985]:x==6.336?[3.06,4.24]:[2.99,3.95])b(x,1.1,z,.045,2.2,.055,trim)
if(!walking)for(let [x,z] of [[1.77,1.4],[1.77,3.1],[1.77,5],[4.9,1.65],[4.9,3.55],[8.05,2],[8.62,4.6],[4.9,5.2]]){cyl(x,2.935,z,.087,.028,silver);cyl(x,2.918,z,.07,.016,white)}
for(let [x,z] of [[3.47,1.22],[3.47,4.3],[9.77,.72],[6.33,2.4],[6.17,1.5]]){let zone=x<4?0:x<6.25?2:1;let plate=b(x,1.26,z,.025,.12,.235,dark);plate.userData={action:'switch',zone};for(let i of [-1,0,1])b(x,1.26,z+i*.062,.033,.073,.044,'#575953').userData={action:'switch',zone}}
}
for(let x of [3.93,5.87]){
let end=x<5?2.23:2.12,mid=(end+.13)/2
barriers.push([x,mid,.61,end-.13])
for(let z of [.16,mid,end-.03])b(x,.42,z,.56,.85,.056,trim)
if(!walking)b(x,.32,mid,.53,.045,end-.13,stone);b(x,.848,mid,.61,.069,end-.13,'#48433f');shade(x,mid,.88,end+.1)
if(tall)for(let j=0;j<3;j++)for(let i=0;i<5;i++)b(x+(x<5?-.3:.3),.3+j*.59,.3+i*.6,.02,.586,.596,splash)}
if(walking)details()
b(3.93,.89,.75,.46,.02,.64,silver);b(3.93,.903,.75,.39,.012,.54,'#435659');let f=new T.Group();g=f;tap(.9);f.position.set(3.93,0,.59);shell.add(f);finishShell()
}
function exterior(){
g=outside
const lawn='#64904c',pave='#d7bc99',mint='#208989',red='#df6846',yellow='#ffc045'
b(5,-3.6,-14,66,.2,42,lawn)
b(5,1.86,.43,27,10.8,.45,'#c2baaf')
for(let y of [1,4,7]){b(5,y-1.4,.11,27,.17,.35,ivory);for(let i=-4;i<15;i+=2)b(i,y,.16,1.2,1.65,.12,'#475868')}
for(let i=-4;i<15;i+=2)b(i,-1.9,.16,1.2,1.65,.12,'#475868')
function rod(x,y,z,X,Y,Z,r,c){
let v=new T.Vector3(X-x,Y-y,Z-z),o=cyl((x+X)/2,(y+Y)/2,(z+Z)/2,r,v.length,c)
o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
for(let i=0;i<96;i++){
let a=i*Math.PI/48,x=5+7.55*Math.cos(a),z=-9.6+7.45*Math.sin(a)
b(x,-3.47,z,1.65,.08,.505,i%3?pave:'#cfb18d').rotation.y=-a
for(let k of [-1,1])b(x+k*.85*Math.cos(a),-3.438,z+k*.85*Math.sin(a),.09,.11,.57,ivory).rotation.y=-a
if(i%12==0){let X=x+1.1*Math.cos(a),Z=z+1.1*Math.sin(a);cyl(X,-2.93,Z,.045,1.14,dark);cyl(X,-2.32,Z,.085,.18,'#ffe3a2');cyl(X,-2.2,Z,.11,.06,dark)}
}
b(5,-3.46,-9.6,1.6,.07,14,pave)
for(let x of [.9,9.1]){
for(let z of [-6.4,-12.8]){
for(let k of [-1,1]){b(x+k*.71,-3.25,z,.09,.48,.49,dark);b(x+k*.71,-2.78,z-.24,.06,.57,.06,dark)}
for(let j=0;j<4;j++)b(x,-3,z+j*.126-.2,1.7,.055,.118,wood)
for(let j=0;j<3;j++)b(x,-2.85+j*.14,z-.23,1.7,.127,.052,wood)
}}
for(let i=0;i<60;i++){
let a=i*.10472,x=5+9.15*Math.cos(a),z=-9.6+8.68*Math.sin(a)
if(i%3!==0){let leaf=mesh(new T.IcosahedronGeometry(.32,1),['#56793d','#759858'][i%2],x,-3.31,z);leaf.scale.set(1.44,.84,1.02)}
if([6,24,36,54].includes(i)){cyl(x,-2.72,z,.052,1.52,wood,.095)
for(let j=0;j<4;j++)mesh(new T.IcosahedronGeometry(.54+.09*Math.cos(i+j),1),['#477349','#76974c','#547e43'][j%3],x+Math.sin(j*2)*.36,-2+j*.134,z+Math.cos(j*2)*.34)}
}
for(let i=0;i<4;i++){
let x=i%2?7:3,z=i<2?-5.6:-13.65
cyl(x,-3.33,z,.84,.33,ivory);cyl(x,-3.16,z,.78,.04,'#483423')
for(let j=0;j<32;j++){let a=j*2.39,d=Math.sqrt(j/32)*.74;mesh(new T.IcosahedronGeometry(.157,0),['#ef9478','#efc736','#e8d9c8','#65813d'][j%4],x+Math.cos(a)*d,-3.05+.055*Math.cos(j),z+Math.sin(a)*d)}
}
b(8.7,-3.43,-9.5,5.38,.12,4.4,'#c77852')
cyl(8.68,-3.36,-9.52,2.05,.022,'#469d9b')
for(let k of [-1,1])for(let j of [-1,1])cyl(7.2+k*.52,-2.18,-10.35+j*.49,.052,2.42,yellow)
b(7.2,-2.12,-10.35,1.15,.1,1.12,mint)
cyl(7.2,-.72,-10.35,.04,.69,red,.93).geometry=new T.CylinderGeometry(.05,.94,.69,4)
for(let k of [-1,1]){rod(7.2+k*.38,-2,-9.88,7.2+k*.38,-3.22,-7.95,.078,red);rod(7.2+k*.41,-2.13,-10.82,7.2+k*.41,-3.36,-11.55,.045,yellow)}
b(7.2,-2.73,-8.92,.75,.075,2.29,yellow).rotation.x=.567
for(let j=0;j<5;j++)b(7.2,-2.24-j*.24,-10.87-j*.14,.84,.045,.14,mint)
for(let x of [8.65,10.94])for(let k of [-1,1])rod(x,-3.38,-9.39+k*.8,x,-1.08,-9.39,.063,yellow)
b(9.8,-1.08,-9.39,2.52,.12,.12,mint)
for(let x of [9.32,10.28]){for(let k of [-1,1])cyl(x+k*.235,-1.97,-9.39,.013,1.77,dark);b(x,-2.86,-9.39,.57,.07,.31,red)}
for(let i=0;i<46;i++){let x=1.1+Math.sin(i*2.4)*Math.sqrt(i)*.34,z=-9.45+Math.cos(i*2.4)*Math.sqrt(i)*.34
mesh(new T.IcosahedronGeometry(.24,1),'#59804c',x,-3.4,z)}
cyl(1.15,-3.21,-9.5,1.83,.51,'#ae977b');cyl(1.15,-2.944,-9.5,1.7,.042,'#499cae')
cyl(1.15,-2.48,-9.5,.14,.9,ivory,.33);cyl(1.15,-2,-9.5,.77,.24,ivory,.22)
for(let i=0;i<12;i++){let a=Math.PI*i/6;rod(1.15+.73*Math.cos(a),-1.91,-9.5+.73*Math.sin(a),1.15+1.06*Math.cos(a),-2.95,-9.5+1.06*Math.sin(a),.022,'#95d6dd')}
for(let [x,z,w,h] of [[-6,-10,12,9],[17,-12,12,10],[4.9,-22,13.8,9],[18,-25,12,10],[-8,-25,11,8]]){
let a=new T.Group();a.position.set(x,0,z);outside.add(a);g=a
if(z>-20)a.rotation.y=x<0?1.34:-1.34
b(0,h*1.5-3.5,-3,w,h*3,6,'#d0d1cc')
for(let i=0;i<h;i++){
let y=i*3-2
b(0,y-1.38,.38,w,.23,1.16,'#eeeae2')
for(let j=-1;j<=1;j++){
let u=j*w*.31
b(u,y,.025,w*.22,2,.1,'#53636b')
b(u,y,.093,.085,2,.09,silver)
b(u,y-.94,.64,w*.23,.76,.13,'#d7d8d3')
b(u+w*.13,y,.34,.26,3,.75,'#f1eee6')
}}}
g=outside

// Batch repeated architectural surfaces by material.
let batches=new Map()
outside.updateMatrixWorld(true);outside.traverse(o=>{if(!o.isMesh)return;let l=batches.get(o.material)||[];l.push(o);batches.set(o.material,l)})
outside.clear()
for(let [m,l] of batches){let pos=[],norm=[];for(let o of l){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(o.matrixWorld);pos.push(...a.attributes.position.array);norm.push(...a.attributes.normal.array);a.dispose()}let a=new T.BufferGeometry();a.setAttribute('position',new T.Float32BufferAttribute(pos,3));a.setAttribute('normal',new T.Float32BufferAttribute(norm,3));outside.add(new T.Mesh(a,m))}
}
exterior();players();outside.position.y=-lowerGarden
const rooms={Apartment:[4.925,3.1,10,6.35],'Living room':[1.775,3.1,3.55,6.2],Kitchen:[4.9,1.53,2.7,3.06],Bedroom:[8.05,1.97,3.6,3.94],Washroom:[4.9,5.225,2.7,1.95],'Ensuite':[8.62,4.63,2.46,1.38]}
for(let n in rooms)$('room').add(new Option(n))
let objects=new T.Group();scene.add(objects)
let data=[],undo=[],sel=null,box,topView=false,ctrl
const looks=[
['Walnut & Ink','Movie nights · Three-seat sofa, cognac chair and a bedroom with twin lamps.','#303339','#603e32','#b66c43','#817265','#d2ad73','#464044'],
['Forest Brass','Reading retreat · Window chair, deep green loveseat and a bed facing the garden.','#16443d','#362b27','#b79553','#647466','#e1bd74','#244740'],
['Midnight Oak','Work from home · Window desk, navy sofa and extra bedroom storage.','#1b3153','#704d37','#8497ab','#545d72','#c2ced9','#304968'],
['Plum & Smoke','Dinner for two · Compact lounge, bistro set and a bedroom dressing corner.','#55273e','#393238','#bc8877','#826777','#deb79c','#4e3549'],
['Ivory & Teak','Open plan · Pale linen, a clear central aisle and a mirrored bedroom layout.','#dbc8a7','#704430','#597561','#ad957b','#d2aa63','#8b684c'],
['My original','Previous layout saved on this device.','#668579',wood,oak,ivory,'#dda263','#799295']]
let active=0,slots={},archives={}
try{
let saved=JSON.parse(localStorage.getItem('roomLooks8'))
if(saved){active=saved.active;slots=saved.slots;archives=saved.archives||{}}
else{let old=JSON.parse(localStorage.getItem('roomLooks3'))
if(old)for(let [key,value] of Object.entries(old.slots)){if(key==='4')slots[5]=value;else archives[key]=value}}
}catch{}

const palette=()=>looks[active];build()
function finish(n){
if(active===5)return catalog[n].c
let [, ,seat,timber,accent,rug,metal,bed]=palette()
return ({'Wall cabinet':[timber,'#476356','#596b7e','#a87370','#ede2c9'][active],Basin:[timber,seat,timber,seat,timber][active],Wardrobe:[timber,seat,'#3e526b',timber,'#c3ac84'][active],Sofa:seat,Loveseat:seat,Armchair:accent,Bed:bed,Rug:rug,Chair:accent,Plant:accent,'Floor lamp':metal,Washer:'#444a50',Fridge:'#42464a',Hob:'#202124',Toilet:'#f2eee7',Ottoman:accent})[n]||timber}
function washer(p){p.x=5.84*scale;p.z=2.57*scale;p.a=-Math.PI/2;return p}
function entryClearance(p,k){
const move=(n,x,z,u,v,a)=>{if(p.n===n&&Math.abs(p.x/k-x)<.001&&Math.abs(p.z/k-z)<.001){p.x=u*k;p.z=v*k;if(a!==undefined)p.a=a}}
move('Devghar',.63,5.88,1.91,5.88)
for(let [x,z] of [[.33,4.88],[.34,4.49],[.35,4.96]])move('Cabinet',x,z,3.23,4.58,-Math.PI/2)
move('Plant',2.94,4.18,2.25,4.86)
move('Bistro table',.85,4.58,2.03,4.21)
move('Chair',.85,3.85,2.03,3.48)
move('Chair',.85,5.29,2.03,4.92)
return p}
for(let slot of Object.values(slots))for(let p of slot.data)entryClearance(p,slot.scale)
function initial(){
let base=[['Devghar',1.91,5.88,4],['Wall cabinet',3.825,.72,2],['Wall cabinet',3.825,1.675,2],['Wall cabinet',5.98,.72,-2],['Wall cabinet',5.98,2.565,-2],['Fridge',3.03,5.76,4],['Hob',5.87,1.59,-2],['Washer',5.84,2.57,-2],['Basin',8.34,5,4],['Toilet',9.36,4.55,-2],['Basin',4.1,5.82,4],['Toilet',5.65,5.62,-2]]
let sets=[
[['TV unit',3.22,1.91,-2],['Plant',.46,.46],['Rug',1.56,2.05],['Sofa',.57,2.33,2],['Coffee table',1.58,2.13,2],['Armchair',1.83,.76,1],['Floor lamp',.42,3.88],['Cabinet',3.23,4.51,-2]],
[['TV unit',3.22,1.98,-2],['Plant',.43,.51],['Rug',1.55,1.88],['Loveseat',.57,2.06,2],['Armchair',1.83,.76,1],['Floor lamp',2.74,.58],['Round table',1.60,1.96],['Ottoman',1.44,2.87],['Cabinet',3.23,4.51,-2],['Plant',2.25,4.86]],
[['TV unit',3.22,2.04,-2],['Plant',.44,.55],['Rug',1.51,2.54],['Sofa',.57,2.66,2],['Desk',1.67,.57],['Chair',1.67,1.18,4],['Round table',1.6,2.31],['Floor lamp',.37,4.14],['Cabinet',3.23,4.51,-2]],
[['TV unit',3.22,1.76,-2],['Plant',.49,.52],['Rug',1.53,1.82],['Loveseat',.57,1.94,2],['Ottoman',1.6,1.81],['Floor lamp',.47,3.14],['Bistro table',2.03,4.21],['Chair',2.03,3.48,4],['Chair',2.03,4.92]],
[['TV unit',3.22,1.63,-2],['Sofa',.57,1.88,2],['Plant',.54,.46],['Plant',2.49,.55],['Round table',1.47,1.7],['Floor lamp',.48,3.46],['Rug',1.46,1.96]]]
let bedrooms=[
[['Bed',8.66,1.96,-2],['Nightstand',9.48,.69],['Nightstand',9.48,3.14],['Plant',7.64,.48]],
[['Bed',8.62,2.78,4],['Nightstand',9.48,1.37,-2],['Plant',7.65,.53],['Ottoman',8.37,.79]],
[['Bed',8.66,2.37,-2],['Nightstand',9.48,3.53],['Cabinet',9.48,.94,-2],['Plant',7.54,.54]],
[['Bed',8.66,2.39,-2],['Desk',8.96,.61],['Ottoman',8.93,1.24],['Nightstand',9.48,3.54]],
[['Bed',7.46,1.8,2],['Nightstand',6.67,.61],['Plant',8.43,.56],['Cabinet',9.48,3.15,-2]]]
let i=active%5,wx=i===4?9.43:6.69,wz=i===4?1.45:1.58,angle=i===4?-2:2
return [...base,...sets[i],...bedrooms[i],['Wardrobe',wx,wz,angle],['Loft',wx,wz,angle]].map(([n,x,z,a=0])=>({n,x:x*scale,z:z*scale,a:a*Math.PI/4,s:1,c:finish(n),...n=='TV unit'?{on:true}:{}}))}

function openLook(i){
save();active=i;build();let slot=slots[i]
data=slot?slot.data.map(p=>({...p,x:p.x*scale/slot.scale,z:p.z*scale/slot.scale})):initial()
undo=[];objects.visible=true;$('bare').textContent='Hide furniture';$('picker').close();refresh();updateLabel();if(walking&&!env.garden&&!clearPath(eye.position.x,eye.position.z))spawn()
}
function updateLabel(){$('preset').innerHTML='<i style="background:'+palette()[2]+'"></i> Looks';$('preset').title=palette()[0];$('current').textContent=palette()[0]}
function showLooks(){
let list=$('choices');list.innerHTML=''
looks.forEach(([name,desc,...colors],i)=>{
if(i===5&&!slots[5])return
let btn=document.createElement('button');btn.className=active===i?'chosen':''
btn.innerHTML='<span>'+[colors[0],colors[1],...finishes[i].slice(0,3)].map(c=>'<i style="background:'+c+'"></i>').join('')+'</span><b>'+name+(active===i?' ✓':'')+'</b><small>'+desc+'</small>'
btn.onclick=()=>openLook(i);list.append(btn)})
$('prior').hidden=!archives[active];$('restore').hidden=active===5;$('picker').showModal()}
let pendingDraw=0
function draw(){
if(pendingDraw){cancelAnimationFrame(pendingDraw);pendingDraw=0}
renderTour()}
function smoothLook(){eye.rotation.set(pitch,yaw,0,'YXZ');if(!pendingDraw)pendingDraw=requestAnimationFrame(()=>{pendingDraw=0;draw()})}
function select(p){
sel=p;selection(p);if(box){scene.remove(box);box.geometry.dispose();box.material.dispose();box=null}
$('edit').hidden=!p;document.querySelector('footer').style.display=p?'none':''
if(p){let [w,d]=sizeOf(p);box=new T.Box3Helper(new T.Box3().setFromObject(objects.children[data.indexOf(p)]),0x00795d);scene.add(box);$('paint').value=p.c;$('info').textContent=p.n+'  ·  '+Math.round(w*100)+' × '+Math.round(d*100)+' cm  ·  '+Math.round(p.s*100)+'%'}
draw()}
function save(){try{slots[active]={data,scale};localStorage.setItem('roomLooks8',JSON.stringify({active,slots,archives}))}catch{$('save').textContent='Session only'}$('undo').disabled=!undo.length}
const instances=new WeakMap()
function refresh(p){objects.clear();for(let q of data){let id=JSON.stringify([active,env.lamps,q]),cache=instances.get(q)
if(!cache||cache.id!==id){cache?.obj.traverse(o=>{if(o.userData.batch)o.geometry.dispose()});cache={id,obj:model(q)};instances.set(q,cache)}
cache.obj.visible=true;objects.add(cache.obj)}spinners=[];objects.traverse(o=>{if(o.userData.spin)spinners.push(o)});r.shadowMap.needsUpdate=true;lastReflect=0;select(p);save()}
function remember(){undo.push(JSON.stringify(data));if(undo.length>60)undo.shift()}
function clamp(p){let [w,d]=sizeOf(p),a=Math.abs(Math.sin(p.a)),b=Math.abs(Math.cos(p.a)),x=(w*b+d*a)/2+.065,z=(d*b+w*a)/2+.065;p.x=Math.max(x,Math.min(9.85*scale-x,p.x));p.z=Math.max(z,Math.min((p.x>6.25*scale?5.32:6.2)*scale-z,p.z))}
function add(n,q){if(walking&&q){begin({...q,x:q.x+.5,z:q.z+.4});return}remember();let [x,z]=rooms[$('room').value];if($('room').value=='Apartment')[x,z]=[1.92,4.47];let p=q?{...q,x:q.x+.36,z:q.z+.36}:{n,x,z,a:0,s:1,c:finish(n)};if(n=='Hob'&&!q){p.x=3.93;p.z=2}if(!q){if(n=='Devghar')Object.assign(p,{x:1.91,z:5.88,a:Math.PI});if(n=='Loft')Object.assign(p,{x:6.69,z:1.53,a:Math.PI/2});if(n=='Wall cabinet')Object.assign(p,{x:3.825,z:.72,a:Math.PI/2});p.x*=scale;p.z*=scale;if(n=='Washer')washer(p)}clamp(p);data.push(p);refresh(p)}
for(let cat of new Set(Object.values(catalog).map(a=>a.cat)))$('filter').add(new Option(cat))
let thumb=new T.Scene();light(thumb);r.setSize(140,99,false)
for(let [n,a] of Object.entries(catalog)){
let o=model({n,x:0,z:0,s:1,a:0,c:finish(n)});thumb.add(o)
let h=new T.Box3().setFromObject(o).max.y,l=Math.max(a.w*.75+a.d*.38,h*.73+a.d*.38+a.w*.2)
cam.position.set(4,n=='Hob'?11:5,8);cam.lookAt(0,h*.46,0);Object.assign(cam,{left:-l*1.35,right:l*1.35,top:l*.95,bottom:-l*.95});cam.updateProjectionMatrix();r.render(thumb,cam)
let btn=document.createElement('button');btn.innerHTML='<img alt="" src="'+canvas.toDataURL()+'">'+n;btn.onclick=()=>add(n);btn.dataset.cat=a.cat;$('items').append(btn);thumb.remove(o)}
$('filter').onchange=e=>{for(let btn of $('items').children)btn.hidden=e.target.selectedIndex&&btn.dataset.cat!=e.target.value}
ctrl=new OrbitControls(cam,canvas);ctrl.maxPolarAngle=1.51;ctrl.minZoom=.55;ctrl.maxZoom=7;ctrl.addEventListener('change',draw)
function fit(){
let W=canvas.clientWidth,H=canvas.clientHeight,aspect=W/H;r.setSize(W,H,false)
let [x,z,w,d]=rooms[$('room').value],side=topView?0:.29
dimensions();eye.aspect=aspect;eye.fov=aspect<.8?84:70;eye.updateProjectionMatrix();if(walking){draw();return}x*=scale;z*=scale;w*=scale;d*=scale;let l=Math.max((w+side*d)*1.06/aspect,(topView?d:(d+side*w)*.77+1.95)*1.06*H/Math.max(H*.65,H-98))/2
Object.assign(cam,{left:-l*aspect,right:l*aspect,top:l,bottom:-l,zoom:1});cam.updateProjectionMatrix()
ctrl.target.set(x,topView?0:.79,z);cam.position.copy(ctrl.target).add(topView?new T.Vector3(0,20,.0001):new T.Vector3(4,16,14));ctrl.enableRotate=!topView;ctrl.update();draw()}
new ResizeObserver(fit).observe(canvas)
let yaw=0,pitch=-.09,look=null,stick=null,sx=0,sz=0,keys={},last=0,frame=0
const starts=[[.66,5.83,-.19],[1.65,5.38,0],[4.91,3.24,0],[6.86,3.63,-.33],[4.87,4.65,Math.PI],[7.78,4.54,-Math.PI/2]]
const stops=[
['Entrance',.66,5.83,1.78,0,.82],['Devghar',1.48,4.40,1.91,5.88,1.55],['Lounge',2.5,3.62,.63,1.89,1.0],['Kitchen',4.83,3.63,4.89,.4,1.1],['Laundry',4.59,3.13,5.84,2.57,1.08],['Bedroom',6.95,3.46,8.7,1.95,1.04],['Loft',8.19,.54,6.69,1.53,1.88],['Ensuite',6.91,4.55,9.36,4.55,1.13]]
let stopIndex=0
function tour(delta){if(env.garden)garden();stand();select(null);cancelRuler();
stopIndex=(stopIndex+delta+stops.length)%stops.length
let [name,x,z,u,v,h]=stops[stopIndex];
if(stopIndex===6&&active===1){x=7.61;z=1.23}
if(stopIndex===6&&active===4){x=8.02;z=.58;u=9.43}
if(stopIndex===6&&active===3){x=7.91;z=.61}
if(stopIndex===2&&active===3){x=2.73;z=3.12}
$('stop').textContent=name
eye.position.set(x*scale,camHeight,z*scale)
yaw=v===undefined?0:Math.atan2(x-u,z-v)
pitch=v===undefined?-.13:Math.atan2(h-1.58,scale*Math.hypot(x-u,z-v))
$('room').value=['Apartment','Living room','Living room','Kitchen','Kitchen','Bedroom','Bedroom','Ensuite'][stopIndex];dimensions();pose()}
$('next').onclick=()=>tour(1);$('prev').onclick=()=>tour(-1)
function pose(){eye.rotation.set(pitch,yaw,0,'YXZ');draw()}
function spawn(){stopIndex=[0,2,3,5,7,7][Object.keys(rooms).indexOf($('room').value)]||0;$('stop').textContent='Tour';let [x,z,a]=starts[Object.keys(rooms).indexOf($('room').value)]||starts[0];eye.position.set(x*scale,camHeight,z*scale);yaw=a;pitch=-.09;pose()}
function clearPath(x,z){
if(env.garden)return x>-3.8*scale&&x<13.8*scale&&z<-.55*scale&&z>-18.2*scale&&Math.hypot(x/scale-1.15,z/scale+9.5)>1.98
for(let [i,u,v,w] of [[1,4.875,4.25,.88],[2,7.39,4.55,.88],[3,6.25,3.65,1.16]])if(!env.doors[i]&&Math.abs(x/scale-u)<(i==1?w/2:.17)&&Math.abs(z/scale-v)<(i==1?.17:w/2))return false
if(objects.visible&&data.some(p=>{if(['Rug','Wall cabinet','Loft','Hob','Devghar','Floor lamp','Plant'].includes(p.n))return false
let a=x-p.x,b=z-p.z,c=Math.cos(p.a),s=Math.sin(p.a),[w,d]=sizeOf(p)
return Math.abs(a*c-b*s)<w*.47&&Math.abs(a*s+b*c)<d*.47}))return false
if(objects.visible&&data.some(o=>o.n=='Washer'&&Math.hypot(x-o.x,z-o.z)<.46*o.s))return false
let a=x/scale,c=z/scale,p=.15/scale
if(a<p||c<p||a>9.85-p||c>(a>6.25?5.32:6.2)-p)return false
return !barriers.some(([u,v,w,d])=>Math.abs(a-u)<w/2+p&&Math.abs(c-v)<d/2+p)}
function step(t){
frame=0;if(!walking||returnPose||draft)return
let dt=Math.min(.045,(t-last)/1000);last=t
let side=sx+(keys.KeyD||0)-(keys.KeyA||0),front=sz+(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0)
yaw+=dt*1.65*((keys.ArrowLeft||0)-(keys.ArrowRight||0))
velocity+=(Math.min(1,Math.hypot(side,front))-velocity)*Math.min(1,dt*10);walkDist+=velocity*dt;eye.position.y=(env.garden?camHeight-3.42-lowerGarden:camHeight)+.014*Math.sin(walkDist*10)*velocity;let d=velocity*dt*1.52/Math.max(1,Math.hypot(side,front)),p=eye.position,dx=d*(Math.cos(yaw)*side-Math.sin(yaw)*front),dz=d*(-Math.sin(yaw)*side-Math.cos(yaw)*front)
if(clearPath(p.x+dx,p.z))p.x+=dx
if(clearPath(p.x,p.z+dz))p.z+=dz
pose();if(sx||sz||Object.values(keys).some(Boolean))animate()}
function animate(){if(!frame)frame=requestAnimationFrame(step)}
function resetStick(){stick=null;sx=sz=0;keys={};$('knob').style.transform=''}
window.onblur=resetStick
window.onkeydown=e=>{if(!walking||document.querySelector('dialog[open]')||$('picker').open||$('dialog').open||e.target.tagName=='SELECT')return;if(e.code=='Escape')return mode('three');if(/^(Key[WASD]|Arrow.*)$/.test(e.code)){e.preventDefault();keys[e.code]=1;animate()}}
window.onkeyup=e=>keys[e.code]=0
let padMove=e=>{if(e.pointerId!==stick)return;let rect=$('stick').getBoundingClientRect(),x=e.clientX-rect.left-52,z=e.clientY-rect.top-52,k=Math.max(30,Math.hypot(x,z));sx=x/k;sz=-z/k;$('knob').style.transform='translate('+sx*30+'px,'+(-sz*30)+'px)';animate()}
$('stick').onpointerdown=e=>{stick=e.pointerId;$('stick').setPointerCapture(stick);padMove(e)}
$('stick').onpointermove=padMove;$('stick').onlostpointercapture=resetStick
function mode(k){
closeDeck();body.classList.remove('clean');touchPoints.clear();pinch=0
if(media&&k!=='walk')media.stop()
if(env.garden)garden()
stand();endPlacement();cancelRuler()

select(null);objects.visible=true;$('bare').textContent='Hide furniture';walking=k=='walk';topView=k=='plan';ctrl.enabled=!walking;resetStick();look=null
document.body.classList.toggle('walking',walking)
for(let id of ['plan','three','walk'])$(id).classList.toggle('on',id==k)
scene.fog=walking?new T.FogExp2(0xd7e6ef,.021):null
scene.background=new T.Color(walking?'#c6e1f5':'#34373b')
build();fit();if(walking){spawn();if(!pulse)pulse=requestAnimationFrame(spinFrame);note('Tap furniture to edit · Hold to move',3200)}selection(null)}
for(let k of ['plan','three','walk'])$(k).onclick=()=>mode(k)
$('room').onchange=$('home').onclick=()=>{if(env.garden)garden();stand();select(null);cancelRuler();fit();if(walking)spawn();$('room').blur()}
$('bare').onclick=()=>{objects.visible=!objects.visible;$('bare').textContent=objects.visible?'Hide furniture':'Show furniture';draw()}
function dimensions(){
let [x,z,w,d]=rooms[$('room').value]
$('dims').textContent='≈ '+((w-.14)*scale).toFixed(2)+' × '+((d-.14)*scale).toFixed(2)+' m · Scale'
}
$('dims').onclick=()=>{$('width').value=(scale*3.41).toFixed(2);$('dialog').showModal()}
$('apply').onclick=()=>{let n=+$('width').value/3.41;if(n<.76||n>1.4||!n)return;for(let p of data){p.x*=n/scale;p.z*=n/scale}scale=n;undo=[];try{localStorage.setItem('roomScale',scale)}catch{}$('dialog').close();refresh();mode(walking?'walk':topView?'plan':'three')}
$('walls').onclick=()=>{high=!high;$('walls').textContent=high?'Walls ↓':'Walls ↑';build();draw()}
for(let k of ['plus','minus'])$(k).onclick=()=>{cam.zoom=T.MathUtils.clamp(cam.zoom*(k=='plus'?1.25:.8),.55,7);cam.updateProjectionMatrix();draw()}
$('undo').onclick=()=>{if(undo.length){data=JSON.parse(undo.pop());refresh()}}
$('empty').onclick=()=>{remember();data=[];refresh()}
$('preset').onclick=showLooks
$('restore').onclick=()=>{remember();data=initial();objects.visible=true;$('bare').textContent='Hide furniture';$('picker').close();refresh()}
$('closeEdit').onclick=()=>select(null)
$('copy').onclick=()=>add(sel.n,sel)
$('del').onclick=()=>{remember();data.splice(data.indexOf(sel),1);refresh()}
for(let k of ['turn','grow','shrink','paint'])$(k)[k=='paint'?'onchange':'onclick']=()=>{remember();if(k=='turn')sel.a+=Math.PI/4;else if(k=='paint')sel.c=$('paint').value;else sel.s=T.MathUtils.clamp(sel.s+(k=='grow'?.05:-.05),.4,2);clamp(sel);refresh(sel)}
$('photo').onclick=()=>{select(null);draw();let a=document.createElement('a');a.href=canvas.toDataURL();a.download='Roomform.png';a.click();draw()}
const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0)
function point(e){let t=canvas.getBoundingClientRect();ray.setFromCamera({x:2*(e.clientX-t.left)/t.width-1,y:1-2*(e.clientY-t.top)/t.height},cam);return ray.ray.intersectPlane(plane,new T.Vector3())}
let drag
canvas.addEventListener('pointerdown',e=>{
if(walking){
e.stopImmediatePropagation();canvas.setPointerCapture(e.pointerId)
if(!draft&&pinchStart(e))return
if(draft){slide(e.clientX,e.clientY);look=[e.pointerId,e.clientX,e.clientY,true];return}
look=[e.pointerId,e.clientX,e.clientY,false,e.clientX,e.clientY]
clearTimeout(dragTimer)
if(!body.classList.contains('clean')&&!env.garden&&!returnPose&&!ruler)dragTimer=setTimeout(()=>{if(look&&!look[3]&&look[0]===e.pointerId){let p=hitAt(e.clientX,e.clientY).p;if(p){look[3]=true;begin({...p},p)}}},430)
return}
if(drag||e.button)return
let v=point(e),hit=ray.intersectObjects(objects.children).find(h=>h.object.material!==sm)
if(!hit){select(null);return}
e.stopImmediatePropagation();canvas.setPointerCapture(e.pointerId);let parent=hit.object;while(parent&&!parent.userData.p)parent=parent.parent;if(!parent)return;let p=parent.userData.p;select(p);drag={id:e.pointerId,x:p.x-v.x,z:p.z-v.z,moved:false}
},true)
canvas.addEventListener('pointermove',e=>{if(walking){if(pinchDrag(e))return;if(look&&look[0]==e.pointerId){if(draft)return slide(e.clientX,e.clientY)
if(Math.hypot(e.clientX-look[4],e.clientY-look[5])>5)look[3]=true
if(!look[3])return
yaw+=(e.clientX-look[1])*.004;pitch=T.MathUtils.clamp(pitch+(e.clientY-look[2])*.0038,-1.32,1.32);look[1]=e.clientX;look[2]=e.clientY;smoothLook()}return}if(!drag||drag.id!=e.pointerId||!sel)return;let v=point(e);if(!drag.moved){remember();drag.moved=true}sel.x=v.x+drag.x;sel.z=v.z+drag.z;clamp(sel);let o=objects.children[data.indexOf(sel)];o.position.set(sel.x,0,sel.z);box.box.setFromObject(o);draw()})
canvas.onpointerup=e=>{lift(e);clearTimeout(dragTimer);if(walking&&look?.[0]===e.pointerId&&!look[3])tapAt(e.clientX,e.clientY)}
canvas.onlostpointercapture=e=>{lift(e);if(look?.[0]==e.pointerId)look=null;if(drag?.id==e.pointerId){drag=null;save()}}
const body=document.body
let noticeTimer,replaceTarget,dragTimer,gap=1.65,oldUnit=100,back=null
function note(msg,ms=2800){clearTimeout(noticeTimer);$('notice').textContent=msg;$('notice').style.display=msg?'block':'none';if(ms)noticeTimer=setTimeout(()=>note(''),ms)}
function rayAt(x,y){
let t=canvas.getBoundingClientRect();ray.setFromCamera({x:2*(x-t.left)/t.width-1,y:1-2*(y-t.top)/t.height},eye)}
function atFloor(x,y){rayAt(x,y);return ray.ray.intersectPlane(plane,new T.Vector3())}
function hitAt(x,y){
rayAt(x,y)
let hits=ray.intersectObjects([shell,...(objects.visible?[objects]:[])]).filter(h=>h.object.material!==sm&&(!h.object.material.transparent||h.object.userData.action))
if(!hits.length)return {}
let a=hits[0].object
while(a&&!a.userData.p&&a.userData.door==null&&!a.userData.action)a=a.parent
return a?.userData||{}}
function tapAt(x,y){
if(body.classList.contains('clean'))return
if(ruler)return mark(x,y)
if(env.garden||returnPose||draft)return
let h=hitAt(x,y)
if(h.action=='drawer'){if(drawers.has(h.key))drawers.delete(h.key);else drawers.add(h.key);rebuild();return}
if(h.action=='glass')return $('glass').onclick()
if(h.action=='curtain'){env.curtain=(env.curtain+1)%3;$('curtain').selectedIndex=env.curtain;rebuild();return}
if(h.action=='switch'){env.lamps[h.zone]=!env.lamps[h.zone];rebuild();return}
if(h.door!=null){door(h.door);return}
select(h.p||null)
}
function gallery(replace){
if(env.garden)return note('Return indoors to edit')
replaceTarget=replace?sel:null
$('galTitle').textContent=replace?'Replace '+sel.n:'Add furniture'
$('gallery').showModal()}
for(let [i,n] of Object.keys(catalog).entries()){
let btn=$('items').children[i].cloneNode(true)
btn.onclick=()=>{$('gallery').close();let t=replaceTarget,p={n,x:t?.x||0,z:t?.z||0,a:t?t.a:Math.round((yaw+Math.PI)/(Math.PI/4))*Math.PI/4,s:1,c:finish(n)}
if(!walking){remember();data[data.indexOf(t)]=p;refresh(p);return}
if(!t&&pitch>-.39){pitch=-.47;pose()}begin(p,t);if(!t)ahead()}
$('goods').append(btn)}
function bounds(p){
let [w,d]=sizeOf(p),c=Math.abs(Math.cos(p.a)),s=Math.abs(Math.sin(p.a))
return [(w*c+d*s)/2,(w*s+d*c)/2]}
function valid(p){
let [w,d]=bounds(p),{x,z}=p
if(x-w<.06*scale||x+w>9.79*scale||z-d<.06*scale||z+d>(x+w>6.25*scale?5.26:6.14)*scale)return false
let upper=['Hob','Wall cabinet','Loft'].includes(p.n)
for(let [u,v,a,b] of barriers){
if(upper&&a==.61)continue
if(Math.abs(x-u*scale)<w+a*scale*.5-.016&&Math.abs(z-v*scale)<d+b*scale*.5-.016)return false}
if(p.n=='Rug')return true
for(let q of data){
if(q===p||q===draft?.old||q.n=='Rug')continue
let [a,b]=bounds(q)
if(Math.abs(q.x-x)>=a+w-.025||Math.abs(q.z-z)>=b+d-.025)continue
let h=draft?.obj&&draft.p===p?draft.height:null
if(h){let target=objects.children[data.indexOf(q)],bb=new T.Box3().setFromObject(target)
if(bb.max.y<=h.min.y+.02||bb.min.y>=h.max.y-.02)continue}
return false}
return true}
function begin(p,old=null){
objects.visible=true;select(null);let o=model(p);scene.add(o)
if(old)objects.children[data.indexOf(old)].visible=false
let height=new T.Box3().setFromObject(o)
let outline=new T.Box3Helper(height,0x56ef9a);outline.material.depthTest=false;outline.material.transparent=true;outline.renderOrder=100;scene.add(outline)
draft={p,old,obj:o,height,outline};body.classList.add('placing');gap=1.65;updateDraft()}
function updateDraft(){
let {p,obj,outline,height}=draft
obj.position.set(p.x,0,p.z);obj.rotation.y=p.a;height.setFromObject(obj)
let ok=valid(p)
outline.material.color.set(ok?0x47ff9f:0xff4e55);$('status').style.color=ok?'#7ef2b6':'#ff9292'
$('status').textContent=(ok?'Ready · ':'Overlap · ')+p.n+' · Drag on floor to move'
$('place').disabled=!ok;draw()}
function ahead(){draft.p.x=eye.position.x-gap*Math.sin(yaw);draft.p.z=eye.position.z-gap*Math.cos(yaw);updateDraft()}
function slide(x,y){let v=atFloor(x,y);if(!v||v.distanceTo(eye.position)>12)return
draft.p.x=v.x;draft.p.z=v.z;updateDraft()}
function endPlacement(commit=false){
if(!draft)return
let {p,old,obj,outline}=draft
if(commit&&!valid(p))return
scene.remove(obj,outline);outline.geometry.dispose();outline.material.dispose();draft=null
body.classList.remove('placing')
if(commit){remember();if(old)data[data.indexOf(old)]=p;else data.push(p)}
refresh(commit?p:old)}
$('move').onclick=()=>begin({...sel},sel)
$('replace').onclick=()=>gallery(true)
$('addBtn').onclick=()=>gallery(false)
$('pturn').onclick=()=>{draft.p.a+=Math.PI/4;updateDraft()}
$('pnear').onclick=()=>{gap=Math.max(.54,gap-.25);ahead()}
$('pfar').onclick=()=>{gap=Math.min(5,gap+.25);ahead()}
$('cancel').onclick=()=>endPlacement()
$('place').onclick=()=>endPlacement(true)
$('spec').onclick=()=>{let [w,d]=sizeOf(sel);oldUnit=$('unit').selectedIndex?1/.3048:100;$('cw').value=(w*oldUnit).toFixed(2);$('cd').value=(d*oldUnit).toFixed(2);$('finish').value=sel.material||'';$('err').textContent='';$('custom').showModal()}
$('unit').onchange=()=>{let u=$('unit').selectedIndex?1/.3048:100;for(let id of ['cw','cd'])$(id).value=(+$(id).value*u/oldUnit).toFixed(3);oldUnit=u}
$('applySize').onclick=()=>{let w=+$('cw').value/oldUnit,d=+$('cd').value/oldUnit
if(Math.min(w,d)<.08||Math.max(w,d)>5)return $('err').textContent='Enter dimensions between 8 and 500 cm.'
let p={...sel,w:w/sel.s,d:d/sel.s,material:$('finish').value};$('custom').close()
if(walking&&(Math.abs(sizeOf(sel)[0]-w)>.001||Math.abs(sizeOf(sel)[1]-d)>.001))begin(p,sel)
else{remember();Object.assign(sel,p);refresh(sel)}}
const actions={'TV unit':['TV on','TV off'],Washer:['Start','Stop'],Devghar:['Light diya','Extinguish'],Nightstand:['Lamp on','Lamp off'],'Floor lamp':['Lamp on','Lamp off'],Bed:['Lie down'],Sofa:['Sit'],Armchair:['Sit'],Chair:['Sit'],Loveseat:['Sit']}
for(let n of ['Cabinet','Wardrobe','Fridge','Wall cabinet','Loft'])actions[n]=['Open','Close']
function state(p){return p.on??['Devghar','Nightstand','Floor lamp'].includes(p.n)}
function selection(p){
if(p)closeDeck()
body.classList.toggle('editing',!!p&&walking)
$('move').hidden=!walking
let a=actions[p?.n];$('use').hidden=!a||(!walking&&a.length==1)
if(a)$('use').textContent=a[state(p)?1:0]||a[0]}
function viewpoint(){return {pos:eye.position.clone(),yaw,pitch}}
function resume(v){eye.position.copy(v.pos);yaw=v.yaw;pitch=v.pitch;pose()}
$('use').onclick=()=>{
if(actions[sel.n].length==1){
let p=sel;returnPose=viewpoint();select(null);body.classList.add('resting')
let bed=p.n=='Bed',z=bed?-.6:0
eye.position.set(p.x+z*Math.sin(p.a),bed?.88:1.14,p.z+z*Math.cos(p.a));yaw=p.a+Math.PI;pitch=bed?.8:-.12;pose();return}
remember();sel.on=!state(sel);refresh(sel);if(sel.n=='Washer')note(sel.on?'Wash cycle started':'Washer stopped')}
function stand(){if(!returnPose)return;body.classList.remove('resting');resume(returnPose);returnPose=null}
$('rise').onclick=stand
function startRuler(){select(null);ruler=true;body.classList.add('measuring');$('more').close();note('Tap two floor points · Tap Tools to cancel',0)}
function cancelRuler(){if(guide){scene.remove(guide);guide.geometry.dispose();guide=null}measureA=null;ruler=false;body.classList.remove('measuring');note('');draw()}
function mark(x,y){let v=atFloor(x,y)
if(!v||v.distanceTo(eye.position)>12)return note('Look down and tap the floor')
v.y=.03
if(!measureA){measureA=v;note('Tap the second floor point',0);return}
if(guide)return cancelRuler()
let len=measureA.distanceTo(v)
guide=new T.Line(new T.BufferGeometry().setFromPoints([measureA,v]),new T.LineBasicMaterial({color:0xffc04f,depthTest:false,transparent:true}));guide.renderOrder=200;scene.add(guide)
note('≈ '+(len*100).toFixed(1)+' cm  /  '+(len/.3048).toFixed(2)+' ft · Tap to clear',0);draw()}
function rebuild(){build();refresh(sel);pose();remoteSync()}
function door(i){env.doors[i]=!env.doors[i];rebuild();labels()}
function labels(){remoteSync();
$('lampKeys').innerHTML='';$('doorKeys').innerHTML=''
for(let i=0;i<4;i++){let b=document.createElement('button');b.className=env.lamps[i]?'on':'';b.textContent=['Living','Bedroom','Kitchen','Baths'][i]+(env.lamps[i]?' · On':' · Off');b.onclick=()=>{env.lamps[i]=!env.lamps[i];rebuild();labels()};$('lampKeys').append(b)
let d=document.createElement('button');d.textContent=['Entry','Washroom','Ensuite','Bedroom'][i]+(env.doors[i]?' · Open':' · Shut');d.onclick=()=>door(i);$('doorKeys').append(d)}
$('glass').textContent=env.glass?'Close windows':'Slide windows open'}
$('toolsBtn').onclick=()=>{labels();$('amb').showModal()}
$('glass').onclick=()=>{env.glass=!env.glass;rebuild();labels()}
$('up').onclick=()=>{$('amb').close();if(env.garden)garden();tour(0-stopIndex);eye.position.set(1.69*scale,1.53,4.77*scale);yaw=0;pitch=.59;pose()}
$('moreBtn').onclick=()=>{if(ruler)return cancelRuler();$('revert').disabled=!undo.length;$('yard').textContent=env.garden?'Return home':'Visit garden';$('more').showModal()}
for(let id of ['time','temp','fan','curtain','quality'])$(id).onchange=()=>{
env[id]=$(id).selectedIndex
if(id=='quality'){r.setPixelRatio(Math.min(devicePixelRatio,[1,1.45,2][env.quality]));fit();if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
rebuild()}
$('gardenStop').onclick=()=>{if(env.garden)garden();select(null);eye.position.set(1.84*scale,1.58,.58*scale);yaw=-.3;pitch=-.91;pose();note('Garden below · Tools → Visit garden')}
function garden(){
select(null);env.garden=!env.garden
if(env.garden){back=viewpoint();eye.position.set(4.95*scale,camHeight-3.42-lowerGarden,-2.21*scale);pitch=-.14;yaw=-.25;note('Garden · Use Tools to return home')}
else if(back)resume(back)
body.classList.toggle('garden',env.garden);rebuild()}
$('yard').onclick=()=>{$('more').close();garden()}
$('measure').onclick=()=>{if(env.garden)return;startRuler()}
for(let [id,action] of [['revert','undo'],['take','photo'],['hide','bare'],['styles','preset']])$(id).onclick=()=>{$('more').close();$(action).onclick()}
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen?.();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>note('Browser fullscreen unavailable'));else note('Use Add to Home Screen for more space')}
$('full').onclick=fullscreen
function capture(){
$('more').close()
if(media){media.stop();return}
if(!canvas.captureStream||!window.MediaRecorder)return note('Recording is unavailable in this browser')
try{let stream=canvas.captureStream(25),chunks=[],rec=new MediaRecorder(stream)
rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
rec.onstop=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));a.download='Roomform-tour.'+(rec.mimeType.includes('mp4')?'mp4':'webm');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);stream.getTracks().forEach(t=>t.stop());media=null;body.classList.remove('capturing');$('record').textContent='Record tour'}
rec.start(1000);media=rec;body.classList.add('capturing');$('record').textContent='Stop recording'}catch{note('Unable to record on this browser')}}
$('record').onclick=$('endRec').onclick=capture
function preview(id){
let before=active,old=data;active=+$(id).value
try{let slot=slots[active];data=slot?slot.data.map(p=>({...p,x:p.x*scale/slot.scale,z:p.z*scale/slot.scale})):initial();build();objects.clear();for(let p of data)objects.add(model(p));lastReflect=0;draw();$(id+'Pic').src=canvas.toDataURL('image/jpeg',.88)}
finally{active=before;data=old;build();refresh();lastReflect=0;draw()}}
for(let id of ['left','right']){looks.slice(0,5).forEach(([n],i)=>$(id).add(new Option(n,i)));$(id).onchange=()=>preview(id)}
$('compare').onclick=()=>{$('more').close();select(null);objects.visible=true;$('left').value=active%5;$('right').value=(active+1)%5;preview('left');preview('right');$('split').showModal()}

const touchPoints=new Map()
let pinch=0,originalZoom=1
function separation(){let [a,b]=touchPoints.values();return Math.hypot(a.x-b.x,a.y-b.y)}
function zoomTo(z){eye.zoom=T.MathUtils.clamp(z,.8,2.6);eye.updateProjectionMatrix();$('zoomLabel').textContent=eye.zoom.toFixed(1)+'×';lastReflect=0;draw()}
function pinchStart(e){
touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY})
if(touchPoints.size<2)return false
clearTimeout(dragTimer);look=null;pinch=Math.max(5,separation());originalZoom=eye.zoom;return true}
function pinchDrag(e){if(!touchPoints.has(e.pointerId))return false
touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY})
if(!pinch)return false
if(touchPoints.size>=2)zoomTo(originalZoom*separation()/pinch)
return true}
function lift(e){touchPoints.delete(e.pointerId);if(!touchPoints.size)pinch=0}
function closeDeck(){body.classList.remove('viewing','remote')}
$('viewPanel').onclick=()=>{body.classList.remove('remote');body.classList.toggle('viewing')}
$('lightPanel').onclick=()=>{body.classList.remove('viewing');body.classList.toggle('remote')}
$('clean').onclick=()=>{closeDeck();body.classList.add('clean')}
$('bringBack').onclick=()=>body.classList.remove('clean')
for(let id of ['vclose','rclose'])$(id).onclick=closeDeck
for(let [id,x,y] of [['vleft',1,0],['vright',-1,0],['vup',0,1],['vdown',0,-1]])$(id).onclick=()=>{yaw+=x*.42;pitch=T.MathUtils.clamp(pitch+y*.24,-1.32,1.32);pose()}
$('zin').onclick=()=>zoomTo(eye.zoom+.2);$('zout').onclick=()=>zoomTo(eye.zoom-.2)
function heightChange(v){camHeight=+v;eye.position.y=(env.garden?-3.42-lowerGarden:0)+camHeight;$('heightNum').textContent=camHeight.toFixed(2)+' m';pose()}
$('vheight').oninput=e=>heightChange(e.target.value)
$('vreset').onclick=()=>{zoomTo(1);pitch=-.09;yaw=0;$('vheight').value=1.58;heightChange(1.58)}
$('allLooks').onclick=()=>{closeDeck();showLooks()}
function dimLights(render=true){
let k=env.brightness
shell.traverse(o=>{if(o.isPointLight){o.userData.base??=o.intensity;o.intensity=o.userData.base*k}
if(o.userData.led)o.material.color.set(tone()).multiplyScalar(k)
if(o.userData.halo)o.material.opacity=o.userData.halo*k})
$('lightNum').textContent=Math.round(k*100)+'%';if(render)draw()}
$('dim').oninput=e=>{env.brightness=e.target.value/100;dimLights()}
function remoteSync(){
for(let i=0;i<4;i++)$('switch'+i).classList.toggle('on',env.lamps[i])
for(let i=0;i<5;i++)$('hue'+i).classList.toggle('on',i===env.temp)}
for(let i=0;i<4;i++)$('switch'+i).onclick=()=>{env.lamps[i]=!env.lamps[i];rebuild();remoteSync()}
for(let i=0;i<5;i++)$('hue'+i).onclick=()=>{env.temp=i;$('temp').selectedIndex=i;rebuild();remoteSync()}
$('master').onclick=()=>{env.lamps.fill(!env.lamps.some(Boolean));rebuild();remoteSync()}
$('prior').onclick=()=>{let slot=archives[active];if(!slot)return;remember();data=slot.data.map(p=>({...p,x:p.x*scale/slot.scale,z:p.z*scale/slot.scale}));$('picker').close();refresh()}
remoteSync()

$('quality').selectedIndex=env.quality
try{
let saved=JSON.parse(localStorage.getItem('roomform2')),old=JSON.parse(localStorage.getItem('roomform1'))
data=saved||null
const previous=()=>[['Rug',1.62,2.62],['Sofa',.57,2.63,2],['TV unit',3,1.81,-2],['Coffee table',1.56,2.49,2],['Plant',.5,.55],['Armchair',1.68,.85,0],['Floor lamp',.4,4.19],['Fridge',2.86,5.11],['Hob',5.58,1.91],['Bed',8.2,1.93,-2],['Nightstand',9,.69],['Nightstand',9,3.14],['Wardrobe',6.41,1.53,2],['Plant',7.08,.48],['Washer',5.44,5.13,4],['Basin',6.51,5.21,4],['Toilet',8.79,5.13,4]].map(([n,x,z,a=0])=>({n,x,z,a:a*Math.PI/4,s:1,c:catalog[n].c}))
if(!saved&&old&&JSON.stringify(old)!==JSON.stringify(previous())){
data=old.map(p=>{p.x*=9.85/9.35;p.z*=p.x>6.25?5.32/5.6:6.2/5.6;clamp(p);return p})}
}catch{data=null}
if(!slots[5]&&data){for(let p of data)if(p.n=='Washer'&&p.z>4.24*scale)washer(p);slots[5]={data,scale}}
let entry=slots[active]
data=entry?entry.data.map(p=>({...p,x:p.x*scale/entry.scale,z:p.z*scale/entry.scale})):initial()
updateLabel();fit();refresh()

if(mobile){
mode('walk')
document.addEventListener('pointerup',e=>{if(e.target===$('full')||document.fullscreenElement)return
let root=document.documentElement,request=root.requestFullscreen||root.webkitRequestFullscreen
if(request)try{request.call(root,{navigationUI:'hide'})?.catch(()=>{})}catch{}
},{once:true})
}

document.addEventListener('fullscreenchange',()=>requestAnimationFrame(fit));
