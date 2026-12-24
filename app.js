const pageNames={
 dashboard:["Dashboard","Ringkasan pengurusan kokurikulum sekolah."],
 organisasi:["Jawatankuasa Unit Kokurikulum","Carta organisasi dan senarai jawatankuasa pengurusan kokurikulum."],
 takwim:["Takwim Kokurikulum","Jadual aktiviti dan perancangan tahunan kokurikulum."],
 kelab:["Kelab & Persatuan","Pengurusan keahlian, organisasi, penyertaan dan pencapaian kelab."],
 sukan:["Sukan & Permainan","Pengurusan unit sukan, pasukan, penyertaan dan pencapaian."],
 uniform:["Unit Beruniform","Pengurusan keahlian, organisasi, aktiviti dan pencapaian unit beruniform."],
 rumah:["Rumah Sukan","Maklumat rumah sukan dan pengurusan ahli."],
 pajsk:["PAJSK","Panduan pengisian, semakan dan pemantauan PAJSK."],
 opr:["OPR","Dokumentasi dan laporan satu halaman aktiviti kokurikulum."],
 galeri:["Galeri","Koleksi gambar aktiviti kokurikulum mengikut tahun dan kategori."],
 dokumen:["Dokumen","Pusat rujukan borang, panduan dan dokumen kokurikulum."],
 pengumuman:["Pengumuman","Hebahan rasmi dan makluman terkini sekolah."],
 direktori:["Direktori Guru","Senarai guru dan maklumat penugasan kokurikulum."],
 admin:["Pengurusan Sistem","Ruang pengurusan pengguna, akses, data dan pengesahan."]
};
const modules={
 organisasi:["Carta Organisasi","Senarai Jawatankuasa","Direktori Guru"],
 takwim:["Takwim Tahunan","Jadual Aktiviti","Muat Turun Takwim"],
 kelab:["Persatuan Bahasa Melayu","Persatuan Bahasa Inggeris","Persatuan Pendidikan Islam","Persatuan Sejarah dan Geografi","Persatuan Sains dan Matematik","Persatuan Pertanian","Persatuan Teknologi Digital dan Reka Cipta","Persatuan RBT dan SRT","Kelab Pelaburan PNB","Kelab Seni Muzik","Kelab Kerjaya","Kelab Komputer","Kelab Pencegahan Jenayah dan Keselamatan Jalan Raya","Kelab Rukun Negara dan Kenegaraan","Kelab SPBT"],
 sukan:["Bola Sepak","Bola Jaring","Bola Baling","Boling","Sofbol","Petanque","Sepak Takraw","Bola Tampar","Catur","Olahraga"],
 uniform:["Pengakap Udara","Kadet Bomba dan Penyelamat","Pandu Puteri","Pergerakan Puteri Islam","Kadet Remaja Sekolah","Bulan Sabit Merah Malaysia","Kadet Polis"],
 rumah:["TUAH — Merah","JEBAT — Biru","LEKIR — Kuning","KASTURI — Hijau"],
 pajsk:["Pengenalan","Panduan Pengisian","Jadual & Garis Masa","Semakan & Pengesahan","Status Pengisian","Analisis & Statistik"],
 opr:["Lihat Senarai OPR","Hantar OPR Baharu","Semak Status Laporan"],
 galeri:["Semua Galeri","Kelab & Persatuan","Sukan & Permainan","Unit Beruniform","Rumah Sukan"],
 dokumen:["Borang Kokurikulum","Surat dan Pekeliling","Panduan Pengurusan","Templat dan Bahan"],
 pengumuman:["Pengumuman Aktif","Arkib Pengumuman","Tambah Pengumuman"],
 direktori:["Senarai Guru","Penugasan Kokurikulum"],
 admin:["Pengurusan Pengguna","Permohonan Akses","Akses Unit","Pengesahan dan Pemantauan","Log Aktiviti Sistem"]
};
let currentPage="dashboard";
const $=s=>document.querySelector(s);
function showPage(key){
 if(!pageNames[key]) return;
 currentPage=key;
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 if(key==="dashboard") $("#page-dashboard").classList.add("active");
 else{
  $("#page-generic").classList.add("active");
  $("#pageTitle").textContent=pageNames[key][0];
  $("#pageDesc").textContent=pageNames[key][1];
  $("#moduleHeading").textContent=pageNames[key][0];
  $("#moduleYear").textContent=$("#yearSelect").value;
  renderModule(key);
 }
 $("#crumb").textContent=pageNames[key][0];
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===key));
 $("#sidebar").classList.remove("open");
 window.scrollTo({top:0,behavior:"smooth"});
}
function renderModule(key){
 const items=modules[key]||[];
 const host=$("#moduleBody");
 host.innerHTML="";
 if(!items.length){host.innerHTML='<div class="empty-state"><b>Tiada rekod untuk dipaparkan</b><p>Maklumat akan dipaparkan selepas pangkalan data disambungkan.</p></div>';return;}
 const grid=document.createElement("div");grid.className="module-list";
 items.forEach((name,i)=>{
  const btn=document.createElement("button");btn.className="module-item";
  const label=document.createElement("b");label.textContent=name;
  const arrow=document.createElement("span");arrow.textContent="↗";
  btn.append(label,arrow);
  btn.addEventListener("click",()=>showModuleNotice(name));
  grid.appendChild(btn);
 });
 host.appendChild(grid);
 const note=document.createElement("div");note.className="module-note";
 note.textContent="Paparan ini ialah rangka UI. Rekod sebenar, borang kemas kini dan kawalan akses akan diaktifkan selepas sambungan Google Sheets dan Google Apps Script.";
 host.appendChild(note);
}
function showModuleNotice(name){
 const host=$("#moduleBody");
 let old=host.querySelector(".selection-notice");if(old)old.remove();
 const box=document.createElement("div");box.className="module-note selection-notice";
 box.innerHTML="";
 const strong=document.createElement("strong");strong.textContent=name+" — ";
 const span=document.createElement("span");span.textContent="Ruang modul dipilih. Kandungan akan disambungkan kepada pangkalan data.";
 box.append(strong,span);host.appendChild(box);
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.goto)));
$("#yearSelect").addEventListener("change",e=>{
 const y=e.target.value;$("#topYear").textContent="SESI "+y;$("#dashboardYear").textContent="Tahun "+y;
 if(currentPage!=="dashboard")$("#moduleYear").textContent=y;
});
$("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#loginInfo").addEventListener("click",()=>alert("Log masuk Google dan pengesahan peranan akan diaktifkan selepas backend disambungkan."));
