import { BotAvatarSim } from '../vendor/bot-avatar-sim.js';
export const voiceLevels=atob('AAFpi05m7sqabFGEU11JRbC6k3tjlJmCiaC6i2d3fgwetJQkTca6g7J2MIJ5hJqDIBW/xaChklxAT6CslY9ofpeNcl42EJ9ZLGROQiSVr6atu8Gcd4mCkI+Zn6Z2IoWkwJaDfVFdSTlwLXB2Z4B0h20lBUAtDwMDAQABAVS5qY0vCTaKOpnTo1dXWF6wpYmLihwQsXxCTVQ+dmcsFl4iCCwnCwIBAAAAAAAAAAAAAAAAAAAAAAEEVtOlTk41k6NTNoWDiTMOsrlbEHmHwJB5bBEVY5mbt6iPYphqMIhRBglifDkFCCkZFiIiGAMAAAAAAAAAAAAAAAAAAAAAAA==');
import {portrait,motion} from "./GuidePortraits.js";
const gestures={
  pingo:{turn:.92,pace:1.04,every:7.2,variants:[{height:16,time:.44,spin:0,lean:7},{height:22,time:.54,spin:0,lean:4}]},
  nilo:{turn:.65,pace:.9,every:8,variants:[{height:13,time:.46,spin:0,lean:4},{height:20,time:.58,spin:1,lean:3}]},
  lina:{turn:1.25,pace:1.06,every:6,variants:[{height:14,time:.45,spin:0,lean:13},{height:19,time:.55,spin:0,lean:9}]},
  cora:{turn:1,pace:1.14,every:5.8,variants:[{height:18,time:.50,spin:1,lean:11},{height:23,time:.60,spin:-1,lean:8}]},
  tito:{turn:.75,pace:.88,every:8.6,variants:[{height:28,time:.84,spin:0,lean:6},{height:24,time:.92,spin:0,lean:3}]}
};
export class FieldMascot extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'})}
  connectedCallback(){
    const root=this.shadowRoot;
    root.innerHTML='<style>:host{display:block}button{display:block;width:100%;background:none;border:0;padding:0;cursor:pointer}button:focus-visible{outline:3px solid #296184}svg{display:block;width:100%;overflow:visible}.mouth{transform-box:fill-box;transform-origin:center}@media(prefers-reduced-motion:no-preference){:host([talking][visible]) .mouth{opacity:1;animation:syllable .29s ease-in-out infinite alternate}:host([talking][visible]) .smile{opacity:0}@keyframes syllable{to{transform:scale(.84,4.3)}}}'+motion+'</style><button type="button" aria-label="Cumprimentar '+this.getAttribute('name')+'">' + portrait(this.getAttribute('guide')) + '</button>';
    const button=root.querySelector('button');
    const guide=this.getAttribute('guide');
    const profile=gestures[guide]||gestures.nilo;
    const sim=new BotAvatarSim(Math.random());
    sim.setTurn(profile.turn);
    sim.setJump({every:profile.every});
    const vary=()=>sim.setJump(profile.variants[Math.random()<.55?0:1]);
    vary();
    let airborne=false;
    const actor=root.querySelector('.actor'), body=root.querySelector('.breath');
    const face=root.querySelector('.features'), gaze=root.querySelector('.look');
    const hat=guide==='nilo'?root.querySelector('.hat'):null;
    if(hat)body.insertBefore(hat,face);
    const prop=hat?null:root.querySelector('.hat');
    let backProp;
    if(prop){
      // The far side of an accessory stays visible where it extends past the body.
      prop.id='guide-accessory';
      backProp=document.createElementNS('http://www.w3.org/2000/svg','use');
      backProp.setAttribute('href','#guide-accessory');
      body.prepend(backProp);
    }
    const shadow=root.querySelector('.shadow');
    const eyes=[...root.querySelectorAll('.eye')], lids=[...root.querySelectorAll('.lid')];
    // Model the visible thickness of a rounded sticker as it turns away.
    function draw(p,yaw=p.yaw){
      const front=Math.cos(yaw), side=Math.sin(yaw);
      actor.setAttribute('transform',`translate(80 ${101+p.y}) rotate(${p.roll*180/Math.PI}) scale(${p.sx} ${p.sy}) translate(-80 -101)`);
      const width=Math.hypot(front,.65*side);
      body.setAttribute('transform',`translate(80 0) scale(${width} 1) translate(-80 0)`);
      if(hat){
        const tilt=-5*front + 2*side;
        hat.setAttribute('transform',`translate(${side*2} ${Math.sin(p.pitch)*2}) rotate(${tilt} 78 39)`);
      }
      const surface=`translate(${80+30*side} ${-16*Math.sin(p.pitch)}) scale(${front/width} 1) translate(-80 0)`;
      face.style.opacity=String(Math.min(1,Math.max(0,front)*5));
      face.setAttribute('transform',surface);
      if(backProp){
        backProp.style.opacity=String(Math.min(1,Math.max(0,-front)*5));
        backProp.setAttribute('transform',surface);
      }
      gaze.setAttribute('transform',`translate(${p.lookX} ${p.lookY})`);
      [p.blinkL,p.blinkR].forEach((blink,i)=>{
        eyes[i].style.transform=`scaleY(${Math.max(.04,1-blink)})`;
        eyes[i].style.opacity=String(Math.min(1,(1-blink)*3));
        lids[i].style.opacity=String(Math.max(0,blink*3-2));
      });
      shadow.style.transform=`scaleX(${Math.max(.55,1+p.y/80)})`;
    }
    let frame=0,previous=0,onScreen=false,queuedHop=false;
    const preference=matchMedia('(prefers-reduced-motion: reduce)');
    function tick(time){
      // Keep the simulation stable on slower phones and after an interrupted frame.
      const elapsed=Math.min(.1,previous?(time-previous)*profile.pace/1000:0);
      const steps=Math.max(1,Math.ceil(elapsed*60));
      for(let i=0;i<steps;i++)sim.update(elapsed/steps);
      if(airborne&&!sim.flip.active){
        vary();
        if(queuedHop){queuedHop=false;sim.poke()}
      }
      airborne=sim.flip.active;
      previous=time;
      // The stock cubic spin spends most of its turn in a few frames at the apex.
      // Spread that same revolution across the flight, preserving launch and landing.
      const turn=sim.pose.yaw-sim.baseYaw;
      const fraction=Math.min(1,Math.abs(turn)/(2*Math.PI));
      const flight=fraction<.5?Math.cbrt(fraction/4):1-Math.cbrt((1-fraction)/4);
      const smooth=flight*flight*(3-2*flight);
      draw(sim.pose,sim.baseYaw+Math.sign(turn)*2*Math.PI*smooth);
      frame=requestAnimationFrame(tick);
    }
    const schedule=()=>{
      cancelAnimationFrame(frame);previous=0;
      const visible=onScreen&&!document.hidden;
      this.toggleAttribute('visible',visible);
      if(!visible||preference.matches)queuedHop=false;
      if(preference.matches)draw(new BotAvatarSim(0).pose);
      else if(visible)frame=requestAnimationFrame(tick);
    };
    button.onclick=()=>{
      if(preference.matches)return;
      if(sim.flip.active)queuedHop=true;
      else sim.poke();
    };
    button.onpointermove=e=>{
      if(e.pointerType==='touch')return;
      const r=button.getBoundingClientRect();
      sim.setPointer((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1,1);
    };
    button.onpointerleave=()=>sim.setPointer(0,0,0);
    this.observer=new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;schedule()});this.observer.observe(this);
    document.addEventListener('visibilitychange',schedule);preference.addEventListener('change',schedule);
    this.cleanup=()=>{cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',schedule);preference.removeEventListener('change',schedule)};
  }
  disconnectedCallback(){this.cleanup?.();this.observer?.disconnect()}
}if(!customElements.get('field-mascot'))customElements.define('field-mascot',FieldMascot);
