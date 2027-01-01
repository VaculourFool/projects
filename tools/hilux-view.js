import {WebGLRenderer,Scene,PerspectiveCamera,HemisphereLight,DirectionalLight,Mesh,CircleGeometry,MeshBasicMaterial,CanvasTexture,SRGBColorSpace} from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
const $=i=>document.getElementById(i),view=$('view'),poster=$('poster'),note=$('note');
const fail=t=>{note.textContent=t;note.hidden=false};
let r;
try{r=new WebGLRenderer({antialias:true,alpha:true})}catch{fail('This browser can’t show 3D, so here is a picture.')}
if(r){
 r.outputColorSpace=SRGBColorSpace;r.setPixelRatio(Math.min(devicePixelRatio,2));
 const s=new Scene(),c=new PerspectiveCamera(35,1,.05,60),o=new OrbitControls(c,r.domElement);
 s.add(new HemisphereLight(0xffffff,0x8a7a66,1.9));
 for(const [i,p] of [[1.1,[-3,6,4]],[.5,[5,3,-4]]]){const l=new DirectionalLight(0xffffff,i);l.position.set(...p);s.add(l)}
 const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d'),gr=g.createRadialGradient(128,128,20,128,128,128);
 gr.addColorStop(0,'rgba(0,0,0,.42)');gr.addColorStop(.65,'rgba(0,0,0,.16)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);
 const sh=new Mesh(new CircleGeometry(1,48),new MeshBasicMaterial({map:new CanvasTexture(cv),transparent:true,depthWrite:false}));
 sh.rotation.x=-Math.PI/2;sh.scale.set(2.9,1.3,1);sh.position.set(1.5,-.045,0);s.add(sh);
 o.target.set(1.5,.72,0);o.enablePan=false;o.enableDamping=true;o.maxPolarAngle=1.56;

 const fit=()=>{const w=innerWidth,h=innerHeight,a=w/h;r.setSize(w,h);c.aspect=a;c.updateProjectionMatrix();
  const d=Math.max(5.9,2.55/Math.tan(c.fov*Math.PI/360)/a);o.minDistance=2.2;o.maxDistance=d*1.5;return d};
 const d=fit();const dir=[-.52,.3,.8],n=Math.hypot(...dir);c.position.set(1.5+dir[0]/n*d,.72+dir[1]/n*d,dir[2]/n*d);

 addEventListener('resize',fit);
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 o.autoRotate=!calm;o.autoRotateSpeed=.8;
 const stop=()=>{o.autoRotate=false};o.addEventListener('start',stop);
 view.addEventListener('keydown',e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[e.key];
  if(k){e.preventDefault();stop();const v=c.position.clone().sub(o.target),R=v.length(),t=Math.atan2(v.x,v.z)+k[0],p=Math.min(1.56,Math.max(.1,Math.acos(v.y/R)+k[1]));
   c.position.set(o.target.x+R*Math.sin(p)*Math.sin(t),o.target.y+R*Math.cos(p),o.target.z+R*Math.sin(p)*Math.cos(t))}
  else if(e.key==='+'||e.key==='='||e.key==='-'){stop();c.position.sub(o.target).multiplyScalar(e.key==='-'?1.1:.9).add(o.target)}});
 new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load('hilux.glb',m=>{
  m.scene.traverse(x=>{if(x.material?.transparent){x.material.depthWrite=false;x.renderOrder=2}if(x.material?.map)x.material.map.anisotropy=4});
  s.add(m.scene);view.append(r.domElement);r.setAnimationLoop(()=>{o.update();r.render(s,c)});
  requestAnimationFrame(()=>requestAnimationFrame(()=>{document.body.classList.add('ready')}))
 },e=>{const t=e.total||SIZE;$('bar').style.transform=`scaleX(${Math.min(1,e.loaded/t)})`},()=>fail('The scan didn’t load. Reload the page to try again.'));
}
