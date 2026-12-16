// Menu mobile
document.querySelector('.burger')?.addEventListener('click',()=>document.querySelector('.menu').classList.toggle('open'));
// Lien actif
const page=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.menu a').forEach(a=>{if(a.getAttribute('href')===page)a.classList.add('active')});
// Onglets prestations
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===t));
  document.querySelectorAll('.cat').forEach(c=>c.classList.toggle('on',c.dataset.cat===t.dataset.cat));
}));
// Ouvrir l'onglet demandé par l'adresse (#couleur, #soins...)
const h=location.hash.slice(1); const tab=document.querySelector('.tab[data-cat="'+h+'"]'); if(tab) tab.click();
// Jour courant dans les horaires
const row=document.querySelector('#hours tr[data-d="'+new Date().getDay()+'"]'); if(row) row.classList.add('today');
// Année du pied de page
document.querySelectorAll('.year').forEach(e=>e.textContent=new Date().getFullYear());
