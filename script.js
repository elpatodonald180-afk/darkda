const data={
estudiantes:{label:"ESTUDIANTES Y RECIÉN EGRESADOS",title:"Encuentra tu primera oportunidad",desc:"Prácticas y primeros empleos para comenzar tu carrera.",icon:"🎓",placeholder:"Buscar prácticas o primeros empleos",filters:[{name:"Carrera",options:["Todas las carreras","Ingeniería","Administración","Diseño"]},{name:"Modalidad",options:["Todas","Presencial","Híbrido","Remoto"]},{name:"Ubicación",options:["Todas","Lima","Arequipa","Cusco"]}],cards:[
{icon:"▱",title:"Prácticas de Desarrollo Web",company:"TechSolutions",meta:"📍 Lima · Práctica",career:"Ingeniería",mode:"Híbrido",location:"Lima",details:"Apoyo en desarrollo de páginas web, pruebas y documentación. Ideal para estudiantes o egresados recientes."},
{icon:"▥",title:"Prácticas en Análisis de Datos",company:"DataCorp",meta:"📍 Lima · Práctica",career:"Ingeniería",mode:"Remoto",location:"Lima",details:"Apoyo en organización de datos, reportes y análisis básico."},
{icon:"✎",title:"Asistente de Marketing",company:"Ideas Perú",meta:"📍 Arequipa · Primer empleo",career:"Administración",mode:"Presencial",location:"Arequipa",details:"Apoyo en campañas, coordinación y seguimiento de contenidos."}],
aiTitle:"Recomendador inteligente de empleos",aiDesc:"La IA recomienda prácticas según tu carrera, habilidades e intereses.",aiResult:"Puedes explorar primero las prácticas relacionadas con tu carrera y guardar las que te interesen."},
profesionales:{label:"PROFESIONALES CON EXPERIENCIA",title:"Da el siguiente paso profesional",desc:"Compara oportunidades que se ajusten a tus objetivos laborales.",icon:"💼",placeholder:"Buscar empleos profesionales",filters:[{name:"Salario",options:["Cualquier salario","S/ 2,000–3,500","S/ 3,500–5,000","Más de S/ 5,000"]},{name:"Modalidad",options:["Todas","Presencial","Híbrido","Remoto"]},{name:"Beneficios",options:["Todos","Seguro privado","Bonos","Capacitación"]}],cards:[
{icon:"♟",title:"Analista de Sistemas",company:"InnovaTech",meta:"📍 Lima · Tiempo completo · S/ 4,500",salary:4500,mode:"Híbrido",benefits:["Seguro privado","Bonos"],details:"Análisis de requerimientos, soporte de sistemas y coordinación con equipos técnicos."},
{icon:"</>",title:"Ingeniero de Software",company:"SoftPerú",meta:"📍 Lima · Tiempo completo · S/ 5,500",salary:5500,mode:"Remoto",benefits:["Seguro privado","Capacitación"],details:"Desarrollo y mantenimiento de aplicaciones, revisión de código y trabajo colaborativo."},
{icon:"▤",title:"Coordinador de Proyectos",company:"Grupo Andino",meta:"📍 Arequipa · Tiempo completo · S/ 4,000",salary:4000,mode:"Presencial",benefits:["Bonos","Capacitación"],details:"Planificación de actividades, seguimiento de entregas y coordinación de equipos."}],
aiTitle:"Comparador inteligente de ofertas",aiDesc:"La IA compara salario, beneficios, ubicación y modalidad.",aiResult:"Compara el salario, la modalidad y los beneficios que son importantes para ti antes de elegir."},
cambio:{label:"PERSONAS QUE DESEAN CAMBIAR DE SECTOR",title:"Explora un nuevo camino laboral",desc:"Descubre nuevos caminos profesionales según tus habilidades.",icon:"↗",placeholder:"Buscar sectores u oportunidades",filters:[{name:"Sector",options:["Todos los sectores","Tecnología","Administración","Educación"]},{name:"Habilidad",options:["Todas","Comunicación","Análisis","Gestión"]},{name:"Nivel",options:["Todos","Inicial","Intermedio","Avanzado"]}],cards:[
{icon:"↗",title:"Transición a Data Analytics",company:"Ruta de reconversión",meta:"Curso + empleo · Nivel inicial",sector:"Tecnología",skill:"Análisis",level:"Inicial",details:"Ruta sugerida: fundamentos de datos, hojas de cálculo, SQL y elaboración de reportes."},
{icon:"⚙",title:"Transición a Gestión de Proyectos",company:"Ruta de reconversión",meta:"Curso + empleo · Nivel intermedio",sector:"Administración",skill:"Gestión",level:"Intermedio",details:"Ruta sugerida: planificación, metodologías ágiles, comunicación y seguimiento de proyectos."},
{icon:"✦",title:"Transición a Capacitación",company:"Ruta de reconversión",meta:"Curso + empleo · Nivel inicial",sector:"Educación",skill:"Comunicación",level:"Inicial",details:"Ruta sugerida: diseño de materiales, comunicación, facilitación y evaluación de aprendizaje."}],
aiTitle:"Asistente de orientación profesional",aiDesc:"La IA identifica habilidades y recomienda sectores compatibles.",aiResult:"Identifica tus habilidades transferibles y explora una ruta de aprendizaje antes de cambiar de sector."}
};
let current="estudiantes", selectedCard=null, saved=new Set(), notificationRead=false;
const $=id=>document.getElementById(id);
function toast(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2800)}
function openModal(id){$(id).hidden=false;document.body.style.overflow="hidden"}
function closeModal(id){$(id).hidden=true;document.body.style.overflow=""}
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(back=>back.addEventListener("click",e=>{if(e.target===back)closeModal(back.id)}));
function renderFilters(s){$("filters").innerHTML="";s.filters.forEach((f,i)=>{const select=document.createElement("select");select.className="filter-select";select.dataset.index=i;select.setAttribute("aria-label",f.name);f.options.forEach((v,j)=>{const o=document.createElement("option");o.value=j===0?"":v;o.textContent=j===0?f.name+": "+v:v;select.appendChild(o)});select.addEventListener("change",renderCards);$("filters").appendChild(select)})}
function matchesSalary(card,filter){if(!filter)return true;if(filter==="S/ 2,000–3,500")return card.salary>=2000&&card.salary<=3500;if(filter==="S/ 3,500–5,000")return card.salary>3500&&card.salary<=5000;if(filter==="Más de S/ 5,000")return card.salary>5000;return true}
function renderCards(){const s=data[current],q=$("searchInput").value.toLowerCase().trim(),f=[...$("filters").querySelectorAll("select")].map(x=>x.value);let cards=s.cards.filter(c=>(!q||(c.title+" "+c.company+" "+c.meta+" "+(c.details||"")).toLowerCase().includes(q)));
if(current==="estudiantes"){if(f[0])cards=cards.filter(c=>c.career===f[0]);if(f[1])cards=cards.filter(c=>c.mode===f[1]);if(f[2])cards=cards.filter(c=>c.location===f[2])}
if(current==="profesionales"){if(f[0])cards=cards.filter(c=>matchesSalary(c,f[0]));if(f[1])cards=cards.filter(c=>c.mode===f[1]);if(f[2])cards=cards.filter(c=>c.benefits.includes(f[2]))}
if(current==="cambio"){if(f[0])cards=cards.filter(c=>c.sector===f[0]);if(f[1])cards=cards.filter(c=>c.skill===f[1]);if(f[2])cards=cards.filter(c=>c.level===f[2])}
$("cards").innerHTML="";cards.forEach(c=>{const key=current+"-"+c.title,article=document.createElement("article");article.className="job-card";article.innerHTML=`<div class="card-icon" aria-hidden="true">${c.icon}</div><div class="card-content"><h3>${c.title}</h3><p class="company">${c.company}</p><div class="meta">${c.meta}</div></div><div class="card-actions"><button class="save ${saved.has(key)?"saved":""}" aria-label="Guardar ${c.title}" title="Guardar">${saved.has(key)?"♥":"♡"}</button><button class="primary action">${current==="cambio"?"Ver ruta":"Ver detalles"}</button><button class="primary apply">Postular</button></div>`;article.querySelector(".save").addEventListener("click",e=>{saved.has(key)?saved.delete(key):saved.add(key);e.currentTarget.classList.toggle("saved",saved.has(key));e.currentTarget.textContent=saved.has(key)?"♥":"♡";toast(saved.has(key)?"Guardado en tus favoritos.":"Quitado de favoritos.")});article.querySelector(".action").addEventListener("click",()=>showDetails(c));article.querySelector(".apply").addEventListener("click",()=>{selectedCard=c;$("applicationJobName").textContent=c.title+" · "+c.company;$("applicationForm").reset();openModal("applicationModal")});$("cards").appendChild(article)});$("resultCount").textContent=cards.length+" resultados";$("emptyState").hidden=cards.length>0}
function showDetails(c){$("detailTitle").textContent=c.title;$("detailContent").innerHTML=`<p class="muted"><strong>${c.company}</strong></p><p style="margin:12px 0;line-height:1.5">${c.details}</p><p class="muted">${c.meta}</p>`;openModal("detailModal")}
function changeSegment(key){current=key;const s=data[key];$("segmentLabel").textContent=s.label;$("segmentTitle").textContent=s.title;$("segmentDescription").textContent=s.desc;$("segmentIcon").textContent=s.icon;$("searchInput").placeholder=s.placeholder;$("searchInput").value="";$("aiTitle").textContent=s.aiTitle;$("aiDescription").textContent=s.aiDesc;$("aiResult").hidden=true;$("aiButton").textContent="Ver recomendación";renderFilters(s);renderCards();$("resultsHeading").textContent=key==="cambio"?"Rutas recomendadas para ti":"Oportunidades recomendadas"}
document.querySelectorAll(".switch").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".switch").forEach(x=>x.classList.remove("active"));b.classList.add("active");changeSegment(b.dataset.segment);showView("inicio")}));
$("searchInput").addEventListener("input",renderCards);
$("clearFilters").addEventListener("click",()=>{$("searchInput").value="";$("filters").querySelectorAll("select").forEach(s=>s.selectedIndex=0);renderCards();toast("Filtros limpiados.")});
$("aiButton").addEventListener("click",()=>{$("aiResult").textContent=data[current].aiResult;$("aiResult").hidden=false;$("aiButton").textContent="Recomendación mostrada"});
$("applicationForm").addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const cv=e.currentTarget.elements.cv.files[0];if(cv&&cv.type!=="application/pdf"&&!cv.name.toLowerCase().endsWith(".pdf")){toast("Adjunta tu CV en formato PDF.");return}applicationCount++;updateDashboard();closeModal("applicationModal");$("notificationDot").style.display="block";toast("¡Postulación registrada en este prototipo!");$("notificationList").innerHTML=`<div class="notification"><strong>Postulación registrada</strong>Tu formulario para ${selectedCard.title} quedó registrado en esta demostración.</div>`;});
function showView(tab){$("opportunitiesSection").hidden=tab==="cursos"||tab==="perfil";$("searchSection").hidden=tab==="cursos"||tab==="perfil";$("aiPanel").hidden=tab==="cursos"||tab==="perfil";$("coursesSection").hidden=tab!=="cursos";$("profileSection").hidden=tab!=="perfil";if(tab==="cursos")renderCourses();if(tab==="perfil"){} }
function renderCourses(){const items=current==="cambio"?[["Fundamentos del sector elegido","Conoce conceptos básicos del nuevo campo."],["Herramientas digitales","Practica con herramientas utilizadas en el sector."],["Portafolio de proyectos","Demuestra tus nuevas habilidades con un proyecto."]]:current==="profesionales"?[["Actualización profesional","Refuerza conocimientos de tu especialidad."],["Gestión de proyectos","Mejora la planificación y coordinación."],["Herramientas digitales","Actualiza tus competencias tecnológicas."]]:[["Preparación para entrevistas","Practica cómo presentar tus habilidades."],["Fundamentos de tu especialidad","Refuerza conocimientos para tus primeras prácticas."],["Creación de CV","Organiza tu experiencia académica y proyectos."]];$("courseCards").innerHTML=items.map(x=>`<article class="course-item"><h3>${x[0]}</h3><p>${x[1]}</p><button class="secondary-button course-action">Ver curso</button></article>`).join("");$("courseCards").querySelectorAll(".course-action").forEach(b=>b.addEventListener("click",()=>toast("Curso añadido a tu lista de interés.")))}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));b.classList.add("active");showView(b.dataset.tab);if(b.dataset.tab==="inicio"||b.dataset.tab==="empleos")toast(b.dataset.tab==="inicio"?"Volviste al inicio.":"Mostrando oportunidades laborales.")}));
$("profileButton").addEventListener("click",()=>{showView("perfil");document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.tab==="perfil"))});
$("profileForm").addEventListener("submit",e=>{e.preventDefault();if(e.currentTarget.reportValidity())toast("Perfil guardado en esta demostración.")});
$("notificationsButton").addEventListener("click",()=>{if(!$("notificationList").innerHTML)$("notificationList").innerHTML='<div class="notification"><strong>Bienvenido a Conecta Empleo</strong>Completa tu perfil para recibir sugerencias más relevantes.</div>';openModal("notificationsModal")});
$("markNotifications").addEventListener("click",()=>{$("notificationDot").style.display="none";closeModal("notificationsModal");toast("Notificaciones marcadas como leídas.")});
$("homeBrand").addEventListener("click",e=>{e.preventDefault();showView("inicio");document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.tab==="inicio"))});
changeSegment("estudiantes");


// Dashboard de Inicio: es diferente de Empleos, que contiene la búsqueda y los filtros.
let applicationCount = 0;
function updateDashboard(){
  $("statOpportunities").textContent = data[current].cards.length;
  $("statSaved").textContent = [...saved].filter(x=>x.startsWith(current+"-")).length;
  $("statApplications").textContent = applicationCount;
  $("homeRecommendation").textContent = data[current].aiResult;
  $("welcomeTitle").textContent = current==="estudiantes" ? "Tu primera oportunidad está más cerca" : current==="profesionales" ? "Impulsa tu siguiente paso profesional" : "Prepara tu cambio de carrera";
  $("welcomeDescription").textContent = data[current].desc;
}
const originalRenderCards = renderCards;
renderCards = function(){ originalRenderCards(); updateDashboard(); };
function showView(tab){
  $("homeSection").hidden = tab!=="inicio";
  $("searchSection").hidden = tab!=="empleos";
  $("opportunitiesSection").hidden = tab!=="empleos";
  $("aiPanel").hidden = tab!=="empleos";
  $("coursesSection").hidden = tab!=="cursos";
  $("profileSection").hidden = tab!=="perfil";
  if(tab==="cursos") renderCourses();
  if(tab==="inicio") updateDashboard();
}
$("goJobsButton").addEventListener("click",()=>{
  document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.tab==="empleos"));
  showView("empleos");
});
function openAssistant(){
  $("assistantModalTitle").textContent = current==="estudiantes" ? "Asistente para estudiantes" : current==="profesionales" ? "Asistente para profesionales" : "Asistente para cambio de sector";
  $("assistantIntro").textContent = data[current].aiDesc;
  openModal("assistantModal");
  $("assistantInput").focus();
}
$("openAssistantButton").addEventListener("click",openAssistant);
$("assistantForm").addEventListener("submit",e=>{
  e.preventDefault();
  const input=$("assistantInput"), question=input.value.trim();
  if(!question)return;
  const user=document.createElement("div");user.className="chat-message user-message";user.textContent=question;$("assistantChat").appendChild(user);
  const answer=document.createElement("div");answer.className="chat-message assistant-message";
  const q=question.toLowerCase();
  if(q.includes("filtro")||q.includes("buscar")) answer.textContent="En Empleos puedes usar los filtros de tu perfil: "+data[current].filters.map(f=>f.name.toLowerCase()).join(", ")+". Selecciona una opción en cada lista y los resultados se actualizarán.";
  else if(q.includes("postul")||q.includes("cv")||q.includes("curriculum")) answer.textContent="Abre Empleos, elige una oportunidad y pulsa Postular. Completa los campos obligatorios y adjunta tu CV en PDF para validar la postulación.";
  else if(q.includes("curso")||q.includes("aprender")) answer.textContent="Abre la sección Cursos desde la navegación inferior para revisar capacitaciones sugeridas para tu perfil.";
  else answer.textContent=data[current].aiResult+" También puedes ir a Empleos para filtrar las oportunidades disponibles.";
  $("assistantChat").appendChild(answer);input.value="";$("assistantChat").scrollTop=$("assistantChat").scrollHeight;
});
$("applicationForm").addEventListener("submit",e=>{
  // La validación original se conserva; contamos la postulación después de completar el formulario.
  if(e.defaultPrevented)return;
  applicationCount++;
  updateDashboard();
});
$("profileForm").addEventListener("submit",()=>{setTimeout(updateDashboard,0)});
const priorChangeSegment = changeSegment;
changeSegment = function(key){priorChangeSegment(key);updateDashboard();showView("inicio");};
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));
  b.classList.add("active");
  showView(b.dataset.tab);
  if(b.dataset.tab==="inicio")toast("Estás en el panel de inicio.");
  if(b.dataset.tab==="empleos")toast("Aquí puedes buscar, filtrar y postular a oportunidades.");
}));
$("profileButton").addEventListener("click",()=>{showView("perfil");document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.tab==="perfil"))});
$("homeBrand").addEventListener("click",e=>{e.preventDefault();showView("inicio");document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.tab==="inicio"))});
updateDashboard();
