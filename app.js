const configured = () => window.SUPABASE_URL?.startsWith("https://") && !window.SUPABASE_URL.includes("YOUR_") && window.SUPABASE_ANON_KEY && !window.SUPABASE_ANON_KEY.includes("YOUR_");
const db = configured() ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY) : null;
const list = document.getElementById("jobList");
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
let allJobs=[];
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
 const q=document.getElementById("searchInput").value.trim().toLowerCase(), cat=document.getElementById("categoryFilter").value, type=document.getElementById("typeFilter").value;
 const filtered=allJobs.filter(j=>(!cat||j.category===cat)&&(!type||j.type===type)&&(!q||[j.title,j.department,j.qualification,j.description].join(" ").toLowerCase().includes(q)));
 document.getElementById("resultCount").textContent=`${filtered.length} notification(s)`;
 document.getElementById("heroJobCount").textContent=allJobs.length;
 list.innerHTML=filtered.length?filtered.map(j=>`<article class="job-card"><div class="job-card-top"><span class="tag">${esc(j.category)}</span><span class="date">${j.last_date?`Last date: ${new Date(j.last_date+"T00:00:00").toLocaleDateString("en-IN")}`:"Check notification"}</span></div><h3><a href="job.html?id=${encodeURIComponent(j.id)}">${esc(j.title)}</a></h3><p>${esc(j.department||"Recruiting department not specified")}</p><div class="job-meta"><span>▣ ${esc(j.qualification||"See notification")}</span><span>♙ ${esc(j.vacancies||"—")} posts</span></div><a class="text-link" href="job.html?id=${encodeURIComponent(j.id)}">View details →</a></article>`).join(""):`<div class="empty-state">No matching notifications found. Please try another search.</div>`;
}
async function load(){
 if(!db){list.innerHTML='<div class="empty-state">Setup required: add your Supabase URL and publishable key in <b>config.js</b>.</div>';document.getElementById("resultCount").textContent="Setup required";return;}
 const {data,error}=await db.from("jobs").select("*").eq("status","published").order("created_at",{ascending:false});
 if(error){list.textContent="Could not load jobs: "+error.message;return;} allJobs=data||[];render();
}
["searchInput","categoryFilter","typeFilter"].forEach(id=>document.getElementById(id).addEventListener(id==="searchInput"?"input":"change",render));
document.getElementById("searchBtn").addEventListener("click",render);
document.querySelectorAll("[data-cat]").forEach(b=>b.addEventListener("click",()=>{document.getElementById("categoryFilter").value=b.dataset.cat;render();document.getElementById("latest").scrollIntoView({behavior:"smooth"});}));
document.getElementById("updatesFilter").addEventListener("click",()=>document.getElementById("typeFilter").value="admit_card");
load();