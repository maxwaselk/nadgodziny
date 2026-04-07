export function renderUI(data){
const list=document.getElementById("screen-list");
list.innerHTML="";
Object.keys(data).forEach(half=>{
const div=document.createElement("div");
div.className="card";
div.innerHTML=`<h3>${half}</h3>`;
Object.values(data[half].months).forEach(m=>{
m.entries.forEach(e=>{
const el=document.createElement("div");
el.className="entry";
el.innerHTML=`${e.date} — ${e.hours}h`;
el.onclick=()=>deleteEntry(e.index);
div.appendChild(el);
});
});
div.innerHTML+=`<div class="total">🔥 ${data[half].total}h</div>`;
list.appendChild(div);
});
}
