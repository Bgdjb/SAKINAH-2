import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function NoorScene({tint="#d8b66a"}:{tint?:string}){
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const root=host.current;if(!root)return;
  const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x0b1d17,.075);
  const camera=new THREE.PerspectiveCamera(45,1,.1,100);camera.position.set(0,2.8,8);camera.lookAt(0,1,0);
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:false,powerPreference:"low-power"});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setSize(root.clientWidth,root.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;root.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xe8dfbd,0x18372b,2));
  const light=new THREE.PointLight(new THREE.Color(tint),18,18);light.position.set(0,3,1);scene.add(light);
  const floor=new THREE.Mesh(new THREE.CircleGeometry(5,48),new THREE.MeshStandardMaterial({color:0x17392d,roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.15;scene.add(floor);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.45,.13,8,48),new THREE.MeshStandardMaterial({color:new THREE.Color(tint),metalness:.45,roughness:.35,emissive:new THREE.Color(tint),emissiveIntensity:.18}));ring.position.set(0,1.55,0);scene.add(ring);
  const inner=new THREE.Mesh(new THREE.CircleGeometry(1.3,48),new THREE.MeshBasicMaterial({color:0x224c3a,transparent:true,opacity:.55,side:THREE.DoubleSide}));inner.position.set(0,1.55,-.04);scene.add(inner);
  const pillars:THREE.Mesh[]=[];for(let i=0;i<2;i++){const pillar=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,2.7,8),new THREE.MeshStandardMaterial({color:0xb18a4b,metalness:.25,roughness:.7}));pillar.position.set(i===0?-1.55:1.55,1.2,0);scene.add(pillar);pillars.push(pillar);}
  const stars:THREE.Mesh[]=[];const starMat=new THREE.MeshBasicMaterial({color:new THREE.Color(tint)});
  for(let i=0;i<24;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.025+(i%3)*.012,6,6),starMat);s.position.set((Math.random()-.5)*7,Math.random()*4+.2,(Math.random()-.5)*3-1);scene.add(s);stars.push(s);}
  let frame=0;let raf=0;let alive=true;
  const resize=()=>{if(!root.clientWidth||!root.clientHeight)return;camera.aspect=root.clientWidth/root.clientHeight;camera.updateProjectionMatrix();renderer.setSize(root.clientWidth,root.clientHeight);};
  const observer=new ResizeObserver(resize);observer.observe(root);
  const animate=()=>{if(!alive)return;frame+=.008;ring.rotation.y=Math.sin(frame*.7)*.08;ring.rotation.z=Math.sin(frame)*.025;inner.rotation.z=-ring.rotation.z;stars.forEach((s,i)=>{s.position.y+=Math.sin(frame+i)*.0007;});renderer.render(scene,camera);raf=requestAnimationFrame(animate);};animate();
  return()=>{alive=false;cancelAnimationFrame(raf);observer.disconnect();scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=o.material;if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose();}});renderer.dispose();renderer.domElement.remove();};
 },[tint]);
 return <div className="noor-scene" ref={host} aria-label="مشهد ثلاثي الأبعاد لبوابة رحلة النور"/>;
}
