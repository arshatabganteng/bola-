import { Game } from './game/engine.js';
const $=id=>document.getElementById(id);
let game=null, selectedMode='kickoff';
function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1800)}
function start(){
  $('menu').classList.add('hidden');$('hud').classList.remove('hidden');$('pause').classList.add('hidden');
  try {
    if(!game) game=new Game($('game'),{onScore:s=>$('score').textContent=s,onTime:t=>$('clock').textContent=t,onToast:toast});
    game.setMode(selectedMode);game.start();
    toast(selectedMode==='career'?'CAREER MODE · PROTOTYPE MATCH':selectedMode==='worldcup'?'WORLD CUP · PROTOTYPE MATCH':'KICK OFF');
  } catch(error) {
    console.error('BOLA startup error:',error);$('hud').classList.add('hidden');$('menu').classList.remove('hidden');
    toast('3D gagal dimuat. Coba browser yang mendukung WebGL dan refresh.');
  }
}
$('playBtn').addEventListener('click',()=>{selectedMode='kickoff';start()});
document.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>{selectedMode=button.dataset.mode;$('modeNote').textContent=selectedMode==='career'?'CAREER MODE · PLAYER JOURNEY':'WORLD CUP · TOURNAMENT';start();toast(selectedMode==='career'?'CAREER MODE — match dimulai!':'WORLD CUP — pertandingan dimulai!')}));
$('cameraBtn').onclick=()=>{if(game){game.toggleCamera();$('cameraBtn').textContent='CAM: '+(game.cameraMode==='third'?'THIRD':'FIRST')}};
$('pauseBtn').onclick=()=>{game?.pause();$('pause').classList.remove('hidden')};
$('resumeBtn').onclick=()=>{$('pause').classList.add('hidden');game?.resume()};
$('exitBtn').onclick=()=>{$('pause').classList.add('hidden');$('hud').classList.add('hidden');$('menu').classList.remove('hidden');game?.stop()};
$('shootBtn').onclick=()=>game?.shoot();$('passBtn').onclick=()=>game?.pass();$('skillBtn').onclick=()=>game?.skill();$('sprintBtn').addEventListener('pointerdown',e=>{e.preventDefault();game?.setSprint(true)});
$('sprintBtn').addEventListener('pointerup',()=>game?.setSprint(false));
$('sprintBtn').addEventListener('pointercancel',()=>game?.setSprint(false));
$('sprintBtn').addEventListener('pointerleave',()=>game?.setSprint(false));
$('soundBtn').onclick=()=>toast('Audio ambience coming soon');
const keys=new Set();window.addEventListener('keydown',e=>{if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();keys.add(e.code);if(e.code==='Space')game?.shoot();if(e.code==='KeyE')game?.pass();if(e.code==='KeyQ')game?.skill();if(e.code==='ShiftLeft'||e.code==='ShiftRight')game?.setSprint(true);if(e.code==='Escape'&&game?.running){game.pause();$('pause').classList.remove('hidden')}});
window.addEventListener('blur',()=>{keys.clear();game?.setKeyboard(0,0);game?.setSprint(false)});window.addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='ShiftLeft'||e.code==='ShiftRight')game?.setSprint(false)});
const stick=$('stick'),knob=$('stickKnob');let pointer=null;
stick.addEventListener('pointerdown',e=>{pointer=e.pointerId;stick.setPointerCapture(pointer);moveStick(e)});
stick.addEventListener('pointermove',e=>{if(pointer===e.pointerId)moveStick(e)});
function releaseStick(e){if(pointer===e.pointerId){pointer=null;knob.style.transform='translate(0,0)';game?.setTouch(0,0)}}stick.addEventListener('pointerup',releaseStick);stick.addEventListener('pointercancel',releaseStick);
function moveStick(e){const r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,len=Math.hypot(dx,dy),scale=Math.min(1,42/(len||1)),x=dx*scale,y=dy*scale;knob.style.transform=`translate(${x}px,${y}px)`;game?.setTouch(x/42,-y/42)}
let last=performance.now();function controls(){if(game){let x=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0),z=(keys.has('KeyW')||keys.has('ArrowUp')?1:0)-(keys.has('KeyS')||keys.has('ArrowDown')?1:0);game.setKeyboard(x,z)}requestAnimationFrame(controls)}controls();