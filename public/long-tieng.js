/* Giọng người quản trò. Các câu đọc nằm trong /assets/long-tieng, lời thoại ghi ở docs/long-tieng.md.
   Chỉ đọc điều mà màn hình của chính người chơi đã hiện, nên không làm lộ vai trò của ai. */
const DIR='/assets/long-tieng/';
const ROLE_CALLS=['cupid','guard','wolf','seer','hunter','witch','hypnotist'];
const CLIPS=['bat-dau','dem-1','dem-2','sang-co-nguoi-mat','sang-dam-mau','sang-binh-yen','bo-phieu','khong-xet-xu','xet-xu','duoc-tha','bi-treo-co','thang-village','thang-wolf','thang-fool','thang-hypnotist',...ROLE_CALLS.map(k=>'goi-'+k)];
const MODES=[['full','Đầy đủ'],['public','Không gọi vai'],['off','Tắt']];
const saved=localStorage.getItem('wolf_voice_mode');
let mode=MODES.some(([id])=>id===saved)?saved:'full';
let audio=null,calledTurn='',queue=[],playing=null;
const buffers=new Map();

function load(name){
 if(!buffers.has(name)){
  const job=fetch(DIR+name+'.mp3').then(res=>{if(!res.ok)throw Error('HTTP '+res.status);return res.arrayBuffer()}).then(data=>audio.context().decodeAudioData(data));
  job.catch(()=>buffers.delete(name));
  buffers.set(name,job);
 }
 return buffers.get(name);
}
const canSpeak=()=>mode!=='off'&&audio.enabled()&&!!audio.context();
function preload(){if(canSpeak())for(const name of CLIPS)load(name).catch(()=>{})}

async function playNext(){
 if(playing||!queue.length)return;
 const clip=playing={name:queue.shift(),source:null};
 try{
  const buffer=await load(clip.name),ctx=audio.context();
  // Trình duyệt chưa cho phát tiếng (người chơi chưa chạm màn hình): bỏ câu này thay vì đọc muộn.
  if(playing===clip&&canSpeak()&&ctx.state==='running'){
   const source=clip.source=ctx.createBufferSource(),gain=ctx.createGain();
   gain.gain.value=1.4;source.buffer=buffer;source.connect(gain);gain.connect(audio.output());
   await new Promise(done=>{source.onended=done;source.start()});
  }
 }catch(e){console.warn('Không phát được câu lồng tiếng:',clip.name,e.message)}
 if(playing===clip){playing=null;playNext()}
}
// Câu đang đọc được đọc hết; các câu cũ còn chờ bị bỏ để giọng đọc không tụt lại sau ván chơi.
function say(...names){if(!canSpeak())return;queue=names.filter(Boolean);playNext()}
export function stopVoice(){queue=[];const source=playing?.source;playing=null;try{source?.stop()}catch{}}

function winnerClip(r){
 const text=(r.messages.filter(m=>m.type==='system'&&m.message.includes('chiến thắng')).at(-1)?.message||'').toLowerCase();
 return text.includes('phe làng')?'thang-village':text.includes('phe sói')?'thang-wolf':text.includes('thằng ngố')?'thang-fool':text.includes('thôi miên')?'thang-hypnotist':null;
}
function verdictClip(prior,r){
 if(prior.phase==='vote')return 'khong-xet-xu';
 if(prior.phase!=='lynch')return null;
 return r.players.find(p=>p.id===prior.lynchTarget)?.alive?'duoc-tha':'bi-treo-co';
}
function roleCall(r){
 const kind=r.action?.kind;
 if(r.phase!=='night'||!ROLE_CALLS.includes(kind)||r.action.submitted)return null;
 const turn=r.day+':'+kind;
 if(turn===calledTurn)return null;
 calledTurn=turn;
 return mode==='full'?'goi-'+kind:null;
}
/* prior là trạng thái phòng ngay trước đó; null khi vừa vào phòng hoặc vừa tải lại trang. */
export function narrate(prior,r){
 if(r.phase==='reveal'||r.phase==='lobby')calledTurn='';
 if(!prior||prior.code!==r.code){
  preload();roleCall(r);
  // Chơi với máy vào thẳng màn nhận vai, không qua phòng chờ.
  if(r.phase==='reveal'&&r.deadline-Date.now()>7000)say('bat-dau');
  return;
 }
 const call=roleCall(r);
 if(prior.phase===r.phase){if(call)say(call);return}
 switch(r.phase){
  case 'reveal':preload();say('bat-dau');break;
  case 'night':{const verdict=verdictClip(prior,r),night=r.day===1?'dem-1':'dem-2';
   // Lượt hành động chỉ 15 giây: nếu đến lượt ngay thì lược bớt để kịp gọi vai.
   if(call)say(verdict||night,call);else say(verdict,night);break}
  case 'discussion':{const deaths=prior.players.filter(p=>p.alive&&!r.players.find(x=>x.id===p.id)?.alive).length;say(deaths>1?'sang-dam-mau':deaths?'sang-co-nguoi-mat':'sang-binh-yen');break}
  case 'vote':say('bo-phieu');break;
  case 'lynch':say('xet-xu');break;
  case 'ended':say(winnerClip(r));break;
  case 'lobby':stopVoice();break;
 }
}
export function voicePanel(){return '<label>Lồng tiếng <select data-voice-mode>'+MODES.map(([id,label])=>'<option value="'+id+'"'+(id===mode?' selected':'')+'>'+label+'</option>').join('')+'</select></label>'}
/* audio: {enabled(), context(), output()} — dùng chung bộ âm thanh và âm lượng của game. */
export function initVoice(root,shared){
 audio=shared;
 root.addEventListener('change',e=>{
  if(!e.target.matches('[data-voice-mode]'))return;
  mode=e.target.value;localStorage.setItem('wolf_voice_mode',mode);
  if(mode==='off')stopVoice();else preload();
 });
}
