const friends=[
 {id:'f1',name:'Aarav',color:'#e07a3f'},{id:'f2',name:'Meera',color:'#8a5cc2'},
 {id:'f3',name:'Rohan',color:'#2e8bb8'},{id:'f4',name:'Sana',color:'#c2487a'}];
const replies=["Haha nice 😄","Sure, count me in!","Where are we meeting?","Send pics later 📸","Ok done 👍","Lol that's wild","I'll be there at 6","Bring snacks 🍕","Can't wait!","Same here"];
let chats=[],cur=null,store=null;
try{store=JSON.parse(localStorage.getItem('gupshup')||'null')}catch(e){}
chats=store||[...friends.map(f=>({id:f.id,name:f.name,color:f.color,group:false,members:[f.id],msgs:[],unread:0})),
 {id:'g1',name:'Weekend Plans',color:'#0f7a5c',group:true,members:['f1','f2','f3'],msgs:[{from:'f1',text:'Trip this Saturday?',t:Date.now()-60000}],unread:1}];
const $=s=>document.querySelector(s);
const save=()=>{try{localStorage.setItem('gupshup',JSON.stringify(chats))}catch(e){}};
const fr=id=>friends.find(f=>f.id===id);
const time=t=>new Date(t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
function esc(s){const d=document.createElement('div');d.textContent=s;return d.innerHTML}
function avatar(c){return `<div class="av" style="background:${c.color}">${esc(c.name[0])}</div>`}
function renderList(){
  $('#list').innerHTML=chats.map(c=>{const l=c.msgs[c.msgs.length-1];
    return `<div class="row ${cur===c.id?'on':''}" data-id="${c.id}">${avatar(c)}<div><b>${esc(c.name)}${c.group?' 👥':''}</b><small>${l?esc((l.from==='me'?'You: ':c.group&&fr(l.from)?fr(l.from).name+': ':'')+l.text):'No messages yet'}</small></div>${c.unread?`<span class="badge">${c.unread}</span>`:''}</div>`}).join('');
}
function renderChat(){
  const c=chats.find(x=>x.id===cur);if(!c)return;
  $('#tname').textContent=c.name;
  $('#tsub').textContent=c.group?['You',...c.members.map(m=>fr(m).name)].join(', '):'online';
  $('#tav').style.background=c.color;$('#tav').textContent=c.name[0];
  $('#msgs').innerHTML=c.msgs.length?c.msgs.map(m=>{const me=m.from==='me',f=fr(m.from);
    return `<div class="m ${me?'me':''}">${c.group&&!me?`<div class="n" style="color:${f.color}">${esc(f.name)}</div>`:''}${esc(m.text)}<div class="t">${time(m.t)}</div></div>`}).join(''):'<div class="empty">Say hi 👋</div>';
  $('#msgs').scrollTop=1e9;
}
function open(id){cur=id;const c=chats.find(x=>x.id===id);c.unread=0;save();$('#app').classList.add('chat');renderList();renderChat()}
function botReply(c){
  const who=c.group?c.members[Math.floor(Math.random()*c.members.length)]:c.members[0];
  const f=fr(who);
  setTimeout(()=>{ if(cur===c.id)$('#typing').textContent=f.name+' is typing…'},500);
  setTimeout(()=>{
    c.msgs.push({from:who,text:replies[Math.floor(Math.random()*replies.length)],t:Date.now()});
    if(cur===c.id){$('#typing').textContent='';renderChat()}else c.unread++;
    save();renderList();
  },1800+Math.random()*1200);
}
$('#list').onclick=e=>{const r=e.target.closest('.row');if(r)open(r.dataset.id)};
$('#f').onsubmit=e=>{e.preventDefault();const v=$('#in').value.trim();const c=chats.find(x=>x.id===cur);
  if(!v||!c)return;c.msgs.push({from:'me',text:v,t:Date.now()});$('#in').value='';save();renderChat();renderList();botReply(c)};
$('#back').onclick=()=>{$('#app').classList.remove('chat');cur=null;renderList()};
$('#newg').onclick=()=>{$('#picks').innerHTML=friends.map(f=>`<label><input type="checkbox" value="${f.id}"> ${f.name}</label>`).join('');$('#gname').value='';$('#modal').classList.add('show')};
$('#cancel').onclick=()=>$('#modal').classList.remove('show');
$('#create').onclick=()=>{
  const name=$('#gname').value.trim(),m=[...document.querySelectorAll('#picks input:checked')].map(i=>i.value);
  if(!name||m.length<2){alert&&0;$('#gname').placeholder='Name + pick at least 2 friends';return}
  const id='g'+Date.now();chats.unshift({id,name,color:'#0f7a5c',group:true,members:m,msgs:[],unread:0});
  save();$('#modal').classList.remove('show');open(id)};
renderList();
