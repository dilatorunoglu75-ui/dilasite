const campaigns = [
  {name:"Yeni nesil mobil deneyimi",client:"Nova Teknoloji",initials:"N",clientClass:"client-nova",channel:"Basın & PR",channelClass:"",date:"12 Ara 2026",status:"Devam ediyor",progress:72},
  {name:"Kışın tadı başka",client:"Fora Coffee",initials:"F",clientClass:"client-fora",channel:"Sosyal medya",channelClass:"orange",date:"08 Ara 2026",status:"Devam ediyor",progress:54},
  {name:"Doğadan gelen güzellik",client:"Vera Organics",initials:"V",clientClass:"client-vera",channel:"Dijital reklam",channelClass:"blue",date:"02 Ara 2026",status:"Devam ediyor",progress:88},
  {name:"Şehrin yeni ritmi",client:"Arvo Studio",initials:"A",clientClass:"client-arvo",channel:"Etkinlik",channelClass:"green",date:"20 Ara 2026",status:"Planlanıyor",progress:24},
  {name:"Yılbaşı hediye rehberi",client:"Fora Coffee",initials:"F",clientClass:"client-fora",channel:"Basın & PR",channelClass:"",date:"22 Ara 2026",status:"Planlanıyor",progress:12},
  {name:"İyi yaşam, iyi hisset",client:"Vera Organics",initials:"V",clientClass:"client-vera",channel:"Sosyal medya",channelClass:"orange",date:"01 Ara 2026",status:"Devam ediyor",progress:63},
  {name:"Geleceğe bağlan",client:"Nova Teknoloji",initials:"N",clientClass:"client-nova",channel:"Dijital reklam",channelClass:"blue",date:"28 Kas 2026",status:"Devam ediyor",progress:91},
  {name:"Tasarımın ötesinde",client:"Arvo Studio",initials:"A",clientClass:"client-arvo",channel:"Basın & PR",channelClass:"",date:"18 Ara 2026",status:"Planlanıyor",progress:18}
];

const contacts = [
  {name:"Selin Aksoy",publication:"Ekonomist",initials:"SA",category:"Gazeteci",expertise:"Teknoloji · İş dünyası",last:"Dün",relation:"Güçlü ilişki"},
  {name:"Mert Kaya",publication:"Marketing Türkiye",initials:"MK",category:"Editör",expertise:"Pazarlama · İletişim",last:"12 Ara",relation:"Düzenli iletişim"},
  {name:"Ece Demir",publication:"Hürriyet",initials:"ED",category:"Gazeteci",expertise:"Yaşam · Sürdürülebilirlik",last:"10 Ara",relation:"Güçlü ilişki"},
  {name:"Can Ergin",publication:"Bigumigu",initials:"CE",category:"Editör",expertise:"Tasarım · Yaratıcılık",last:"08 Ara",relation:"Yeni tanışıldı"},
  {name:"Duru Yalçın",publication:"@duruyasiyor",initials:"DY",category:"İçerik üreticisi",expertise:"Yaşam · Güzellik",last:"05 Ara",relation:"Düzenli iletişim"},
  {name:"Bora Aydın",publication:"Webrazzi",initials:"BA",category:"Gazeteci",expertise:"Teknoloji · Girişim",last:"02 Ara",relation:"Güçlü ilişki"}
];

const toast = document.querySelector(".toast");
let toastTimer;
let statusFilter = "Tümü";
let searchTerm = "";
let mediaSearchTerm = "";
let contactCategoryFilter = "";
let contactTopicFilter = "";
let contactRelationFilter = "";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function campaignMarkup(campaign) {
  const statusClass = campaign.status === "Devam ediyor" ? "status-active" : "status-plan";
  const name = escapeHTML(campaign.name);
  const client = escapeHTML(campaign.client);
  const goal = escapeHTML(campaign.goal || "Marka iletişim kampanyası");
  return `<tr>
    <td><div class="campaign-name"><span class="client-avatar ${campaign.clientClass}">${escapeHTML(campaign.initials)}</span><div><strong>${name}</strong><small>${goal}</small></div></div></td>
    <td>${client}</td>
    <td><span class="channel-cell"><i class="channel-dot ${campaign.channelClass}"></i>${escapeHTML(campaign.channel)}</span></td>
    <td>${escapeHTML(campaign.date)}</td>
    <td><span class="status-pill ${statusClass}">${escapeHTML(campaign.status)}</span></td>
    <td><span class="progress-cell"><span class="progress-track"><i style="width:${campaign.progress}%"></i></span><span>${campaign.progress}%</span></span></td>
    <td><button class="row-menu" data-campaign="${name}" aria-label="${name} seçenekleri">···</button></td>
  </tr>`;
}

function renderCampaigns() {
  const filtered = campaigns.filter(campaign =>
    (statusFilter === "Tümü" || campaign.status === statusFilter) &&
    `${campaign.name} ${campaign.client} ${campaign.channel}`.toLocaleLowerCase("tr-TR").includes(searchTerm.toLocaleLowerCase("tr-TR"))
  );
  document.querySelector(".nav-count").textContent = campaigns.length;
  document.querySelector("#campaign-table-body").innerHTML = filtered.map(campaignMarkup).join("") || '<tr><td colspan="7">Aramana uygun kampanya bulunamadı.</td></tr>';
  document.querySelector("#dashboard-campaign-body").innerHTML = campaigns.slice(0,4).map(campaignMarkup).join("");
}

function renderContacts(term = mediaSearchTerm) {
  mediaSearchTerm = term;
  const filtered = contacts.filter(contact => {
    const searchMatches = `${contact.name} ${contact.publication} ${contact.category} ${contact.expertise}`.toLocaleLowerCase("tr-TR").includes(mediaSearchTerm.toLocaleLowerCase("tr-TR"));
    const categoryMatches = !contactCategoryFilter || contact.category === contactCategoryFilter;
    const topicMatches = !contactTopicFilter || contact.expertise.toLocaleLowerCase("tr-TR").includes(contactTopicFilter.toLocaleLowerCase("tr-TR"));
    const relationMatches = !contactRelationFilter || contact.relation === contactRelationFilter;
    return searchMatches && categoryMatches && topicMatches && relationMatches;
  });
  const body = document.querySelector("#media-table-body");
  body.innerHTML = filtered.map(contact => `<tr>
    <td><div class="media-person"><span class="profile-avatar">${escapeHTML(contact.initials)}</span><div><strong>${escapeHTML(contact.name)}</strong><small>${escapeHTML(contact.publication)}</small></div></div></td>
    <td><span class="category-pill">${escapeHTML(contact.category)}</span></td>
    <td>${escapeHTML(contact.expertise)}</td><td>${escapeHTML(contact.last)}</td>
    <td><span class="relationship">${escapeHTML(contact.relation)}</span></td>
    <td><button class="row-menu contact-menu" data-contact="${escapeHTML(contact.name)}" aria-label="${escapeHTML(contact.name)} seçenekleri">···</button></td>
  </tr>`).join("") || '<tr><td colspan="6">Aramana uygun kişi bulunamadı.</td></tr>';
}

function openView(view) {
  const panel = document.querySelector(`[data-panel="${view}"]`);
  if (!panel) return;
  document.querySelectorAll(".view-panel").forEach(item => item.classList.toggle("active", item === panel));
  document.querySelectorAll(".nav-item[data-view]").forEach(item => item.classList.toggle("active", item.dataset.view === view));
  const activeNav = document.querySelector(`.nav-item[data-view="${view}"]`);
  document.querySelector("#breadcrumb-current").textContent = activeNav ? (activeNav.dataset.title || activeNav.textContent.trim()) : "Genel Bakış";
  window.scrollTo({top:0,behavior:"smooth"});
}

function openModal() {
  document.querySelector(".campaign-modal").classList.add("open");
  document.querySelector(".modal-backdrop").classList.add("open");
  document.querySelector('input[name="name"]').focus();
}

function closeModal() {
  document.querySelector(".campaign-modal").classList.remove("open");
  document.querySelector(".modal-backdrop").classList.remove("open");
}

let selectedCampaign = null;
let selectedContact = null;
let calendarWeekStart = new Date(2026,11,14);
const calendarToday = new Date(2026,11,17);
const calendarEvents = [
  {date:"2026-12-14",time:"09:30",client:"Vera Organics",title:"İçerik planı",kind:"event-blue"},
  {date:"2026-12-14",time:"14:00",client:"Nova",title:"Haftalık sync",kind:"event-purple"},
  {date:"2026-12-15",time:"11:00",client:"Fora Coffee",title:"Reels çekimi",kind:"event-orange"},
  {date:"2026-12-16",time:"10:00",client:"Arvo Studio",title:"Basın bülteni",kind:"event-green"},
  {date:"2026-12-16",time:"15:30",client:"Vera Organics",title:"Onay toplantısı",kind:"event-purple"},
  {date:"2026-12-17",time:"10:30",client:"Nova",title:"Bülten gönderimi",kind:"event-purple"},
  {date:"2026-12-17",time:"13:00",client:"Fora Coffee",title:"İçerik onayı",kind:"event-orange"},
  {date:"2026-12-17",time:"15:30",client:"Arvo Studio",title:"Medya buluşması",kind:"event-blue"},
  {date:"2026-12-18",time:"09:00",client:"Vera Organics",title:"Aylık rapor",kind:"event-green"},
  {date:"2026-12-18",time:"14:30",client:"Nova",title:"Influencer brief",kind:"event-blue"}
];

function openUtilityModal(kicker,title,content,actions = []) {
  document.querySelector("#utility-kicker").textContent = kicker;
  document.querySelector("#utility-title").textContent = title;
  document.querySelector("#utility-content").innerHTML = content;
  document.querySelector("#utility-actions").innerHTML = actions.map(action =>
    `<button type="button" class="${action.className || "utility-action"}" data-utility-action="${action.action}">${escapeHTML(action.label)}</button>`
  ).join("");
  document.querySelector(".utility-modal").classList.add("open");
  document.querySelector(".utility-modal").setAttribute("aria-hidden","false");
  document.querySelector(".utility-backdrop").classList.add("open");
}

function closeUtilityModal() {
  document.querySelector(".utility-modal").classList.remove("open");
  document.querySelector(".utility-modal").setAttribute("aria-hidden","true");
  document.querySelector(".utility-backdrop").classList.remove("open");
}

function showCampaignDetails(name) {
  selectedCampaign = campaigns.find(campaign => campaign.name === name);
  if (!selectedCampaign) {
    showToast("Bu kampanya artık listede bulunmuyor.");
    return;
  }
  const campaign = selectedCampaign;
  openUtilityModal("KAMPANYA ÖZETİ",campaign.name,`<dl class="detail-list">
    <div><dt>Müşteri</dt><dd>${escapeHTML(campaign.client)}</dd></div>
    <div><dt>Kanal</dt><dd>${escapeHTML(campaign.channel)}</dd></div>
    <div><dt>Başlangıç</dt><dd>${escapeHTML(campaign.date)}</dd></div>
    <div><dt>Durum</dt><dd>${escapeHTML(campaign.status)}</dd></div>
    <div><dt>İlerleme</dt><dd>${campaign.progress}%</dd></div>
    <div class="detail-wide"><dt>Hedef</dt><dd>${escapeHTML(campaign.goal || "Marka iletişim kampanyası")}</dd></div>
  </dl>`,[
    {label:"Kapat",action:"close"},
    {label:"Kampanyayı kopyala",action:"duplicate-campaign"},
    {label:"Arşivle",action:"archive-campaign"}
  ]);
}

function showContactDetails(name) {
  selectedContact = contacts.find(contact => contact.name === name);
  if (!selectedContact) {
    showToast("Bu kişi artık rehberde bulunmuyor.");
    return;
  }
  const contact = selectedContact;
  const emailRow = contact.email ? `<div class="detail-wide"><dt>E-posta</dt><dd>${escapeHTML(contact.email)}</dd></div>` : "";
  const actions = [{label:"Kapat",action:"close"}];
  if (contact.email) actions.push({label:"E-posta gönder",action:"email-contact"});
  actions.push({label:"Kişiyi kaldır",action:"remove-contact"});
  openUtilityModal("MEDYA REHBERİ",contact.name,`<dl class="detail-list">
    <div><dt>Yayın</dt><dd>${escapeHTML(contact.publication)}</dd></div>
    <div><dt>Kategori</dt><dd>${escapeHTML(contact.category)}</dd></div>
    <div class="detail-wide"><dt>Uzmanlık</dt><dd>${escapeHTML(contact.expertise)}</dd></div>
    ${emailRow}
    <div><dt>Son iletişim</dt><dd>${escapeHTML(contact.last)}</dd></div>
    <div><dt>İlişki</dt><dd>${escapeHTML(contact.relation)}</dd></div>
  </dl>`,actions);
}

function openContactForm() {
  openUtilityModal("MEDYA REHBERİ","Yeni kişi ekle",`<form id="contact-form" class="utility-form">
    <label>Ad soyad<input name="name" required minlength="2" placeholder="Kişinin adı"></label>
    <label>Yayın / kurum<input name="publication" required placeholder="Yayın veya kurum adı"></label>
    <div class="form-row"><label>Kategori<select name="category"><option>Gazeteci</option><option>Editör</option><option>İçerik üreticisi</option><option>Yayın</option></select></label><label>İlişki<select name="relation"><option>Yeni tanışıldı</option><option>Düzenli iletişim</option><option>Güçlü ilişki</option></select></label></div>
    <label>Uzmanlık alanı<input name="expertise" required placeholder="Örn. Teknoloji · İş dünyası"></label>
    <label>E-posta <span class="optional-note">(isteğe bağlı)</span><input name="email" type="email" placeholder="isim@yayin.com"></label>
    <button class="primary-button utility-submit" type="submit">Kişiyi kaydet <span>→</span></button>
  </form>`);
}

function openCalendarForm() {
  const day = new Date(calendarToday);
  const date = `${day.getFullYear()}-${String(day.getMonth()+1).padStart(2,"0")}-${String(day.getDate()).padStart(2,"0")}`;
  openUtilityModal("İÇERİK TAKVİMİ","Etkinlik ekle",`<form id="calendar-event-form" class="utility-form">
    <label>Etkinlik adı<input name="title" required placeholder="Örn. Basın bülteni gönderimi"></label>
    <div class="form-row"><label>Müşteri / marka<input name="client" required placeholder="Marka adı"></label><label>Tarih<input name="date" type="date" value="${date}" required></label></div>
    <div class="form-row"><label>Saat<input name="time" type="time" value="10:00" required></label><label>Tür<select name="kind"><option value="event-purple">Basın & PR</option><option value="event-orange">Sosyal medya</option><option value="event-blue">Etkinlik</option><option value="event-green">Raporlama</option></select></label></div>
    <button class="primary-button utility-submit" type="submit">Takvime ekle <span>→</span></button>
  </form>`);
}

function localDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}

function renderCalendar() {
  const grid = document.querySelector(".week-grid");
  const columns = [];
  for (let index=0; index<7; index++) {
    const date = new Date(calendarWeekStart);
    date.setDate(calendarWeekStart.getDate()+index);
    const key = localDateKey(date);
    const isToday = key === localDateKey(calendarToday);
    const dayLabel = date.toLocaleDateString("tr-TR",{weekday:"short"}).replace(".","").toLocaleUpperCase("tr-TR");
    const events = calendarEvents.filter(item => item.date === key).sort((a,b) => a.time.localeCompare(b.time));
    columns.push(`<div class="day-column ${isToday ? "today-column" : ""}">
      <div class="day-heading"><span>${dayLabel}</span><strong>${date.getDate()}</strong>${isToday ? "<i>BUGÜN</i>" : ""}</div>
      ${events.map(item => `<div class="calendar-event ${item.kind}"><b>${escapeHTML(item.time)}</b><span>${escapeHTML(item.client)}<br>${escapeHTML(item.title)}</span></div>`).join("")}
    </div>`);
  }
  grid.innerHTML = columns.join("");
  const weekEnd = new Date(calendarWeekStart);
  weekEnd.setDate(calendarWeekStart.getDate()+6);
  const month = calendarWeekStart.toLocaleDateString("tr-TR",{month:"long"});
  const endMonth = weekEnd.getMonth() === calendarWeekStart.getMonth() ? "" : ` – ${weekEnd.toLocaleDateString("tr-TR",{month:"short"})}`;
  document.querySelector(".calendar-panel .panel-kicker").textContent = `${month} ${calendarWeekStart.getFullYear()}`.toLocaleUpperCase("tr-TR");
  document.querySelector(".calendar-panel h2").textContent = `${calendarWeekStart.getDate()}${endMonth} – ${weekEnd.getDate()} ${weekEnd.toLocaleDateString("tr-TR",{month:"long"})}`;
}

function shiftCalendarWeek(amount) {
  calendarWeekStart.setDate(calendarWeekStart.getDate()+amount*7);
  renderCalendar();
}

function downloadCsv(filename,headers,rows) {
  const quote = value => `"${String(value ?? "").replace(/"/g,'""')}"`;
  const csv = [headers,...rows].map(row => row.map(quote).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url),1000);
  showToast(`${filename} indirilmeye hazır.`);
}

function exportPressReport() {
  const articles = Array.from(document.querySelectorAll(".press-row")).filter(row => !row.hidden).map(row => [
    row.querySelector(".press-headline strong").textContent,
    row.querySelector(".press-headline p").textContent,
    row.querySelector(".reach-label strong").textContent,
    row.querySelector(".sentiment-pill").textContent.trim()
  ]);
  downloadCsv("privora-basin-raporu.csv",["Haber","Kaynak","Erişim","Duygu"],articles);
}

function exportPerformanceReport() {
  const rows = campaigns.map(item => [item.name,item.client,item.channel,item.date,item.status,`${item.progress}%`]);
  downloadCsv("privora-kampanya-raporu.csv",["Kampanya","Müşteri","Kanal","Başlangıç","Durum","İlerleme"],rows);
}

function getChartPeriod(period) {
  const options = {
    "30":{summary:"2,4M",change:"%18,6",labels:["18 Kas","23 Kas","28 Kas","03 Ara","08 Ara","13 Ara","17 Ara"],ticks:["3M","2M","1M","0"]},
    "7":{summary:"684K",change:"%9,4",labels:["11 Ara","12 Ara","13 Ara","14 Ara","15 Ara","16 Ara","17 Ara"],ticks:["800K","600K","400K","0"]},
    "year":{summary:"18,2M",change:"%31,2",labels:["Oca","Mar","May","Tem","Eyl","Kas","Ara"],ticks:["20M","15M","10M","0"]}
  };
  const result = options[period];
  document.querySelector(".chart-summary strong").textContent = result.summary;
  document.querySelector(".chart-summary b").textContent = `↗ ${result.change}`;
  document.querySelectorAll(".chart-x-labels span").forEach((label,index) => label.textContent = result.labels[index]);
  document.querySelectorAll(".chart-y-labels span").forEach((label,index) => label.textContent = result.ticks[index]);
}

document.querySelectorAll(".nav-item[data-view]").forEach(button => button.addEventListener("click", () => openView(button.dataset.view)));
document.querySelectorAll("[data-view-link]").forEach(button => button.addEventListener("click", () => openView(button.dataset.viewLink)));
document.querySelectorAll(".brand[href='#']").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  if (link.classList.contains("auth-brand")) closeAccountModal();
  openView("overview");
}));
document.querySelector(".workspace-switch").addEventListener("click", () => openView("settings"));
document.querySelectorAll(".create-campaign").forEach(button => button.addEventListener("click", openModal));
document.querySelector(".modal-close").addEventListener("click", closeModal);
document.querySelector(".cancel-modal").addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);

document.querySelector("#campaign-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name").trim();
  const client = form.get("client").trim();
  const dateValue = new Date(`${form.get("date")}T12:00:00`);
  const initials = client.split(/\s+/).slice(0,2).map(part => part[0]).join("").toLocaleUpperCase("tr-TR");
  const channel = form.get("channel");
  const channelClass = channel === "Sosyal medya" ? "orange" : channel === "Dijital reklam" ? "blue" : channel === "Etkinlik" ? "green" : "";
  const clientClass = client.toLocaleLowerCase("tr-TR").includes("fora") ? "client-fora" : client.toLocaleLowerCase("tr-TR").includes("vera") ? "client-vera" : client.toLocaleLowerCase("tr-TR").includes("arvo") ? "client-arvo" : "client-nova";
  campaigns.unshift({name,client,initials,clientClass,channel,channelClass,date:dateValue.toLocaleDateString("tr-TR",{day:"2-digit",month:"short",year:"numeric"}),status:form.get("status"),progress:0,goal:form.get("goal").trim() || "Marka iletişim kampanyası"});
  renderCampaigns();
  event.currentTarget.reset();
  closeModal();
  openView("campaigns");
  showToast(`“${name}” kampanyası oluşturuldu.`);
});

document.querySelectorAll(".status-filter").forEach(button => button.addEventListener("click", () => {
  statusFilter = button.dataset.status;
  document.querySelectorAll(".status-filter").forEach(item => item.classList.toggle("active", item === button));
  renderCampaigns();
}));

document.querySelector("#global-search").addEventListener("input", event => {
  searchTerm = event.target.value.trim();
  renderCampaigns();
  if (document.querySelector('[data-panel="campaigns"]').classList.contains("active")) {
    statusFilter = "Tümü";
    document.querySelectorAll(".status-filter").forEach(item => item.classList.toggle("active", item.dataset.status === "Tümü"));
    renderCampaigns();
  }
});
document.querySelector("#media-search").addEventListener("input", event => renderContacts(event.target.value.trim()));
document.querySelector("#contact-category-filter").addEventListener("change", event => {
  contactCategoryFilter = event.target.value;
  renderContacts();
});
document.querySelector("#contact-topic-filter").addEventListener("change", event => {
  contactTopicFilter = event.target.value;
  renderContacts();
});
document.querySelector("#contact-relation-filter").addEventListener("change", event => {
  contactRelationFilter = event.target.value;
  renderContacts();
});

document.querySelector(".notification-button").addEventListener("click", event => {
  event.stopPropagation();
  document.querySelector(".notification-popover").classList.toggle("open");
});
document.querySelector(".close-notifications").addEventListener("click", () => document.querySelector(".notification-popover").classList.remove("open"));
document.querySelector(".mark-read").addEventListener("click", () => {
  document.querySelector(".notification-popover").classList.remove("open");
  document.querySelector(".notification-button i").style.display = "none";
  showToast("Bildirimlerin okundu olarak işaretlendi.");
});
document.addEventListener("click", event => {
  if (!event.target.closest(".notification-popover") && !event.target.closest(".notification-button")) document.querySelector(".notification-popover").classList.remove("open");
});

document.querySelector("#global-search").addEventListener("keydown",event => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  const query = event.currentTarget.value.trim();
  if (!query) return;
  const campaignMatch = campaigns.some(item => `${item.name} ${item.client} ${item.channel}`.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR")));
  const contactMatch = contacts.some(item => `${item.name} ${item.publication} ${item.category} ${item.expertise}`.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR")));
  if (campaignMatch) {
    statusFilter = "Tümü";
    document.querySelectorAll(".status-filter").forEach(button => button.classList.toggle("active",button.dataset.status === "Tümü"));
    openView("campaigns");
  } else if (contactMatch) {
    document.querySelector("#media-search").value = query;
    renderContacts(query);
    openView("media");
  } else {
    openView("press");
    document.querySelectorAll(".press-row").forEach(row => row.hidden = !row.innerText.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR")));
    showToast(document.querySelector(".press-row:not([hidden])") ? "Basın yansımaları arandı." : "Bu aramayla eşleşen kayıt bulunamadı.");
  }
});

document.querySelector(".help-button").addEventListener("click",() => openView("help"));
document.querySelector("#add-calendar-event").addEventListener("click",openCalendarForm);
document.querySelector("#add-contact").addEventListener("click",openContactForm);
document.querySelector("#export-press").addEventListener("click",exportPressReport);
document.querySelector("#export-report").addEventListener("click",exportPerformanceReport);
document.querySelector("#press-brand-filter").addEventListener("change",event => {
  const brand = event.target.value.toLocaleLowerCase("tr-TR").split(" ")[0];
  document.querySelectorAll(".press-row").forEach(row => row.hidden = Boolean(brand) && !row.innerText.toLocaleLowerCase("tr-TR").includes(brand));
});
document.querySelector("#report-period").addEventListener("change",event => {
  const scales = {30:[91,78,72,64],90:[96,83,76,71],year:[88,92,81,74]};
  document.querySelectorAll(".report-bars>div").forEach((row,index) => {
    const score = scales[event.target.value][index];
    row.querySelector("i").style.width = `${score}%`;
    row.querySelector("b").textContent = `${score}%`;
  });
  document.querySelector(".report-panel h2").textContent = event.target.selectedOptions[0].textContent + " performansı";
});
document.querySelector(".chart-controls select").addEventListener("change",event => getChartPeriod(event.target.value));
document.querySelector(".save-settings").addEventListener("click",() => {
  const name = document.querySelector("#workspace-name").value.trim();
  if (!name) {
    showToast("Çalışma alanı adı boş bırakılamaz.");
    document.querySelector("#workspace-name").focus();
    return;
  }
  try {
    localStorage.setItem("gelecek-workspace-name",name);
    document.querySelector(".workspace-switch strong").textContent = name;
    showToast("Çalışma alanı adı kaydedildi.");
  } catch (error) {
    showToast(`Ayarlar kaydedilemedi: ${error.message}`);
  }
});
document.querySelector(".filter-toggle").addEventListener("click",event => {
  const filters = document.querySelector(".extra-filters");
  filters.hidden = !filters.hidden;
  event.currentTarget.setAttribute("aria-expanded",String(!filters.hidden));
});
document.querySelector(".clear-contact-filters").addEventListener("click",() => {
  mediaSearchTerm = "";
  contactCategoryFilter = "";
  contactTopicFilter = "";
  contactRelationFilter = "";
  document.querySelector("#media-search").value = "";
  document.querySelector("#contact-category-filter").value = "";
  document.querySelector("#contact-topic-filter").value = "";
  document.querySelector("#contact-relation-filter").value = "";
  renderContacts();
});
document.querySelector(".calendar-controls").addEventListener("click",event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.getAttribute("aria-label") === "Önceki hafta") shiftCalendarWeek(-1);
  else if (button.getAttribute("aria-label") === "Sonraki hafta") shiftCalendarWeek(1);
  else {
    const weekday = (calendarToday.getDay()+6)%7;
    calendarWeekStart = new Date(calendarToday);
    calendarWeekStart.setDate(calendarToday.getDate()-weekday);
    renderCalendar();
  }
});
document.querySelector(".plan-card>a").addEventListener("click",event => {
  event.preventDefault();
  openUtilityModal("ÇALIŞMA ALANI","Pro plan",'<p class="plan-modal-copy">Bu demo çalışma alanında kampanyalar, basın takibi ve ekip araçları örnek verilerle kullanılabilir.</p><div class="plan-modal-progress"><span>Kullanım</span><strong>%68</strong><i><b></b></i></div>',[{label:"Kapat",action:"close"}]);
});
document.querySelectorAll(".help-cards button").forEach((button,index) => button.addEventListener("click",() => {
  const target = ["campaigns","press","reports"][index];
  openView(target);
}));

document.querySelector(".utility-close").addEventListener("click",closeUtilityModal);
document.querySelector(".utility-backdrop").addEventListener("click",closeUtilityModal);
document.addEventListener("click",event => {
  const utilityAction = event.target.closest("[data-utility-action]");
  const campaignButton = event.target.closest("[data-campaign]");
  const contactButton = event.target.closest("[data-contact]");
  const moreButton = event.target.closest(".more-button");
  if (utilityAction) {
    const action = utilityAction.dataset.utilityAction;
    if (action === "close") closeUtilityModal();
    if (action === "duplicate-campaign" && selectedCampaign) {
      const duplicate = {...selectedCampaign,name:`${selectedCampaign.name} (Kopya)`,status:"Planlanıyor",progress:0};
      campaigns.unshift(duplicate);
      renderCampaigns();
      closeUtilityModal();
      showToast("Kampanya kopyası oluşturuldu.");
    }
    if (action === "archive-campaign" && selectedCampaign && window.confirm(`“${selectedCampaign.name}” kampanyasını arşivlemek istiyor musun?`)) {
      campaigns.splice(campaigns.indexOf(selectedCampaign),1);
      renderCampaigns();
      closeUtilityModal();
      showToast("Kampanya arşivlendi.");
    }
    if (action === "remove-contact" && selectedContact && window.confirm(`${selectedContact.name} kişisini rehberden kaldırmak istiyor musun?`)) {
      contacts.splice(contacts.indexOf(selectedContact),1);
      renderContacts();
      closeUtilityModal();
      showToast("Kişi medya rehberinden kaldırıldı.");
    }
    if (action === "email-contact" && selectedContact && selectedContact.email) window.location.href = `mailto:${selectedContact.email}`;
  }
  if (campaignButton) showCampaignDetails(campaignButton.dataset.campaign);
  if (contactButton) showContactDetails(contactButton.dataset.contact);
  if (moreButton) {
    const pressRow = moreButton.closest(".press-row");
    if (pressRow) {
      const headline = pressRow.querySelector(".press-headline strong").textContent;
      const source = pressRow.querySelector(".press-headline p").textContent;
      const reach = pressRow.querySelector(".reach-label strong").textContent;
      const sentiment = pressRow.querySelector(".sentiment-pill").textContent;
      openUtilityModal("BASIN YANSIMASI",source.split(" · ")[0],`<p class="press-detail-headline">${escapeHTML(headline)}</p><p class="press-detail-source">${escapeHTML(source)}</p><div class="press-detail-meta"><span>Erişim: ${escapeHTML(reach)}</span><span>${escapeHTML(sentiment)}</span></div>`,[{label:"Kapat",action:"close"}]);
    } else if (moreButton.closest(".activity-panel")) {
      openView("calendar");
    } else if (moreButton.closest(".channel-panel")) {
      openView("reports");
    } else {
      openUtilityModal("PRIVORA","Hızlı işlemler",'<p class="plan-modal-copy">İlgili çalışma alanına gitmek için aşağıdan seçim yap.</p>',[
        {label:"Kampanyalar",action:"go-campaigns"},
        {label:"Basın takibi",action:"go-press"},
        {label:"Raporlar",action:"go-reports"}
      ]);
    }
  }
});
document.querySelector("#utility-actions").addEventListener("click",event => {
  const action = event.target.closest("[data-utility-action]");
  if (!action) return;
  const destination = {"go-campaigns":"campaigns","go-press":"press","go-reports":"reports"}[action.dataset.utilityAction];
  if (destination) {
    closeUtilityModal();
    openView(destination);
  }
});
document.addEventListener("submit",event => {
  if (event.target.id === "contact-form") {
    event.preventDefault();
    const data = new FormData(event.target);
    const name = data.get("name").trim();
    contacts.unshift({
      name,publication:data.get("publication").trim(),
      initials:name.split(/\s+/).slice(0,2).map(part => part[0]).join("").toLocaleUpperCase("tr-TR"),
      category:data.get("category"),expertise:data.get("expertise").trim(),
      last:"Şimdi",relation:data.get("relation"),email:data.get("email").trim()
    });
    renderContacts();
    closeUtilityModal();
    showToast(`${name} medya rehberine eklendi.`);
  }
  if (event.target.id === "calendar-event-form") {
    event.preventDefault();
    const data = new FormData(event.target);
    calendarEvents.push({date:data.get("date"),time:data.get("time"),client:data.get("client").trim(),title:data.get("title").trim(),kind:data.get("kind")});
    const eventDate = new Date(`${data.get("date")}T12:00:00`);
    const weekday = (eventDate.getDay()+6)%7;
    calendarWeekStart = new Date(eventDate);
    calendarWeekStart.setDate(eventDate.getDate()-weekday);
    renderCalendar();
    closeUtilityModal();
    openView("calendar");
    showToast("Etkinlik takvime eklendi.");
  }
});
const demoUsersKey = "gelecek-demo-users";
const demoSessionKey = "gelecek-demo-session";
let demoSession = null;

function getDemoUsers() {
  const saved = localStorage.getItem(demoUsersKey);
  if (!saved) return [];
  let users;
  try {
    users = JSON.parse(saved);
  } catch {
    throw new Error("Kayıtlı demo hesap bilgileri okunamadı.");
  }
  if (!Array.isArray(users)) throw new Error("Kayıtlı demo hesap biçimi geçersiz.");
  return users;
}

function toBase64(bytes) {
  return btoa(String.fromCharCode(...bytes));
}

async function hashDemoPassword(password, salt) {
  if (!crypto.subtle) throw new Error("Tarayıcı güvenli şifreleme özelliğini desteklemiyor.");
  const saltBytes = salt ? Uint8Array.from(atob(salt), char => char.charCodeAt(0)) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const result = await crypto.subtle.deriveBits({name:"PBKDF2",salt:saltBytes,iterations:120000,hash:"SHA-256"},key,256);
  return {
    salt: salt || toBase64(saltBytes),
    hash: Array.from(new Uint8Array(result), byte => byte.toString(16).padStart(2,"0")).join("")
  };
}

function applyProfile(user) {
  const profile = user || {name:"Dila Torunoğlu",role:"İletişim Direktörü"};
  const initials = profile.name.trim().split(/\s+/).slice(0,2).map(part => part[0]).join("").toLocaleUpperCase("tr-TR");
  document.querySelector(".profile-button .profile-avatar").textContent = initials;
  document.querySelector(".profile-button strong").textContent = profile.name;
  document.querySelector(".profile-button small").textContent = profile.role;
  document.querySelector(".top-profile .profile-avatar").textContent = initials;
  document.querySelector(".top-profile span:nth-child(2)").textContent = profile.name;
}

function readDemoSession() {
  const saved = sessionStorage.getItem(demoSessionKey);
  if (!saved) return null;
  try {
    const user = JSON.parse(saved);
    if (!user || typeof user.name !== "string" || typeof user.email !== "string" || typeof user.role !== "string") {
      throw new Error("Geçersiz demo oturumu.");
    }
    return user;
  } catch (error) {
    sessionStorage.removeItem(demoSessionKey);
    showToast(error.message || "Demo oturumu okunamadı.");
    return null;
  }
}

function setAuthTab(tab) {
  document.querySelectorAll(".auth-tab").forEach(button => {
    const active = button.dataset.authTab === tab;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".auth-form").forEach(form => form.classList.toggle("active", form.id === `${tab}-form`));
}

function openAccountModal() {
  const modal = document.querySelector(".account-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.querySelector(".auth-backdrop").classList.add("open");
  document.body.style.overflow = "hidden";
  const sessionPanel = document.querySelector(".account-session");
  sessionPanel.hidden = !demoSession;
  document.querySelector(".auth-tabs").hidden = Boolean(demoSession);
  document.querySelectorAll(".auth-form").forEach(form => form.hidden = Boolean(demoSession));
  if (demoSession) {
    document.querySelector(".session-avatar").textContent = document.querySelector(".top-profile .profile-avatar").textContent;
    document.querySelector(".session-name").textContent = demoSession.name;
    document.querySelector(".session-email").textContent = demoSession.email;
    document.querySelector(".session-role").textContent = demoSession.role;
  } else {
    setAuthTab("login");
    document.querySelector("#login-form input[name=\"email\"]").focus();
  }
}

function closeAccountModal() {
  document.querySelector(".account-modal").classList.remove("open");
  document.querySelector(".account-modal").setAttribute("aria-hidden","true");
  document.querySelector(".auth-backdrop").classList.remove("open");
  document.body.style.overflow = "";
}

document.querySelectorAll(".profile-button,.top-profile").forEach(button => button.addEventListener("click",openAccountModal));
document.querySelector(".auth-close").addEventListener("click",closeAccountModal);
document.querySelector(".auth-backdrop").addEventListener("click",closeAccountModal);
document.querySelectorAll(".auth-tab").forEach(button => button.addEventListener("click",() => setAuthTab(button.dataset.authTab)));

document.querySelector("#signup-form").addEventListener("submit",async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim().toLocaleLowerCase("tr-TR");
  const password = data.get("password");
  if (password !== data.get("confirmPassword")) {
    showToast("Şifreler birbiriyle eşleşmiyor.");
    return;
  }
  try {
    const users = getDemoUsers();
    if (users.some(user => user.email === email)) {
      showToast("Bu e-posta ile zaten bir demo hesabı var.");
      return;
    }
    const passwordData = await hashDemoPassword(password);
    const user = {name,email,role:data.get("role"),salt:passwordData.salt,passwordHash:passwordData.hash};
    users.push(user);
    localStorage.setItem(demoUsersKey,JSON.stringify(users));
    demoSession = {name:user.name,email:user.email,role:user.role};
    sessionStorage.setItem(demoSessionKey,JSON.stringify(demoSession));
    applyProfile(demoSession);
    closeAccountModal();
    form.reset();
    showToast(`Hoş geldin ${name}! Demo hesabın oluşturuldu.`);
  } catch (error) {
    showToast(`Hesap oluşturulamadı: ${error.message}`);
  }
});

document.querySelector("#login-form").addEventListener("submit",async event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const email = data.get("email").trim().toLocaleLowerCase("tr-TR");
  try {
    const user = getDemoUsers().find(account => account.email === email);
    if (!user) {
      showToast("E-posta veya şifre hatalı.");
      return;
    }
    const passwordData = await hashDemoPassword(data.get("password"),user.salt);
    if (passwordData.hash !== user.passwordHash) {
      showToast("E-posta veya şifre hatalı.");
      return;
    }
    demoSession = {name:user.name,email:user.email,role:user.role};
    sessionStorage.setItem(demoSessionKey,JSON.stringify(demoSession));
    applyProfile(demoSession);
    closeAccountModal();
    event.currentTarget.reset();
    showToast(`Tekrar hoş geldin ${user.name}!`);
  } catch (error) {
    showToast(`Giriş yapılamadı: ${error.message}`);
  }
});

document.querySelector(".sign-out-button").addEventListener("click",() => {
  sessionStorage.removeItem(demoSessionKey);
  demoSession = null;
  applyProfile(null);
  closeAccountModal();
  showToast("Demo oturumun kapatıldı.");
});
demoSession = readDemoSession();
if (demoSession) applyProfile(demoSession);

document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#global-search").focus();
  }
  if (event.key === "Escape") {
    closeModal();
    closeAccountModal();
    closeUtilityModal();
  }
});

try {
  const savedWorkspaceName = localStorage.getItem("gelecek-workspace-name");
  if (savedWorkspaceName) {
    const workspaceName = savedWorkspaceName === "Gelecek İletişim" ? "Privora İletişim" : savedWorkspaceName;
    document.querySelector("#workspace-name").value = workspaceName;
    document.querySelector(".workspace-switch strong").textContent = workspaceName;
    if (workspaceName !== savedWorkspaceName) localStorage.setItem("gelecek-workspace-name",workspaceName);
  }
} catch (error) {
  showToast(`Çalışma alanı ayarları okunamadı: ${error.message}`);
}
renderCalendar();
renderCampaigns();
renderContacts();
