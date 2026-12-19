const $ = (id) => document.getElementById(id);
let mediaUrl = null;
let lines = [];
const audio = $('audio'), video = $('video');
function currentTime(){return audio.hidden ? video.currentTime || 0 : audio.currentTime || 0}
function stamp(t){const m=Math.floor(t/60),s=(t%60).toFixed(2);return '['+String(m).padStart(2,'0')+':'+String(s).padStart(5,'0')+']'}
function renderLines(){ $('lyricsList').innerHTML=''; lines.forEach((line,i)=>{const row=document.createElement('div');row.className='lyric-row';const input=document.createElement('input');input.value=line.text;input.placeholder='Écris une ligne de paroles…';input.addEventListener('input',()=>lines[i].text=input.value);const time=document.createElement('span');time.className='hint';time.textContent=stamp(line.time).slice(1,-1);const sync=document.createElement('button');sync.textContent='Synchroniser';sync.onclick=()=>{lines[i].time=currentTime();renderLines()};const del=document.createElement('button');del.textContent='×';del.onclick=()=>{lines.splice(i,1);renderLines()};row.append(input,time,sync,del);$('lyricsList').append(row)})}
$('mediaInput').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;if(mediaUrl)URL.revokeObjectURL(mediaUrl);mediaUrl=URL.createObjectURL(file);const isVideo=file.type.startsWith('video/');audio.hidden=isVideo;video.hidden=!isVideo;$('emptyMedia').hidden=true;(isVideo?video:audio).src=mediaUrl;$('mediaName').textContent=file.name});
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>{document.querySelectorAll('.nav,.view').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.view+'View').classList.add('active');$('pageTitle').textContent=b.querySelector('span').textContent});
$('addLine').onclick=()=>{lines.push({text:'',time:currentTime()});renderLines()};
function project(){return {app:'Lyrics Studio',version:1,lines,design:{font:$('font').value,fontSize:$('fontSize').value,textColor:$('textColor').value,accentColor:$('accentColor').value}}}
$('saveProject').onclick=async()=>{const result=await window.zieDesktop.saveProject(project());if(!result.canceled)alert('Projet enregistré sur ton PC.')};
$('openProject').onclick=async()=>{try{const p=await window.zieDesktop.openProject();if(!p)return;lines=p.lines||[];if(p.design){$('font').value=p.design.font||'Arial';$('fontSize').value=p.design.fontSize||34;$('textColor').value=p.design.textColor||'#ffffff';$('accentColor').value=p.design.accentColor||'#a78bfa';updatePreview()}renderLines()}catch(e){alert('Impossible de lire ce projet.')}};
function download(name,content,type){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
$('exportLrc').onclick=()=>download('lyrics-studio.lrc',lines.map(x=>stamp(x.time)+x.text).join('\n'),'text/plain');
$('exportTxt').onclick=()=>download('lyrics-studio.txt',lines.map(x=>x.text).join('\n'),'text/plain');
$('exportJson').onclick=()=>download('lyrics-studio-project.json',JSON.stringify(project(),null,2),'application/json');
function updatePreview(){const p=$('preview');p.style.fontFamily=$('font').value;p.style.fontSize=$('fontSize').value+'px';p.style.color=$('textColor').value;p.textContent=lines.find(x=>x.text)?.text||'Un aperçu de tes paroles apparaîtra ici'}
['font','fontSize','textColor','accentColor'].forEach(id=>$(id).addEventListener('input',updatePreview));
document.querySelectorAll('.emoji').forEach(b=>b.onclick=()=>{const text=lines.length?lines[lines.length-1].text+' '+b.textContent:b.textContent;if(!lines.length)lines.push({text,time:currentTime()});else lines[lines.length-1].text=text;renderLines();updatePreview()});
updatePreview();