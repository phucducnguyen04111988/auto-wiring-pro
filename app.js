const $ = id => document.getElementById(id);
const DB = window.AUTO_WIRING_DATA;
const systems = DB.systems;
const makes = [...new Set(DB.vehicles.map(v=>v.make))];
makes.forEach(m=>{const o=document.createElement("option");o.value=m;o.textContent=m;$("make").appendChild(o);});
$("systemPills").innerHTML = systems.map(s=>`<span class="pill">${s}</span>`).join("");
let lastResults=[];
function matches(v,q){const hay=[v.make,v.model,v.year,v.engine,v.chassis,v.transmission,v.drivetrain,v.market,v.status].join(" ").toLowerCase();return !q || hay.includes(q.toLowerCase());}
function search(){
 const make=$("make").value.trim(), model=$("model").value.trim(), year=$("year").value.trim(), engine=$("engine").value.trim(), q=$("keyword").value.trim();
 lastResults=DB.vehicles.filter(v=>(!make||v.make.toLowerCase()===make.toLowerCase())&&(!model||v.model.toLowerCase().includes(model.toLowerCase()))&&(!year||v.year.includes(year))&&(!engine||v.engine.toLowerCase().includes(engine.toLowerCase()))&&matches(v,q));
 const box=$("results");box.innerHTML="";
 $("count").textContent=lastResults.length+" cấu hình";
 if(!lastResults.length){box.textContent="Chưa có cấu hình phù hợp trong dữ liệu hiện có. Có thể bổ sung xe mới ở bản tiếp theo."; }
 lastResults.forEach(v=>{
   const el=document.createElement("div");el.className="result";
   const h=document.createElement("h3");h.textContent=`${v.make} ${v.model} ${v.year} · ${v.engine}`;
   const p=document.createElement("p");p.textContent=`Khung: ${v.chassis||"chưa rõ"} · ${v.transmission||"chưa rõ"} · ${v.drivetrain||"chưa rõ"}`;
   const p2=document.createElement("p");p2.textContent=`${v.market} — ${v.status}`;
   const b=document.createElement("button");b.textContent="Mở danh sách hệ thống";b.addEventListener("click",()=>openVehicle(v));
   el.append(h,p,p2,b);box.appendChild(el);
 });
 $("detailPanel").classList.add("hidden");$("resultsPanel").classList.remove("hidden");
}
function openVehicle(v){
 $("detailTitle").textContent=`${v.make} ${v.model} ${v.year} · ${v.engine} · ${v.chassis} · ${v.transmission} · ${v.drivetrain}`;
 const box=$("detailPanel");
 const grid=box.querySelector(".detail-grid");grid.innerHTML="";
 systems.forEach(s=>{
   const a=document.createElement("article");a.innerHTML=`<b></b><p>Chưa có tài liệu xác minh cho cấu hình xe này.</p>`;
   a.querySelector("b").textContent=s;grid.appendChild(a);
 });
 $("resultsPanel").classList.add("hidden");box.classList.remove("hidden");box.scrollIntoView({behavior:"smooth"});
}
$("searchBtn").addEventListener("click",search);
$("back").addEventListener("click",()=>{$("detailPanel").classList.add("hidden");$("resultsPanel").classList.remove("hidden");});
$("docs").addEventListener("change",async e=>{
 const files=[...e.target.files];if(!files.length)return;
 const db=await openDB();for(const f of files)await saveDoc(db,f);
 await renderDocs(db);e.target.value="";
});
function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open("AutoWiringProDocs",1);r.onupgradeneeded=()=>r.result.createObjectStore("docs",{keyPath:"id",autoIncrement:true});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
function saveDoc(db,file){return new Promise((resolve,reject)=>{const tx=db.transaction("docs","readwrite");tx.objectStore("docs").add({name:file.name,type:file.type,size:file.size,blob:file,added:Date.now()});tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}
function renderDocs(db){return new Promise(resolve=>{const req=db.transaction("docs","readonly").objectStore("docs").getAll();req.onsuccess=()=>{const list=$("docList");list.innerHTML="";if(!req.result.length){list.textContent="Chưa có tài liệu nào được lưu.";resolve();return;}req.result.forEach(d=>{const row=document.createElement("div");row.className="doc";row.textContent=`${d.name} · ${(d.size/1048576).toFixed(2)} MB`;list.appendChild(row);});resolve();};});}
openDB().then(renderDocs).catch(()=>{});
