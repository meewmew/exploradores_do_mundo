import { BotAvatarSim } from '../vendor/bot-avatar-sim.js';
export const voiceLevels=atob('AAFpi05m7sqabFGEU11JRbC6k3tjlJmCiaC6i2d3fgwetJQkTca6g7J2MIJ5hJqDIBW/xaChklxAT6CslY9ofpeNcl42EJ9ZLGROQiSVr6atu8Gcd4mCkI+Zn6Z2IoWkwJaDfVFdSTlwLXB2Z4B0h20lBUAtDwMDAQABAVS5qY0vCTaKOpnTo1dXWF6wpYmLihwQsXxCTVQ+dmcsFl4iCCwnCwIBAAAAAAAAAAAAAAAAAAAAAAEEVtOlTk41k6NTNoWDiTMOsrlbEHmHwJB5bBEVY5mbt6iPYphqMIhRBglifDkFCCkZFiIiGAMAAAAAAAAAAAAAAAAAAAAAAA==');
const illustration=`<svg viewBox="0 -17 160 132" aria-hidden="true" stroke="#283f50" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<defs><pattern id="pencil" width="8" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><rect width="8" height="11" fill="#87b9c6" stroke="none"/><path d="M2 2v5m4 0v3" stroke="#b3d3d5" stroke-width="1.1"/></pattern></defs>
<ellipse class="shadow" cx="79" cy="102" rx="39" ry="3" stroke="none" fill="#d8cfb7"/>
<g class="actor"><g class="breath">
<path fill="url(#pencil)" d="M33 81q1-11 16-36l12-13q8-7 22-1l18 8q10 5 16 22l7 19q5 17-16 18-35 7-60 1-14-1-15-18Z"/>
<g class="features"><g class="hat" stroke="#544331" stroke-width="2.2">
 <ellipse cx="78" cy="39" rx="41" ry="8" fill="#b2834f"/>
 <path d="M51 37q2-13 8-21 3-4 9-2l7 3q4 1 9-3 6-5 12 2 5 7 8 21-25 10-53 0Z" fill="#dfb877"/>
 <path d="M52 31q25 7 50-1l2 7q-27 9-53 0Z" fill="#816045"/>
 <path d="M38 38q8 5 24 5 29 1 56-8 2 4-8 8-33 13-62 6-9-3-10-11Z" fill="#eac58b"/>
</g>
<g class="gaze" fill="#243b50"><g class="look"><g class="left"><ellipse class="eye" cx="64" cy="62" rx="3.4" ry="5.6"/><path class="lid" d="M60 64q4-6 8-1"/></g><g class="right"><ellipse class="eye" cx="86" cy="61" rx="3.4" ry="5.6"/><path class="lid" d="M82 63q4-6 8-1"/></g></g></g>
<path class="smile" fill="none" d="M69 74q7 6 14-2"/><ellipse class="mouth" cx="76" cy="75" rx="6" ry="1" fill="#51383c" opacity="0"/>
<path d="m51 72 5-2m1 4 4-3m29 0 5-2" stroke="#ba806e" stroke-width="1.7"/></g></g></g></svg>`;
const motion=".eye,.shadow{transform-box:fill-box;transform-origin:center}.lid{opacity:0;fill:none}.features{pointer-events:none}";
const costumes = {
  pingo: {
    color:'#f2c46f',
    shape:'M38 82C28 61 42 35 62 28c24-9 51 4 58 27 9 27-9 47-40 48-20 1-35-7-42-21Z',
    prop:`<path d="M45 48q6-13 19-17m32 9 8 7" fill="none" stroke="#fff0b9" stroke-width="3"/>`
  },
  lina: {
    color:'#9bc783', shape:'M38 80Q23 44 62 29Q87 24 103 12Q125 56 110 81Q97 104 70 101Q47 101 38 80Z',
    prop:`<path d="M57 39q26-2 43-20m-15 11 3-9" fill="none" stroke="#528454"/>
       <g transform="translate(11 -1) rotate(37 53 63)">
        <path d="M50 77h6v9h-6z" fill="#d7b15d"/>
        <rect x="48.5" y="83" width="9" height="21" rx="4" fill="#ae6941"/>
        <circle cx="53" cy="62" r="17" fill="#f2c968"/>
        <circle cx="53" cy="62" r="13" fill="#c9f4f3" fill-opacity=".83" stroke-width="1.7"/>
        <path d="M43 60q1-7 8-8" stroke="#fff" fill="none" stroke-width="3"/>
       </g>`
  },
  cora: {
    color:'#ec9b82',shape:'M39 78q-2-14 16-34 17-18 13-29 28 9 43 32 23 43-15 52-38 11-57-21Z',
    prop:`<g transform="rotate(24 109 69)" stroke-width="2">
        <path d="M103 49l6-16 6 16v38h-12z" fill="#f4be4f"/>
        <path d="M103 49l6-16 6 16-4-2-3 3-3-3Z" fill="#f1d4a7"/>
        <path d="m107 39 2-6 2 6Z" fill="#344752" stroke-width="1"/>
        <path d="M111 51v34" stroke="#cd8e2d"/>
        <path d="M103 86h12v7h-12z" fill="#a9bbc0"/>
        <path d="M103 93h12v4q-1 6-6 6t-6-6Z" fill="#e68b88"/>
       </g>
       <path d="m91 82 19 4-4 10q-2 5-9 3l-10-3z" fill="#51999c"/>
       <path d="m91 86 15 3" stroke="#bce1d5" stroke-width="1.5"/>`
  },
  tito: {
    color:'#bbacdc',shape:'M34 82Q19 67 37 52Q35 36 53 32Q64 17 81 26Q105 19 111 39Q130 39 126 59Q143 73 125 87Q113 103 91 95Q72 109 57 96Q39 101 34 82Z',
    prop:'<path d="m116 92 12-70" fill="none"/><path d="m128 24 10 3 12-4 8 2-2 7-9-1-12 5-9-3Z" fill="#ed9664"/><path d="m138 28-2 5m11-8-1 6" stroke="#fff3d0"/>'
  }
};
// Each pair describes two gestures within the same character's repertoire.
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
    root.innerHTML='<style>:host{display:block}button{display:block;width:100%;background:none;border:0;padding:0;cursor:pointer}button:focus-visible{outline:3px solid #296184}svg{display:block;width:100%;overflow:visible}.mouth{transform-box:fill-box;transform-origin:center}@media(prefers-reduced-motion:no-preference){:host([talking][visible]) .mouth{opacity:1;animation:syllable .29s ease-in-out infinite alternate}:host([talking][visible]) .smile{opacity:0}@keyframes syllable{to{transform:scale(.84,4.3)}}}'+motion+'</style><button type="button" aria-label="Cumprimentar '+this.getAttribute('name')+'">'+illustration+'</button>';
    const c=costumes[this.getAttribute('guide')];
    if(c){root.querySelector('#pencil rect').setAttribute('fill',c.color);root.querySelector('[fill="url(#pencil)"]').setAttribute('d',c.shape);root.querySelector('.hat').innerHTML=c.prop}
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
