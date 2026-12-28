/* Procedural Three.js architectural vignette. Gracefully degrades without WebGL/CDN. */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
const host=document.getElementById('three-scene');
if(host && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
try{
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.1,100),renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setSize(host.clientWidth,host.clientHeight);host.appendChild(renderer.domElement);
scene.add(new THREE.AmbientLight(0xc2d6e8,1.5));const sun=new THREE.DirectionalLight(0xffdcaa,3);sun.position.set(5,9,6);scene.add(sun);const group=new THREE.Group();scene.add(group);
const material=(color,metalness=.1)=>new THREE.MeshStandardMaterial({color,roughness:.55,metalness});const stone=material(0x9aabb4),dark=material(0x213747),glass=material(0x366078,.5),gold=material(0xd3b778,.7),green=material(0x557b68);
function box(w,h,d,x,y,z,mat){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);group.add(m);return m}
box(5.7,.3,4.2,0,-.18,0,dark);box(2.25,7,2.1,-.7,3.5,0,stone);box(1.65,4.8,1.9,1.28,2.4,-.15,stone);box(2.5,.18,2.35,-.7,7.1,0,gold);box(1.9,.16,2.1,1.28,4.9,-.15,gold);
for(let floor=0;floor<15;floor++){let y=.43+floor*.43;if(y>6.8)break;for(let side of [-1,1])for(let z of [-.69,.02,.73]){box(.035,.28,.48,-.7+side*1.145,y,z,glass)}for(let x of [-1.42,-.86,-.30])box(.43,.27,.04,x,y,1.067,glass);if(floor%3===0)box(2.35,.045,2.22,-.7,y-.18,0,gold)}
for(let floor=0;floor<10;floor++){let y=.38+floor*.43;if(y>4.65)break;for(let x of [.73,1.27,1.81])box(.42,.27,.04,x,y,.81,glass);if(floor%2===0)box(1.75,.04,2.05,1.28,y-.18,-.15,gold)}
for(let i=0;i<6;i++){let x=-2.3+i*.82;box(.3,.18,.3,x,.04,1.58,green)}
const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:0x122d3f,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.35;scene.add(ground);camera.position.set(10,7,13);camera.lookAt(0,3,0);
function resize(){const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}window.addEventListener('resize',resize);resize();let running=true;document.addEventListener('visibilitychange',()=>{running=!document.hidden;if(running)requestAnimationFrame(tick)});let frame=0;function tick(){if(!running)return;const scroll=Math.min(window.scrollY/window.innerHeight,1.5);group.rotation.y=-.3+Math.sin(frame*.003)*.06+scroll*.32;group.position.y=-scroll*.35;camera.position.x=10-scroll*2;camera.lookAt(0,3-scroll*.2,0);renderer.render(scene,camera);frame++;requestAnimationFrame(tick)}tick();
}catch(err){console.warn('3D preview unavailable:',err)}
}
