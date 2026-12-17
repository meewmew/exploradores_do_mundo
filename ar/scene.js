import { geographicName } from "../assets/geographic-articles.js";
import { createStandaloneRepository, discoverFromMarker, initialARTransform, updateARGesture, applyARTransformAction, resolveARSceneModel } from './domain.js?v=zoom6';
const ids=['africa','america','antartida','asia','europa','oceania'];
const params=new URLSearchParams(location.search), id=params.get('continente'), modelPath=params.get('model'),countryId=params.get('pais');
const markerLibrary=new URL('../vendor/ar-3.4.7.js',import.meta.url);
const sceneModel=resolveARSceneModel(id,countryId,modelPath);
const continentalTerrain=sceneModel?.kind==='continent'&&modelPath===`models/${id}-terrain.glb`,terrainVersion=modelPath?.endsWith('-terrain.glb')?new URL(import.meta.url).search:'';
const continentNames={africa:'África',america:'América',antartida:'Antártida',asia:'Ásia',europa:'Europa',oceania:'Oceania'};
const embedded=window.parent!==window,origin=location.origin,repo=embedded?null:createStandaloneRepository(params.get('preview')==='1');
const status=document.querySelector('#status');
// A barcode has a side length of one AR.js unit. Keep the pivot over its centre.
const mapWidth=1.45, hoverHeight=.14;
let scene,marker,model,stableTimer,foundAt=0,stopped=false,transformState=initialARTransform(),lastCameraError;
let tracking=false,markerScale=1,modelCenter;
let pose,lastSeen=0;
const holdMs=1100;
const streams=new Set();
const pointLayer=document.querySelector('#points'),pointEntries=[];
const projectionBounds={left:0,top:0,width:innerWidth,height:innerHeight};
let pointsAbort,pointsObserver,modelReady=false,selectedPointId='';
const post=(type,payload)=>{if(embedded)window.parent.postMessage({app:'exploradores-ar',version:1,type,payload},origin);};
function error(type,code,text){status.textContent=text;post(type,{code});}
function loadMarkerLibrary(){
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src=markerLibrary.href;
  script.onload=resolve;script.onerror=reject;
  document.head.append(script);
 });
}
function updateProjectionBounds(){const rect=scene?.renderer?.domElement?.getBoundingClientRect();if(rect){projectionBounds.left=rect.left;projectionBounds.top=rect.top;projectionBounds.width=rect.width;projectionBounds.height=rect.height;}}
function hidePoints(){for(const point of pointEntries)point.button.hidden=true;}
function loseMarker(){
 clearTimeout(stableTimer);
 if(model)model.object3D.visible=false;
 hidePoints();
 pointers.clear();
 if(!tracking)return;
 tracking=false;
 foundAt=0;
 post('ar:marker-lost',{continentId:id});
 status.textContent='Enquadre novamente o quadrado preto da folha.';
}
let fittedController;
function matchCameraToScreen(controller){
 // AR.js normally stretches non-4:3 feeds or assumes a 3:4 portrait feed.
 // Send only the visible video crop to this scene's detector. The padding
 // matches the part of the wider 3D canvas that lies outside the phone.
 const frame=document.createElement('canvas');
 const {width,height}=controller.canvas;
 frame.width=width;frame.height=height;
 const ctx=frame.getContext('2d',{willReadFrequently:true});
 const process=controller.process.bind(controller);
 const histogram=new Uint32Array(256);
 let scans=0;
 controller.process=video=>{
  if(!video.videoWidth||!video.videoHeight||video.readyState<2)return;
  const cover=Math.max(innerWidth/video.videoWidth,innerHeight/video.videoHeight);
  const fit=Math.min(width/innerWidth,height/innerHeight);
  const sw=innerWidth/cover,sh=innerHeight/cover,dw=innerWidth*fit,dh=innerHeight*fit;
  ctx.fillStyle='#fff';
  ctx.fillRect(0,0,width,height);
  ctx.drawImage(video,(video.videoWidth-sw)/2,(video.videoHeight-sh)/2,sw,sh,(width-dw)/2,(height-dh)/2,dw,dh);
  const image=ctx.getImageData(0,0,width,height);
  // Mede apenas a imagem da câmera, excluindo as margens brancas do detector.
  if(scans++%4===0){
   histogram.fill(0);
   let count=0;
   for(let y=Math.ceil((height-dh)/2);y<(height+dh)/2;y+=4){
    for(let x=Math.ceil((width-dw)/2);x<(width+dw)/2;x+=4){
     const i=4*(y*width+x),p=image.data;
     histogram[(p[i]+2*p[i+1]+p[i+2])>>2]++;
     count++;
    }
   }
   let dark=0,light=255,tail=count*.015;
   while(dark<255&&(tail-=histogram[dark])>0)dark++;
   tail=count*.015;
   while(light>0&&(tail-=histogram[light])>0)light--;
   const threshold=light-dark>=24?Math.round((light+dark)/2):100;
   controller.setThreshold(Math.max(16,Math.min(220,threshold)));
  }
  process(image);
 };
 fittedController=controller;
}
function trackMarker(){
 const controller=scene.systems.arjs?._arSession?.arContext?.arController;
 if(controller&&controller!==fittedController){
  matchCameraToScreen(controller);
  return;
 }
 // A pose independente conserva a última leitura durante falhas breves.
 const anchor=marker.components['arjs-anchor'];
 const detected=controller&&anchor?.isReady&&marker.object3D.visible&&
  (anchor._arAnchor?.controls?.object3d?.visible??true);
 if(stopped||document.hidden||!modelReady){
  if(tracking)loseMarker();
  return;
 }
 const now=performance.now();
 if(!detected){
  if(tracking&&now-lastSeen>holdMs)loseMarker();
  return;
 }
 lastSeen=now;
 pose.object3D.position.copy(marker.object3D.position);
 pose.object3D.quaternion.copy(marker.object3D.quaternion);
 pose.object3D.scale.copy(marker.object3D.scale);
 if(tracking)return;
 tracking=true;
 model.object3D.visible=true;
 foundAt=performance.now();
 status.textContent='Marcador encontrado. Mantenha a folha visível…';
 stableTimer=setTimeout(stableFound,510);
}
function projectPoints(){
 if(!tracking||!scene?.camera||!pointEntries.length)return;
 model.object3D.updateWorldMatrix(true,false);scene.camera.updateMatrixWorld();
 for(const point of pointEntries){
  const projected=point.projected.copy(point.local).sub(modelCenter).applyMatrix4(model.object3D.matrixWorld).project(scene.camera);
  const visible=Number.isFinite(projected.x)&&Number.isFinite(projected.y)&&Number.isFinite(projected.z)&&Math.abs(projected.x)<=1&&Math.abs(projected.y)<=1&&projected.z>=-1&&projected.z<=1;
  point.button.hidden=!visible;
  if(visible){const x=projectionBounds.left+(projected.x+1)*projectionBounds.width/2,y=projectionBounds.top+(1-projected.y)*projectionBounds.height/2;point.button.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;}
 }
}
function selectPoint(pointId,notify=false){
 selectedPointId=pointId;
 const selected=pointEntries.find(point=>point.data.id===pointId);
 if(!selected&&pointId!=='')return;
 for(const point of pointEntries){point.button.setAttribute('aria-pressed',String(point===selected));point.listButton?.setAttribute('aria-pressed',String(point===selected));}
 if(!embedded){const detail=document.querySelector('#point-detail');detail.hidden=!selected;if(selected){const title=document.createElement('strong'),text=document.createElement('p');title.textContent=selected.data.nome;text.textContent=selected.data.descricaoCurta;detail.replaceChildren(title,text);}}
 if(notify&&selected)post('ar:point-selected',{continentId:id,pointId:selected.data.id});
}
async function loadPoints(){
 if(!continentalTerrain)return;
 pointsAbort=new AbortController();
 try{
  const response=await fetch(`../content/${id}-terrain.json`+terrainVersion,{signal:pointsAbort.signal});
  if(!response.ok)throw new Error('Dados dos lugares indisponíveis.');
  const data=await response.json();if(stopped||data.file!==modelPath||data.continentId!==id||!Array.isArray(data.points)||data.points.length>5)return;
  for(const [index,point] of data.points.entries()){
   if(!point||typeof point.id!=='string'||!/^[a-z0-9-]{1,100}$/.test(point.id)||typeof point.nome!=='string'||typeof point.descricaoCurta!=='string'||!Array.isArray(point.posicao)||point.posicao.length!==3||!point.posicao.every(value=>typeof value==='number'&&Number.isFinite(value)))continue;
   const button=document.createElement('button');button.type='button';button.className='point-pin';button.textContent=String(index+1);button.setAttribute('aria-label',`${index+1}. ${point.nome}`);button.setAttribute('aria-pressed','false');button.hidden=true;
   button.addEventListener('click',()=>selectPoint(point.id,true));pointLayer.append(button);
   let listButton;
   if(!embedded){
    listButton=document.createElement('button');listButton.type='button';listButton.textContent=`${index+1}. ${point.nome}`;listButton.setAttribute('aria-pressed','false');listButton.addEventListener('click',()=>selectPoint(point.id));
    let choices=document.querySelector('#point-choices');
    if(!choices){choices=document.createElement('details');choices.id='point-choices';const summary=document.createElement('summary');summary.textContent='Lugares para conhecer';choices.append(summary);document.querySelector('#point-detail').before(choices);}
    choices.append(listButton);
   }
   pointEntries.push({data:point,button,listButton,local:new AFRAME.THREE.Vector3(...point.posicao),projected:new AFRAME.THREE.Vector3()});
  }
  if(!embedded&&continentalTerrain&&Array.isArray(data.textOnlyPoints)&&data.textOnlyPoints.length+data.points.length<=5){
   for(const point of data.textOnlyPoints){
    if(!point||typeof point.nome!=='string'||typeof point.descricaoCurta!=='string')continue;
    let choices=document.querySelector('#text-only-places');
    if(!choices){choices=document.createElement('details');choices.id='text-only-places';const summary=document.createElement('summary');summary.textContent='Outros lugares para conhecer';choices.append(summary);document.querySelector('#point-detail').before(choices);}
    const title=document.createElement('strong'),text=document.createElement('p');title.textContent=point.nome;text.textContent=point.descricaoCurta;choices.append(title,text);
   }
  }
  if(selectedPointId)selectPoint(selectedPointId);
 }catch(error){if(!stopped&&error?.name!=='AbortError')console.warn('Não foi possível carregar os lugares do continente.',error);}
}
// AR.js 3.4.7 não preserva sempre o erro nativo em CustomEvent.detail.
// A interceptação mantém o código de permissão e fecha streams que chegam após sair.
function cameraButton(label,run){
 const button=document.createElement('button');
 button.textContent=label;
 button.style.cssText='position:fixed;top:48%;left:50%;transform:translate(-50%,-50%);z-index:10;background:#ffcc65;color:#112b40;border:2px solid #112b40;border-radius:16px;padding:12px 20px;font-weight:700;white-space:nowrap';
 button.onclick=()=>{button.remove();run();};
 document.body.append(button);
}
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if(navigator.mediaDevices?.getUserMedia){
 const nativeGetUserMedia=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
 async function openCamera(constraints){
  try{const stream=await nativeGetUserMedia(constraints);if(stopped){stream.getTracks().forEach(t=>t.stop());throw new DOMException('Cena encerrada','AbortError');}streams.add(stream);return stream;}
  catch(e){lastCameraError=e;if(!stopped)error(e.name==='NotAllowedError'?'ar:camera-denied':'ar:camera-error',e.name,e.name==='NotAllowedError'?'Câmera bloqueada. Autorize nas permissões do site.':'Não foi possível acessar a câmera.');throw e;}
 }
 navigator.mediaDevices.getUserMedia=constraints=>{
  if(!ios||!embedded)return openCamera(constraints);
  post('ar:tap');
  return new Promise(resolve=>cameraButton('Abrir câmera',()=>{
   post('ar:opening');
   resolve(openCamera(constraints));
  }));
 };
}
function transform(){
 if(!model||!modelReady)return;
 const {scale,rotation,tilt}=transformState;
 // Local Y is the normal to the printed sheet. Zoom and rotation share
 // this fixed pivot, including when a pinch starts off-centre.
 model.object3D.position.set(0,hoverHeight,0);
 model.object3D.scale.setScalar(scale*markerScale);
 model.object3D.rotation.set(AFRAME.THREE.MathUtils.degToRad(tilt),-AFRAME.THREE.MathUtils.degToRad(rotation),0,'XYZ');
}
function action(type,payload={}){
 if(type==='ar:stop'){stop();return;}
 if(type==='ar:select-point'){if(typeof payload.pointId==='string')selectPoint(payload.pointId);return;}
 transformState=applyARTransformAction(transformState,type,payload);
 transform();
}
window.addEventListener('message',e=>{const m=e.data;if(!embedded||e.origin!==origin||e.source!==window.parent||!m||m.app!=='exploradores-ar'||m.version!==1||typeof m.type!=='string')return;if(m.payload!==undefined&&(!m.payload||typeof m.payload!=='object'||Array.isArray(m.payload)))return;action(m.type,m.payload);});
async function stableFound(){
 if(stopped||document.hidden||!tracking)return;
 if(performance.now()-lastSeen>150){
  stableTimer=setTimeout(stableFound,100);
  return;
 }
 const stableMs=performance.now()-foundAt;if(stableMs<500)return;
 const payload={continentId:id,stableMs};
 if(embedded)post('ar:marker-found',payload);else if(sceneModel?.kind==='continent')await discoverFromMarker(repo,id,payload);
 if(!tracking||stopped)return;
 status.textContent=sceneModel?.kind==='country'?`${sceneModel.nome} acompanha a folha ${geographicName(id,continentNames[id],"de")}.`:'Continente descoberto! O modelo acompanha a folha.';
}
function disposeObject(object){object?.traverse(o=>{o.geometry?.dispose();const materials=Array.isArray(o.material)?o.material:[o.material];materials.filter(Boolean).forEach(m=>{Object.values(m).forEach(v=>{if(v?.isTexture)v.dispose();});m.dispose();});});}
function stop(){
 if(stopped){post('ar:stopped');return;}stopped=true;clearTimeout(stableTimer);
 window.removeEventListener('resize',updateProjectionBounds);
 pointsAbort?.abort();pointsObserver?.disconnect();hidePoints();pointers.clear();
 scene?.pause();
 streams.forEach(s=>s.getTracks().forEach(t=>t.stop()));streams.clear();
 const ar=scene?.systems?.arjs?._arSession;
 const source=ar?.arSource?.domElement;
 if(source?.srcObject)source.srcObject.getTracks().forEach(t=>t.stop());
 document.querySelectorAll('video').forEach(v=>{v.srcObject?.getTracks().forEach(t=>t.stop());v.pause();v.srcObject=null;v.remove();});
 disposeObject(scene?.object3D);
 ar?.arContext?.arController?.dispose?.();
 scene?.renderer?.setAnimationLoop(null);scene?.renderer?.dispose();scene?.renderer?.forceContextLoss();scene?.remove();
 document.querySelectorAll('canvas').forEach(c=>c.remove());
 post('ar:stopped');
}
window.addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  loseMarker();
  scene?.pause();
 }else if(!stopped)scene?.play();
});
async function start(){
 if(!sceneModel){error('ar:model-error','invalid','Continente, país ou modelo inválido. Volte à ficha e tente novamente.');return;}
 if(sceneModel.kind==='country'&&!embedded&&params.get('preview')!=='1'&&!await repo.isUnlocked(id)){error('ar:model-error','locked','Descubra este continente antes de conhecer os países. Volte ao mapa e encontre a folha.');return;}
 if(stopped)return;
 const canvas=document.createElement('canvas');
 if(!isSecureContext||!navigator.mediaDevices?.getUserMedia||!(canvas.getContext('webgl2')||canvas.getContext('webgl'))){error('ar:camera-error','unsupported','É necessário HTTPS, câmera e WebGL para usar a RA.');return;}
 if(!window.AFRAME){error('ar:camera-error','unsupported','As bibliotecas de RA não carregaram.');return;}
 try{
  if(!AFRAME.systems.arjs)await loadMarkerLibrary();
 }catch{
  if(!stopped)error('ar:camera-error','unsupported','As bibliotecas de RA não carregaram.');
  return;
 }
 if(stopped)return;
 if(!AFRAME.components['sheet-model'])AFRAME.registerComponent('sheet-model',{tick:trackMarker,tock:projectPoints});
 scene=document.createElement('a-scene');
 // O marcador usa apenas o vídeo da câmera.
 scene.setAttribute('device-orientation-permission-ui','enabled: false');
 scene.setAttribute('embedded','');scene.setAttribute('vr-mode-ui','enabled: false');scene.setAttribute('renderer','antialias: true; alpha: true; precision: mediump; colorManagement: true;');
 scene.setAttribute('gltf-model', 'meshoptDecoderPath: ../vendor/meshopt-decoder-0.22.0.js');
 scene.setAttribute('arjs','sourceType: webcam; debugUIEnabled: false; detectionMode: mono_and_matrix; matrixCodeType: 3x3; cameraParametersUrl: ../vendor/camera_para.dat; patternRatio: 0.5; canvasWidth: 640; canvasHeight: 480; maxDetectionRate: 30;');
 marker=document.createElement('a-marker');
 marker.setAttribute('type','barcode');
 marker.setAttribute('value',String(ids.indexOf(id)));
 marker.setAttribute('smooth','false');
 model=document.createElement('a-entity');
 model.setAttribute('visible',false);
 model.setAttribute('sheet-model','');
 model.setAttribute('gltf-model',`../${modelPath}${terrainVersion}`);
 pose=document.createElement('a-entity');
 pose.append(model);
 scene.append(marker,pose);
 const ambient=document.createElement('a-entity');ambient.setAttribute('light','type: ambient; intensity: 1');scene.append(ambient);
 const light=document.createElement('a-entity');light.setAttribute('light','type: directional; intensity: 1.5');light.setAttribute('position','1 3 2');scene.append(light);
 const camera=document.createElement('a-entity');camera.setAttribute('camera','');scene.append(camera);
 model.addEventListener('model-loaded',()=>{
  if(stopped){disposeObject(model.object3D);return;}
  const mesh=model.getObject3D('mesh');
  // A marker may already be tracked when the GLB finishes loading.
  // Measure in model space even when its parent is tilted or off-centre.
  model.object3D.matrixWorld.identity();
  mesh.updateMatrixWorld(true);
  const box=new AFRAME.THREE.Box3().setFromObject(mesh);
  const span=Math.max(box.max.x-box.min.x,box.max.z-box.min.z);
  if(!Number.isFinite(span)||span<=0){error('ar:model-error','bounds','Não foi possível enquadrar o modelo.');return;}
  modelCenter=box.getCenter(new AFRAME.THREE.Vector3());
  mesh.position.sub(modelCenter);
  markerScale=mapWidth/span;
  modelReady=true;
  transform();
  model.object3D.updateWorldMatrix(true,true);
  post('ar:model-loaded');
 });
 model.addEventListener('model-error',()=>{if(stopped)return;modelReady=false;hidePoints();error('ar:model-error','load','Não foi possível carregar o modelo.');});
 scene.addEventListener('renderstart',()=>{
  scene.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  if(continentalTerrain||sceneModel.kind==='country'){
   // Match the continent card's neutral tone mapping and effective exposure.
   scene.renderer.toneMapping=AFRAME.THREE.NeutralToneMapping;
   scene.renderer.toneMappingExposure=.85*1.3;
  }
  pointsObserver=new ResizeObserver(updateProjectionBounds);
  pointsObserver.observe(scene.renderer.domElement);
  updateProjectionBounds();
 });
 document.body.append(scene);
 window.addEventListener('resize',updateProjectionBounds);
 void loadPoints();
}
window.addEventListener('arjs-video-loaded',event=>{
 const video=event.detail.component;
 if(stopped){video.srcObject?.getTracks().forEach(t=>t.stop());return;}
 video.muted=true;
 video.playsInline=true;
 const ready=()=>{
  if(stopped)return;
  post('ar:ready');
  status.textContent='Aponte para o quadrado preto da folha.';
 };
 if(!video.paused&&video.readyState>=2){ready();return;}
 video.addEventListener('playing',ready,{once:true});
 video.play().catch(()=>{
  if(stopped||!video.paused)return;
  cameraButton('Mostrar câmera',()=>video.play().catch(()=>error('ar:camera-error','play','Não foi possível exibir a câmera.')));
 });
});
window.addEventListener('camera-error',e=>{const err=lastCameraError||e.detail?.error||e.detail;const code=err?.name||'unknown';error(code==='NotAllowedError'?'ar:camera-denied':'ar:camera-error',code,code==='NotAllowedError'?'Câmera bloqueada. Autorize nas permissões do site.':'Não foi possível acessar a câmera.');});
const pointers=new Map();
function installGestures(overlay){
// A gesture can begin on a numbered place. Only a tap selects that place.
let moved=false,startX=0,startY=0;
overlay.addEventListener('click',e=>{
 if(moved&&e.detail>0)e.stopPropagation();
},true);
overlay.addEventListener('pointerdown',e=>{
 if(!tracking||stopped||pointers.size>=2||(e.pointerType==='mouse'&&e.button!==0))return;
 pointers.set(e.pointerId,{id:e.pointerId,x:e.clientX,y:e.clientY});
 moved=pointers.size>1;
 startX=e.clientX;startY=e.clientY;
 e.target.setPointerCapture(e.pointerId);
});
overlay.addEventListener('pointermove',e=>{
 if(stopped||!pointers.has(e.pointerId))return;
 if(!moved&&Math.hypot(e.clientX-startX,e.clientY-startY)<5)return;
 moved=true;
 e.preventDefault();
 const previous=[...pointers.values()];pointers.set(e.pointerId,{id:e.pointerId,x:e.clientX,y:e.clientY});
 if(previous.length===1){
  const dx=e.clientX-previous[0].x,dy=e.clientY-previous[0].y;
  transformState={
   ...transformState,
   rotation:transformState.rotation+dx*.4,
   tilt:AFRAME.THREE.MathUtils.clamp(transformState.tilt+dy*.45,-70,70),
  };
 }else{
  transformState=updateARGesture(transformState,previous,[...pointers.values()]);
 }
 transform();
},{passive:false});
const release=e=>pointers.delete(e.pointerId);
overlay.addEventListener('pointerup',release);
overlay.addEventListener('pointercancel',release);
overlay.addEventListener('lostpointercapture',release);
overlay.addEventListener('contextmenu',e=>e.preventDefault());
}
const gestures=document.querySelector('#gestures');
gestures.setAttribute('aria-label','Arraste para girar ou inclinar. Use dois dedos para ampliar, reduzir ou girar.');
installGestures(gestures);
if(!embedded){
 document.querySelector('#standalone').style.display='block';const back=document.querySelector('#back');back.href=sceneModel?.kind==='country'?`../#/paises/${sceneModel.continentId}/${sceneModel.countryId}`:`../#/continente/${encodeURIComponent(id||'')}`;back.addEventListener('click',stop);
 document.querySelectorAll('[data-action]').forEach(b=>{
  const type=b.dataset.action;
  b.addEventListener('click',()=>{
   if(type==='plus')action('ar:set-scale',{delta:.25});
   if(type==='minus')action('ar:set-scale',{delta:-.25});
   if(type==='rotate'||type==='rotate-left')action('ar:rotate',{degrees:type==='rotate-left'?-30:30});
   if(type==='reset')action('ar:reset');
  });
 });
 const prompt=document.createElement('div');
 prompt.id='start';
 prompt.innerHTML='<h1>Realidade aumentada</h1><p></p><button>Iniciar câmera</button>';
 prompt.querySelector('p').textContent=`Enquadre o quadrado preto da folha ${geographicName(id,continentNames[id],"de")}. Arraste para girar ou inclinar e use dois dedos para ajustar o zoom.`;
 prompt.querySelector('button').onclick=()=>{prompt.remove();void start();};
 document.body.append(prompt);
}else start();




