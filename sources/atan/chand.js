function chandelier(p){if(!MODELS.Chandelier_02)return false;const top=p[1]-.55,c=place('Chandelier_02',p[0],top-.91*1.5,p[2],.3,{s:1.5,cast:false});
  c.traverse(m=>{if(m.isMesh){const q=m.material=m.material.clone();if(/shade|lamp|glass|fabric/i.test(q.name+m.name)||(q.color&&q.color.r>.6&&q.color.g>.6)){q.emissive=new THREE.Color(0xffc37a);q.emissiveIntensity=.55;if(q.map)q.emissiveMap=q.map}}});
  const cord=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.56,6),mat({color:new THREE.Color('#6b5a35'),metalness:.6,roughness:.4}));cord.position.set(p[0],p[1]-.28,p[2]);W3.add(cord);
  const rose=new THREE.Mesh(new THREE.CylinderGeometry(.09,.06,.05,16),mat({color:new THREE.Color('#8a7444'),metalness:.6,roughness:.4}));rose.position.set(p[0],p[1]-.025,p[2]);W3.add(rose);return true}
