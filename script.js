year.textContent=new Date().getFullYear();
let lastPage='home',currentLang='fr';
const AFFICHE="IMAGES/Akwaba-AUPROHADA-UNS-2027.jpg";
window.AFFICHE=AFFICHE;
document.getElementById("afficheImg").src=AFFICHE;
const DEFAULT_AVATAR="IMAGES/651211965_1413280214174015_2753181910382661747_n.jpg";
const DEFAULT_COVER="IMAGES/Photo de couverture.jpg";
const photos=[DEFAULT_COVER,
"IMAGES/706744428_1477171611118208_2033913880954312227_n.jpg",
"IMAGES/651211965_1413280214174015_2753181910382661747_n.jpg",
"IMAGES/686540293_1461485166020186_4757292241862499057_n.jpg",
"IMAGES/614021621_1359214489580588_2838388953701913086_n.jpg",
"IMAGES/706317877_1476869601148409_7075361580900665148_n.jpg",
"IMAGES/499502606_1153641000137939_1989514041856282511_n.jpg"];
const GALLERY_ITEMS=[
{img:DEFAULT_COVER,c:"Actualité",t:"Cérémonie universitaire",te:"University ceremony",d:"Membres de l’AUPROHADA et autorités universitaires réunis à l’issue d’une cérémonie officielle.",de:"AUPROHADA members and university officials gathered after an official ceremony."},
{img:"IMAGES/499502606_1153641000137939_1989514041856282511_n.jpg",c:"Concours",t:"Les lauréats à l’honneur",te:"Celebrating the award winners",d:"Des membres et lauréats posent avec leurs médailles après les épreuves de la Semaine OHADA.",de:"Members and award winners pose with their medals after the OHADA Week competitions."},
{img:"IMAGES/499545453_1154316950070344_5346061862304732221_n.jpg",c:"Formation",t:"Prise de parole en public",te:"Speaking before an audience",d:"Une intervenante partage son analyse devant les participants d’une rencontre consacrée au droit.",de:"A speaker shares her analysis with participants at a law-focused meeting."},
{img:"IMAGES/614021621_1359214489580588_2838388953701913086_n.jpg",c:"Section",t:"Accueil des nouveaux étudiants",te:"Welcoming new students",d:"Les membres de la section AUPROHADA réunis pour une cérémonie d’accueil et de présentation de l’association.",de:"AUPROHADA chapter members gather for a welcome event introducing the association."},
{img:"IMAGES/651211965_1413280214174015_2753181910382661747_n.jpg",c:"Section",t:"Cérémonie d’accueil Akwaba",te:"Akwaba welcome ceremony",d:"Les membres et invités de la section AUPROHADA de l’Université Nord-Sud réunis pour accueillir les nouveaux étudiants.",de:"Members and guests of the AUPROHADA chapter at Université Nord-Sud gather to welcome new students."},
{img:"IMAGES/686540293_1461485166020186_4757292241862499057_n.jpg",c:"Concours",t:"Plaidoirie en droit OHADA",te:"Pleading under OHADA law",d:"Deux candidats prennent la parole en tenue de plaideur lors d’une épreuve de concours.",de:"Two contestants present their arguments in court attire during a competition."},
{img:"IMAGES/705958315_1477171934451509_2564470403790366706_n.jpg",c:"Concours",t:"Participants de la Semaine OHADA",te:"OHADA Week participants",d:"Des participants posent avec leurs médailles et ouvrages à l’issue des compétitions de la Semaine OHADA.",de:"Participants pose with their medals and books after the OHADA Week competitions."},
{img:"IMAGES/706317877_1476869601148409_7075361580900665148_n.jpg",c:"Concours",t:"Préparation de la plaidoirie",te:"Preparing for the moot court",d:"Deux étudiantes en tenue de plaideuse consultent leurs documents avant une épreuve.",de:"Two students in court attire review their documents before a competition."},
{img:"IMAGES/706744428_1477171611118208_2033913880954312227_n.jpg",c:"Concours",t:"Trophées des concours OHADA",te:"OHADA competition trophies",d:"Les trophées des concours de plaidoirie et de Crack en droit OHADA exposés parmi les ouvrages juridiques.",de:"Pleading and OHADA law competition trophies displayed among legal books."},
{img:"IMAGES/706753133_1477171777784858_3419802091682389537_n.jpg",c:"Concours",t:"Un lauréat récompensé",te:"An award-winning contestant",d:"Un participant présente son prix et les ouvrages reçus après les épreuves.",de:"A participant displays his award and the books received after the competition."},
{img:"IMAGES/706753180_1477171714451531_294201025880612626_n.jpg",c:"Concours",t:"Prix de la plaidoirie OHADA",te:"OHADA pleading award",d:"Un trophée de deuxième place posé devant les ouvrages remis aux lauréats du concours.",de:"A second-place trophy displayed in front of books awarded to the competition winners."},
{img:"IMAGES/706781628_1476871791148190_705226284117894132_n.jpg",c:"Concours",t:"Prix du Concours national de plaidoirie",te:"National moot court competition award",d:"Le trophée du concours de plaidoirie OHADA posé devant les ouvrages juridiques remis aux lauréats.",de:"The OHADA moot court trophy displayed in front of legal books awarded to the winners."},
{img:"IMAGES/708050046_1477171887784847_6663328911012317182_n.jpg",c:"Section",t:"Rencontre avec les acteurs du droit",te:"Meeting legal professionals",d:"Un échange entre représentants du monde universitaire et professionnels du droit lors d’une activité associative.",de:"University representatives and legal professionals exchange views at an association event."}
];
const data=[
{t:"AKWABA, cérémonie d'accueil des nouveaux bacheliers",te:"AKWABA, welcome ceremony for new graduates",c:"Actualité",img:AFFICHE,slug:"akwaba-auprohada-uns-2027",
d:"Le 09 janvier 2027 à 08H00, à l'Université Nord Sud, Campus Bonoumin, Salle Hamed Bakayoko. Trois panélistes, trois parcours, trois visions du droit OHADA, pour accueillir les nouveaux étudiants en Droit et leur ouvrir les portes de l'AUPROHADA. Infoline : 0102035956.",
de:"On 09 January 2027 at 08:00, at Université Nord Sud, Bonoumin Campus, Hamed Bakayoko Hall."},
{t:"Formation en création de société en droit OHADA à l’UFHB",te:"Training on company creation under OHADA law at UFHB",c:"Formation",img:photos[1],
d:"Atelier pratique sur la création de société en droit OHADA, de l'idée au dossier complet : choix de la forme sociale, statuts, formalités, immatriculation et premiers actes de la vie de l'entreprise, avec des exercices et des cas concrets.",
de:"Practical workshop on company creation under OHADA law, from the idea to the complete file."},
{t:"7e édition de la Semaine OHADA à Abidjan",te:"7th edition of OHADA Week in Abidjan",c:"Actualité",img:photos[2],
d:"Du 12 au 16 mai 2026 : compétitions de Crack OHADA et de plaidoirie, échanges sur les sociétés coopératives et cérémonie de clôture à la Cour Commune de Justice et d'Arbitrage, en présence des universités de tout le pays.",
de:"From 12 to 16 May 2026: Crack OHADA and pleading competitions, closing ceremony at the CCJA."},
{t:"Concours de plaidoirie et Crack OHADA",te:"Pleading competition and Crack OHADA",c:"Concours",img:photos[3],
d:"Analyser un dossier, bâtir un raisonnement solide et défendre une position devant un jury, entre toutes les universités. Un exercice d'excellence qui développe rigueur, éloquence et maîtrise des textes.",
de:"Analysing a case, building solid reasoning and defending a position before a jury."},
{t:"Rencontres avec les professionnels du droit",te:"Meetings with legal professionals",c:"Formation",img:photos[4],
d:"Échanger avec des magistrats, notaires, avocats et juristes pour découvrir les métiers du droit, leurs réalités, leurs exigences, leurs satisfactions et les chemins qui y mènent depuis l'université.",
de:"Meeting judges, notaries, lawyers and legal practitioners to discover legal careers."},
{t:"Activités des sections universitaires",te:"University chapter activities",c:"Section",img:photos[5],
d:"Les 18 sections relaient les missions de l'association dans leurs établissements, organisent formations et concours, et contribuent à la coopération interuniversitaire autour du droit OHADA.",
de:"The 18 chapters relay the association's missions in their institutions."},
{t:"Conférences et rencontres scientifiques",te:"Conferences and scientific meetings",c:"Formation",img:photos[6],
d:"Des rencontres pour approfondir les textes, la jurisprudence et les notions du droit des affaires harmonisé, avec des enseignants, des chercheurs et des praticiens qui partagent leur expérience.",
de:"Meetings to deepen knowledge of texts, case law and harmonised business law."}];
function card(a,i){
const titre=currentLang==='en'?a.te:a.t;
const texte=currentLang==='en'?a.de:a.d;
return `<article class="card" onclick="openArticle(${i})"><img loading="lazy" src="${a.img}" alt=""><span class="tag">${categoryName(a.c)}</span><h3>${titre}</h3><p>${texte}</p><p class="meta"><b>AUPROHADA</b></p></article>`;
}
function categoryName(category){
if(currentLang!=='en')return category;
return {Actualité:'News',Formation:'Training',Concours:'Competition',Section:'Chapter'}[category]||category;
}
function renderNews(){
homeFormations.innerHTML=data.map((a,i)=>a.c==="Formation"?card(a,i):"").join("");
homeNews.innerHTML=data.slice(0,3).map((a,i)=>card(a,i)).join("");
allNews.innerHTML=data.map(card).join("");
const archived=(window.AUPROHADA_PUBLICATIONS||[]).filter(item=>item.status==='published'&&!data.some(article=>article.slug===item.slug));
archived.forEach(item=>allNews.appendChild(createArchiveResult(item)));
allFormations.innerHTML=data.map((a,i)=>a.c==="Formation"?card(a,i):"").join("");
renderGallery(GALLERY_ITEMS);
renderActes();renderSections();
}
homeGallery.innerHTML=GALLERY_ITEMS.slice(0,3).map(p=>`<article class="card" onclick="go('galerie')"><img loading="lazy" src="${p.img}" alt="${p.t}"></article>`).join("");
let galleryItems=[];
let lightboxIndex=0;
function renderGallery(list){
galleryItems=list.filter(item=>item.img!==AFFICHE);
galleryGrid.innerHTML=galleryItems.map((item,i)=>`<article class="gItem" onclick="openGalleryPhoto(${i})"><img loading="lazy" src="${item.img}" alt="${currentLang==='en'?item.te:item.t}"><h3><span class="tag">${categoryName(item.c)}</span><br>${currentLang==='en'?item.te:item.t}</h3><p>${currentLang==='en'?item.de:item.d}</p></article>`).join("");
}
function showAllPhotos(){
renderGallery(GALLERY_ITEMS);
}
function filterGallery(c,btn){
document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('on'));btn.classList.add('on');
if(c==='all'){showAllPhotos();return}
renderGallery(GALLERY_ITEMS.filter(item=>item.c===c));
}
function openGalleryPhoto(index){
lightboxIndex=index;
showGalleryPhoto();
lightbox.style.display='flex';
}
function showGalleryPhoto(){
const item=galleryItems[lightboxIndex];
if(!item)return;
lbImg.src=item.img;
lbImg.alt=currentLang==='en'?item.te:item.t;
lbTitle.textContent=currentLang==='en'?item.te:item.t;
lbDescription.textContent=currentLang==='en'?item.de:item.d;
}
function moveLightbox(direction){
if(!galleryItems.length)return;
lightboxIndex=(lightboxIndex+direction+galleryItems.length)%galleryItems.length;
showGalleryPhoto();
}
function closeLightbox(){lightbox.style.display='none'}
lightbox.addEventListener('click',e=>{if(e.target.id==='lightbox')closeLightbox()});
document.addEventListener('keydown',e=>{
if(lightbox.style.display!=='flex')return;
if(e.key==='ArrowLeft')moveLightbox(-1);
if(e.key==='ArrowRight')moveLightbox(1);
if(e.key==='Escape')closeLightbox();
});
const actes=[
["fa-building","Sociétés commerciales et GIE","Commercial companies and EIG","Création, fonctionnement et dissolution des sociétés commerciales et des groupements d'intérêt économique, avec les règles communes applicables dans les 17 États membres.","Creation, operation and dissolution of commercial companies."],
["fa-store","Droit commercial général","General commercial law","Commerçants, fonds de commerce, bail commercial et intermédiaires de commerce : le cadre quotidien de l'activité commerciale dans l'espace OHADA.","Traders, businesses, commercial leases and trade intermediaries."],
["fa-shield-halved","Sûretés","Securities","Caution, hypothèque, gage et autres garanties qui sécurisent le crédit et renforcent la confiance des acteurs économiques.","Surety, mortgage, pledge and other guarantees securing credit."],
["fa-gavel","Procédures simplifiées et voies d'exécution","Simplified procedures and enforcement","Recouvrement des créances et voies d'exécution dans l'espace OHADA, pour faire respecter ses droits quand un débiteur ne paie pas.","Debt recovery and enforcement measures in the OHADA area."],
["fa-scale-balanced","Arbitrage","Arbitration","Régler les litiges d'affaires hors tribunaux, avec l'appui de la Cour Commune de Justice et d'Arbitrage, en toute confidentialité et rapidité.","Settling business disputes outside the courts, with the CCJA."],
["fa-calculator","Comptabilité SYSCOHADA","SYSCOHADA accounting","Tenue des comptes des entreprises selon le référentiel comptable OHADA, pour une information financière claire, fiable et comparable.","Keeping company accounts under the OHADA accounting framework."],
["fa-people-group","Sociétés coopératives","Cooperative societies","Organisation et fonctionnement des sociétés coopératives, acteurs essentiels de l'économie sociale et solidaire.","Organisation and operation of cooperative societies."],
["fa-truck-fast","Transport de marchandises par route","Road transport of goods","Contrat de transport de marchandises par route dans l'espace OHADA, droits et obligations du transporteur et de l'expéditeur.","Road transport contract for goods in the OHADA area."],
["fa-file-contract","Médiation","Mediation","Règlement amiable des différends par la médiation, pour préserver les relations d'affaires tout en trouvant une solution.","Amicable settlement of disputes through mediation."],
["fa-landmark","Procédures collectives","Collective proceedings","Apurement du passif des entreprises en difficulté, redressement et liquidation, pour protéger créanciers et emplois.","Clearing the liabilities of companies in difficulty."]];
const ACTE_SLUGS=["auscgie","audcg","suretes","aupsrve","arbitrage","audcif","societes-cooperatives","transport-routier","mediation","aupc"];
function acteCard(a,index){
const titre=currentLang==='en'?a[2]:a[1];
const texte=currentLang==='en'?a[4]:a[3];
const bouton=currentLang==='en'?'DOWNLOAD THE TEXT':'TÉLÉCHARGER LE TEXTE';
const record=(window.AUPROHADA_ACTES||[]).find(item=>item.slug===ACTE_SLUGS[index]);
const official=record&&record.officialPage?record.officialPage:'https://www.ohada.com/textes-ohada/actes-uniformes.html';
const localDownload=record&&record.downloadLocal===true;
const downloadUrl=record&&record.downloadUrl?record.downloadUrl:official;
const actionLabel=record&&record.downloadUrl?bouton:(currentLang==='en'?'VIEW OFFICIAL TEXT':'CONSULTER LE TEXTE OFFICIEL');
const downloadAttrs=localDownload?' download':' target="_blank" rel="noopener noreferrer"';
return `<article class="acteCard"><div class="acteIcon"><i class="fa-solid ${a[0]}"></i></div><span class="tag">${currentLang==='en'?'Uniform Act':'Acte Uniforme'}</span><h3>${titre}</h3><p>${texte}</p><a class="downloadBtn" href="${downloadUrl}"${downloadAttrs}><i class="fa-solid fa-download"></i>${actionLabel}</a><a class="officialLink" href="${official}" target="_blank" rel="noopener noreferrer">${currentLang==='en'?'Consult on OHADA.com':'Consulter sur OHADA.com'}</a></article>`;
}
function renderActes(){actesGrid.innerHTML=actes.map(acteCard).join("");homeActes.innerHTML=actes.slice(0,3).map((a,i)=>acteCard(a,i)).join("")}
const sections=[
["AUPROHADA-UFHB","Université Félix Houphouët-Boigny","Cocody · Abidjan","Formation en création de société en droit OHADA organisée en janvier 2026, avec des ateliers pratiques pour les étudiants de la faculté de droit.","Training on company creation under OHADA law, held in January 2026, with practical workshops for law students."],
["AUPROHADA-UAO","Université Alassane Ouattara","Bouaké","Formation sur l'utilisation du site OHADA.com organisée à l'université en février 2026, pour apprendre à trouver les textes et la jurisprudence.","Training on using OHADA.com, held in February 2026, to learn how to find legal texts and case law."],
["AUPROHADA-UCLM","Université Charles Louis de Montesquieu","Abidjan","Appel à candidatures de la section pour la 6e édition de la Semaine OHADA en 2025, plaidoirie et Crack en droit OHADA.","The chapter's call for applications for the 6th OHADA Week in 2025, featuring pleading and the Crack OHADA law game."],
["AUPROHADA-UIPA","Université Internationale Privée d’Abidjan","Abidjan","Lancement des activités de la section à l'occasion de la 7e Semaine OHADA en mars 2026, en présence des étudiants et des enseignants.","The chapter launched its activities during the 7th OHADA Week in March 2026, with students and faculty."],
["AUPROHADA-UNS","Université Nord Sud","Bonoumin · Abidjan","AKWABA, cérémonie d'accueil des nouveaux bacheliers, le 09 janvier 2027 à 08H00, Salle Hamed Bakayoko, avec trois panélistes juristes d'expression.","AKWABA, welcome ceremony for new graduates, on 09 January 2027 at 08:00 in Hamed Bakayoko Hall, with three legal speakers."],
["AUPROHADA-IUA","Institut Universitaire d'Abidjan","Abidjan","Formations, concours de plaidoirie et activités de la section sur le campus, pour les étudiants en droit de tous les niveaux.","Training, pleading competitions and chapter activities on campus for law students at every level."]];
function renderSections(){sectionList.innerHTML=sections.map(s=>`<article class="card"><span class="tag">${s[2]}</span><h3>${s[0]}</h3><p><b>${s[1]}</b></p><p>${currentLang==='en'?s[4]:s[3]}</p></article>`).join("")}
function setLang(l){
currentLang=l;
langFR.classList.toggle('on',l==='fr');
langEN.classList.toggle('on',l==='en');
document.documentElement.lang=l;
document.querySelectorAll('[data-fr]').forEach(el=>{if(el.dataset[l]!==undefined)el.textContent=el.dataset[l]});
document.querySelectorAll('[data-label-fr]').forEach(el=>{const label=el.dataset[l==='en'?'labelEn':'labelFr'];if(label)el.setAttribute('aria-label',label)});
document.querySelectorAll('[data-placeholder-fr]').forEach(el=>{el.placeholder=el.dataset[l==='en'?'placeholderEn':'placeholderFr']});
globalSearch.placeholder=l==='en'?'Search: pleading, company, AKWABA...':'Rechercher : plaidoirie, société, AKWABA...';
renderNews();refreshAuth();
toast(l==='fr'?'Langue modifiée':'Language changed');
}
const SUPABASE_URL="https://uwkqhkeehmdywskbwvro.supabase.co";
const SUPABASE_KEY="sb_publishable_VVETk6IPKklaxreMYb5uXg_0FIhkAk8";
const SESSION_KEY="auprohada_supabase_session";
const MEMBER_PAGES=['profil','presentation','publier','completer-profil'];
let session=null,myProfile=null,myPosts=[],notifications=[];
let avatarData='',coverData='',articleImageData='';
try{session=JSON.parse(localStorage.getItem(SESSION_KEY)||'null')}catch(error){console.error('Session AUPROHADA illisible :',error)}
function saveSession(){if(session)localStorage.setItem(SESSION_KEY,JSON.stringify(session));else localStorage.removeItem(SESSION_KEY)}
function setMemberData(user){
session.user=user;
myProfile=user.user_metadata||{};
myPosts=Array.isArray(myProfile.posts)?myProfile.posts:[];
notifications=Array.isArray(myProfile.notifications)?myProfile.notifications:[];
saveSession();
}
async function supabaseRequest(path,options){
const headers=new Headers(options&&options.headers?options.headers:{});
headers.set('apikey',SUPABASE_KEY);headers.set('Content-Type','application/json');
if(!headers.has('Authorization'))headers.set('Authorization',session&&session.access_token?'Bearer '+session.access_token:'Bearer '+SUPABASE_KEY);
const response=await fetch(SUPABASE_URL+path,{...options,headers:headers});
const payload=await response.json().catch(()=>null);
if(!response.ok)throw new Error(payload&&(payload.msg||payload.message||payload.error_description)||'Réponse Supabase '+response.status);
return payload;
}
async function updateMemberData(patch){
if(!session||!session.access_token)throw new Error('Session membre absente.');
const data={...(session.user.user_metadata||{}),...patch};
const user=await supabaseRequest('/auth/v1/user',{method:'PUT',body:JSON.stringify({data:data})});
setMemberData(user);
}
async function restoreSession(){
if(!session||!session.refresh_token){session=null;myProfile=null;refreshAuth();return}
if(session.expires_at&&session.expires_at>Date.now()/1000+30){setMemberData(session.user);refreshAuth();return}
try{
const response=await supabaseRequest('/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{Authorization:'Bearer '+SUPABASE_KEY},body:JSON.stringify({refresh_token:session.refresh_token})});
session={...response,expires_at:Date.now()/1000+(response.expires_in||3600)};
setMemberData(response.user);refreshAuth();
}catch(error){
console.error('Impossible de restaurer la session membre :',error);
session=null;myProfile=null;myPosts=[];notifications=[];saveSession();refreshAuth();
}
}
function makeStatus(container,message){
let status=container.querySelector('.member-status');
if(!status){status=document.createElement('p');status.className='member-status';status.setAttribute('role','status');container.appendChild(status)}
status.textContent=message;
}
async function notify(title,text,page){
notifications.unshift({id:Date.now(),title:title,text:text,page:page||'actus',read:false});
notifications=notifications.slice(0,30);
try{await updateMemberData({notifications:notifications});renderNotifs()}
catch(error){console.error('Impossible d’enregistrer la notification :',error);toast('Notification non enregistrée. Réessaie après reconnexion.')}
}
function renderNotifs(){
const unread=notifications.filter(n=>!n.read).length;
bellBadge.hidden=unread===0;bellBadge.textContent=unread>9?'9+':unread;
notifList.replaceChildren();
if(!notifications.length){const empty=document.createElement('p');empty.textContent=currentLang==='en'?'No notifications.':'Aucune notification.';notifList.appendChild(empty)}
notifications.forEach(n=>{
const item=document.createElement('div');item.className='notifItem';item.tabIndex=0;
const title=document.createElement('b');title.textContent=n.title;
const text=document.createElement('p');text.textContent=n.text;
item.append(title,text);item.addEventListener('click',()=>openNotif(n.id));notifList.appendChild(item);
});
dashNotifs.textContent=unread;
}
function toggleNotifications(){if(!session){toast('Connecte-toi pour voir tes notifications');go('connexion');return}notifPanel.classList.toggle('open')}
async function openNotif(id){
const n=notifications.find(x=>x.id===id);if(!n)return;n.read=true;notifPanel.classList.remove('open');
try{await updateMemberData({notifications:notifications});renderNotifs()}catch(error){console.error('Notification non mise à jour :',error)}
go(n.page);
}
async function markAllRead(){
notifications.forEach(n=>n.read=true);
try{await updateMemberData({notifications:notifications});renderNotifs()}
catch(error){console.error('Impossible d’enregistrer les notifications :',error);toast('Les notifications n’ont pas été enregistrées.')}
}
document.addEventListener('click',e=>{if(!e.target.closest('.bellWrap'))notifPanel.classList.remove('open')});
function renderMemberPosts(target,posts,editable){
target.replaceChildren();
if(!posts.length){const empty=document.createElement('p');empty.textContent=currentLang==='en'?'No posts yet.':'Aucune publication pour le moment.';target.appendChild(empty);return}
posts.forEach((post,index)=>{
const article=document.createElement('article');article.className='card';
const image=document.createElement('img');image.src=post.img||DEFAULT_COVER;image.alt='';image.loading='lazy';
const category=document.createElement('span');category.className='tag';category.textContent=categoryName(post.category||'Actualité');
const heading=document.createElement('h3');heading.textContent=post.title||'';
const content=document.createElement('p');content.textContent=post.content||'';
article.append(image,category,heading,content);
if(editable)article.addEventListener('click',()=>openMyPost(index));
target.appendChild(article);
});
}
function refreshAuth(){
const member=!!(session&&session.access_token&&myProfile);
guestGroup.style.display=member?'none':'flex';memberGroup.style.display=member?'flex':'none';
bellWrap.style.display=member?'block':'none';bellDivider.style.display=member?'block':'none';
if(member){
topAvatar.src=myProfile.avatar||DEFAULT_AVATAR;profileAvatar.src=myProfile.avatar||DEFAULT_AVATAR;profileCover.src=myProfile.cover||DEFAULT_COVER;
profileName.textContent=myProfile.full_name||(currentLang==='en'?'My profile':'Mon profil');profileMeta.textContent=(myProfile.university||'')+' • '+(myProfile.level||'');
profileBio.textContent=myProfile.bio||(currentLang==='en'?'AUPROHADA member.':'Membre de l’AUPROHADA.');profileUniversity.textContent=myProfile.university||'';
profileLevel.textContent=myProfile.level||'';profileCity.textContent=myProfile.city||'';profileWhatsapp.textContent=myProfile.whatsapp||'';
profileEmail.textContent=myProfile.email||'';profileFacebook.textContent=myProfile.facebook||'';profileLinkedIn.textContent=myProfile.linkedin||'';
publicAvatar.src=myProfile.avatar||DEFAULT_AVATAR;publicCover.src=myProfile.cover||DEFAULT_COVER;
publicName.textContent=myProfile.full_name||'';publicMeta.textContent=(myProfile.university||'')+' • '+(myProfile.level||'');
publicBio.textContent=myProfile.bio||'';publicUniversity.textContent=myProfile.university||'';publicCity.textContent=myProfile.city||'';
publicFacebook.textContent=myProfile.facebook||'';publicLinkedIn.textContent=myProfile.linkedin||'';
}else{myPosts=[];notifications=[];profileFacebook.textContent='';profileLinkedIn.textContent='';publicFacebook.textContent='';publicLinkedIn.textContent=''}
dashArticles.textContent=myPosts.length;renderMemberPosts(myArticles,myPosts,true);renderMemberPosts(publicArticles,myPosts,false);renderNotifs();
}
async function registerUser(e){
e.preventDefault();const form=e.currentTarget,fields=new FormData(form),button=form.querySelector('button[type="submit"]');if(button)button.disabled=true;
try{
const email=String(fields.get('email')).trim().toLowerCase();
const response=await supabaseRequest('/auth/v1/signup',{method:'POST',headers:{Authorization:'Bearer '+SUPABASE_KEY},body:JSON.stringify({email:email,password:fields.get('password'),data:{full_name:fields.get('full_name'),email:email,phone:fields.get('phone'),university:fields.get('university'),level:fields.get('level'),motivation:fields.get('motivation'),bio:'',city:'',whatsapp:fields.get('phone')||'',avatar:'',cover:'',posts:[],notifications:[]}})});
if(response.access_token){
session={...response,expires_at:Date.now()/1000+(response.expires_in||3600)};setMemberData(response.user);refreshAuth();
await notify('Bienvenue à l’AUPROHADA','AKWABA, 09 janvier 2027 à l’Université Nord Sud.','actus');
toast('Inscription enregistrée. Complète ton profil.');go('completer-profil');
}else{toast('Compte créé. Confirme ton adresse e-mail, puis connecte-toi.');go('connexion')}
}catch(error){console.error('Inscription Supabase impossible :',error);toast('Inscription impossible : '+error.message)}
finally{if(button)button.disabled=false}
}
async function loginUser(e){
e.preventDefault();const form=e.currentTarget,fields=new FormData(form),button=form.querySelector('button[type="submit"]');if(button)button.disabled=true;
try{
const response=await supabaseRequest('/auth/v1/token?grant_type=password',{method:'POST',headers:{Authorization:'Bearer '+SUPABASE_KEY},body:JSON.stringify({email:String(fields.get('email')).trim().toLowerCase(),password:fields.get('password')})});
session={...response,expires_at:Date.now()/1000+(response.expires_in||3600)};setMemberData(response.user);refreshAuth();
toast((currentLang==='en'?'Welcome ':'Bienvenue ')+(myProfile.full_name||''));go('profil');
}catch(error){console.error('Connexion Supabase impossible :',error);toast('Connexion impossible : '+error.message)}
finally{if(button)button.disabled=false}
}
async function logoutUser(){
try{if(session&&session.access_token)await supabaseRequest('/auth/v1/logout',{method:'POST'})}
catch(error){console.error('Déconnexion Supabase impossible :',error)}
finally{session=null;myProfile=null;myPosts=[];notifications=[];saveSession();refreshAuth();toast('Tu es déconnecté');go('home')}
}
function previewPhoto(input,imgId,varName){
const file=input.files&&input.files[0];if(!file)return;
if(!file.type.startsWith('image/')){toast('Choisis un fichier image.');input.value='';return}
if(file.size>5*1024*1024){toast('Image trop volumineuse : limite de 5 Mo.');input.value='';return}
const url=URL.createObjectURL(file),preview=document.getElementById(imgId),image=new Image();
image.onload=()=>{
const scale=Math.min(1,720/Math.max(image.width,image.height)),canvas=document.createElement('canvas');
canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
const data=canvas.toDataURL('image/jpeg',0.78);preview.src=data;URL.revokeObjectURL(url);
if(varName==='avatarData')avatarData=data;if(varName==='coverData')coverData=data;if(varName==='articleImageData')articleImageData=data;
};
image.onerror=()=>{URL.revokeObjectURL(url);toast('Impossible de lire ce fichier image.')};image.src=url;
}
async function saveProfile(e){
e.preventDefault();if(!session){go('connexion');return}
const form=e.currentTarget,fields=new FormData(form),button=form.querySelector('button[type="submit"]');if(button)button.disabled=true;
try{
await updateMemberData({bio:fields.get('bio'),city:fields.get('city'),whatsapp:fields.get('whatsapp'),facebook:fields.get('facebook'),linkedin:fields.get('linkedin'),avatar:avatarData||myProfile.avatar||'',cover:coverData||myProfile.cover||''});
avatarData='';coverData='';refreshAuth();toast('Profil enregistré dans Supabase.');go('profil');
}catch(error){console.error('Enregistrement du profil impossible :',error);toast('Profil non enregistré : '+error.message)}
finally{if(button)button.disabled=false}
}
async function publishArticle(e){
e.preventDefault();if(!session){go('connexion');return}
const form=e.currentTarget,fields=new FormData(form),button=form.querySelector('button[type="submit"]');if(button)button.disabled=true;
try{
const next=[{title:String(fields.get('title')).trim(),category:fields.get('category'),content:String(fields.get('content')).trim(),img:articleImageData||DEFAULT_COVER,date:new Date().toISOString()},...myPosts];
await updateMemberData({posts:next});articleImageData='';refreshAuth();await notify('Publication enregistrée',next[0].title,'profil');
toast('Publication enregistrée dans Supabase.');go('profil');
}catch(error){console.error('Publication Supabase impossible :',error);toast('Publication non enregistrée : '+error.message)}
finally{if(button)button.disabled=false}
}
function openMyPost(i){
const post=myPosts[i];if(!post)return;rTitle.textContent=post.title||'';rImg.hidden=false;rImg.src=post.img||DEFAULT_COVER;
rMeta.textContent=(myProfile.full_name||'')+' • '+(post.category||'');
const paragraph=document.createElement('p');paragraph.textContent=post.content||'';rText.replaceChildren(paragraph);go('article');
}
function openMyWhatsApp(){
const num=(myProfile.whatsapp||'').replace(/[^0-9]/g,'');
if(!num){toast('Ajoute ton numéro WhatsApp dans ton profil');go('completer-profil');return}
window.open('https://wa.me/'+num,'_blank','noopener,noreferrer');
}
function shareMyPage(){
if(navigator.share)navigator.share({title:'AUPROHADA',text:(myProfile.full_name||'')+' - Membre AUPROHADA',url:location.href}).catch(error=>{if(error.name!=='AbortError')console.error('Partage impossible :',error)});
else if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(()=>toast('Lien copié !')).catch(error=>{console.error('Copie du lien impossible :',error);toast('Copie automatique indisponible.')});
}
async function sendContact(e){
e.preventDefault();const form=e.currentTarget,fields=new FormData(form),button=form.querySelector('button[type="submit"]');
const status=makeStatus(form,currentLang==='en'?'Sending…':'Envoi en cours…');if(button)button.disabled=true;
try{
const response=await fetch(SUPABASE_URL+'/rest/v1/contact_messages',{method:'POST',headers:{'Content-Type':'application/json','apikey':SUPABASE_KEY,'Authorization':'Bearer '+SUPABASE_KEY,'Prefer':'return=minimal'},body:JSON.stringify({name:String(fields.get('nom')).trim(),email:String(fields.get('email')).trim().toLowerCase(),subject:String(fields.get('objet')||'Message AUPROHADA').trim(),message:String(fields.get('message')).trim()})});
if(!response.ok)throw new Error('Supabase HTTP '+response.status);
status.textContent=currentLang==='en'?'Your message was recorded.':'Votre message a été enregistré.';form.reset();
}catch(error){console.error('Envoi du contact impossible :',error);status.textContent=currentLang==='en'?'Message not sent. The Supabase contact_messages table or its insert policy is not available.':'Message non transmis. La table contact_messages ou sa règle d’insertion Supabase n’est pas disponible.'}
finally{if(button)button.disabled=false}
}
function searchSite(){
const q=globalSearch.value.trim();if(!q)return;
const normalized=q.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const found=data.filter(a=>[a.t,a.te,a.c,a.d,a.de].join(' ').toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(normalized));
const archive=(window.AUPROHADA_PUBLICATIONS||[]).filter(item=>{
const body=(item.body||[]).map(section=>[section.heading,...(section.paragraphs||[])].join(' ')).join(' ');
const text=[item.title,item.category,item.summary,item.imageAlt,body].join(' ').toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
return item.status==='published'&&text.includes(normalized)&&!data.some(article=>article.slug===item.slug);
});
if(!found.length&&!archive.length){toast((currentLang==='en'?'No results for: ':'Aucun résultat pour : ')+q);return}
actusIntro.textContent=currentLang==='en'?`${found.length+archive.length} result(s) for: ${q}`:`${found.length+archive.length} résultat(s) pour : ${q}`;
const local=document.createElement('div');local.innerHTML=found.map(article=>card(article,data.indexOf(article))).join('');
allNews.replaceChildren(...local.children,...archive.map(createArchiveResult));
go('actus');
}
function createArchiveResult(item){
const cardElement=document.createElement('article');cardElement.className='card';
const link=document.createElement('a');link.href='#article';link.style.color='inherit';link.style.textDecoration='none';
link.addEventListener('click',event=>{event.preventDefault();openArchiveArticle(item.slug)});
const image=document.createElement('img');image.loading='lazy';image.src=item.image;image.alt=item.imageAlt||item.title;
const category=document.createElement('span');category.className='tag';
const categoryTranslations={'Vie associative':'Community life','Formations':'Training','Conférences et rencontres scientifiques':'Conferences and scientific meetings','Concours et excellence académique':'Competitions and academic excellence','Activités des sections':'Chapter activities','Communiqués et annonces':'Announcements','Partenariats et opportunités':'Partnerships and opportunities'};
category.textContent=currentLang==='en'?(categoryTranslations[item.category]||item.category):item.category;
const heading=document.createElement('h3');heading.textContent=item.title;
link.append(image,category,heading);
const summary=document.createElement('p');summary.textContent=item.summary||'';
const meta=document.createElement('p');meta.className='meta';meta.textContent=[item.author||'AUPROHADA',item.date].filter(Boolean).join(' • ');
cardElement.append(link,summary,meta);return cardElement;
}
function openArchiveArticle(slug){
const item=(window.AUPROHADA_PUBLICATIONS||[]).find(publication=>publication.slug===slug);
if(!item){toast('Publication introuvable.');return}
rTitle.textContent=item.title||'';
rMeta.textContent=[item.category,item.author,item.date].filter(Boolean).join(' • ');
rImg.alt=item.imageAlt||item.title||'';
rImg.hidden=!item.image;
rImg.onerror=()=>{rImg.hidden=true};
if(item.image)rImg.src=item.image;
const content=[];
if(item.summary){const summary=document.createElement('p');summary.textContent=item.summary;content.push(summary)}
(Array.isArray(item.body)?item.body:[]).forEach(section=>{
if(section.heading){const heading=document.createElement('h2');heading.textContent=section.heading;content.push(heading)}
(Array.isArray(section.paragraphs)?section.paragraphs:[]).forEach(text=>{const paragraph=document.createElement('p');paragraph.textContent=text;content.push(paragraph)});
});
(Array.isArray(item.gallery)?item.gallery:[]).forEach(photo=>{
const src=typeof photo==='string'?photo:photo&&(photo.url||photo.src);
if(!src)return;
const image=document.createElement('img');image.src=src;image.alt=(photo&&photo.alt)||item.title||'';image.loading='lazy';image.style.maxWidth='100%';content.push(image);
});
if(item.source){const source=document.createElement('a');source.className='officialLink';source.href=item.source;source.target='_blank';source.rel='noopener noreferrer';source.textContent=currentLang==='en'?'Read the original publication':'Consulter la publication originale';content.push(source)}
rText.replaceChildren(...content);
go('article');
}
function openArticle(i){
const a=data[i];
if(a.slug&&(window.AUPROHADA_PUBLICATIONS||[]).some(item=>item.slug===a.slug)){openArchiveArticle(a.slug);return}
rTitle.textContent=currentLang==='en'?a.te:a.t;
rImg.hidden=false;rImg.src=a.img;
 rMeta.textContent='AUPROHADA • '+a.c;
const summary=document.createElement('p');summary.textContent=currentLang==='en'?a.de:a.d;
const context=document.createElement('p');context.style.marginTop='14px';context.textContent=currentLang==='en'?'Since its creation on 31 January 2017, AUPROHADA has organised training, conferences, pleading competitions and professional meetings across its 18 university chapters.':'Depuis sa création le 31 janvier 2017, l’AUPROHADA multiplie les formations, conférences, concours de plaidoirie et rencontres professionnelles dans ses 18 sections universitaires.';
rText.replaceChildren(summary,context);
go('article');
}
function go(id){
if(MEMBER_PAGES.includes(id)&&!myProfile){toast('Inscris-toi ou connecte-toi pour accéder à ton espace membre');id='connexion';}
document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
document.getElementById(id).classList.add('active');
document.querySelectorAll('#menu a').forEach(a=>a.classList.toggle('on',a.dataset.p===id));
if(id!=='article')lastPage=id;
searchBar.classList.remove('open');scrollTo(0,0);
}
function routeFromHash(){
const routes={accueil:'home',apropos:'apropos',ohada:'actes',activites:'actus',actus:'actus',contact:'contact'};
const route=routes[decodeURIComponent(location.hash.slice(1))];
if(route)go(route);
}
addEventListener('hashchange',routeFromHash);
function toast(m){
const translations={'Aucune publication pour le moment.':'No posts yet.','Tu es déconnecté':'You are signed out.','Profil enregistré dans Supabase.':'Profile saved to Supabase.','Lien copié !':'Link copied!','Copie automatique indisponible.':'Automatic copy is unavailable.','Inscription enregistrée. Complète ton profil.':'Account created. Complete your profile.','Compte créé. Confirme ton adresse e-mail, puis connecte-toi.':'Account created. Confirm your email address, then sign in.','Langue modifiée':'Language changed','Connecte-toi pour voir tes notifications':'Sign in to view your notifications','Ajoute ton numéro WhatsApp dans ton profil':'Add your WhatsApp number to your profile','Inscris-toi ou connecte-toi pour accéder à ton espace membre':'Sign up or sign in to access your member area','Choisis un fichier image.':'Choose an image file.','Image trop volumineuse : limite de 5 Mo.':'Image is too large: 5 MB limit.','Impossible de lire ce fichier image.':'Unable to read this image file.'};
let message=currentLang==='en'?(translations[m]||m):m;
if(currentLang==='en'&&m.startsWith('Inscription impossible : '))message='Sign-up failed: '+m.slice('Inscription impossible : '.length);
if(currentLang==='en'&&m.startsWith('Connexion impossible : '))message='Sign-in failed: '+m.slice('Connexion impossible : '.length);
if(currentLang==='en'&&m.startsWith('Aucun résultat pour : '))message='No results for: '+m.slice('Aucun résultat pour : '.length);
const t=document.getElementById('toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800)
}
function toggleSearch(){searchBar.classList.toggle('open');if(searchBar.classList.contains('open'))globalSearch.focus()}
function selectFactorCard(el){document.querySelectorAll('.factorCard').forEach(f=>f.classList.remove('on'));el.classList.add('on')}
addEventListener('scroll',()=>{const h=document.documentElement;progress.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'});
renderNews();refreshAuth();restoreSession();
if(location.hash)routeFromHash();
const actsScript=document.createElement('script');actsScript.src='actes.js';actsScript.onload=renderActes;actsScript.onerror=()=>console.error('Impossible de charger les textes des Actes Uniformes.');document.body.appendChild(actsScript);
const newsletterScript=document.createElement('script');newsletterScript.src='newsletter.js';newsletterScript.defer=true;document.body.appendChild(newsletterScript);
