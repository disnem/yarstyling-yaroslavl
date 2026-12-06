"use strict";
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Открыть меню');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';navigation.classList.toggle('is-open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
window.matchMedia('(min-width:961px)').addEventListener('change',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const dialog=document.querySelector('#photo-dialog');
const largeImage=document.querySelector('#large-photo');
const galleryButtons=[...document.querySelectorAll('[data-photo]')];
let currentPhoto=0;let opener=null;
function showPhoto(index){currentPhoto=(index+galleryButtons.length)%galleryButtons.length;const img=galleryButtons[currentPhoto].querySelector('img');largeImage.src=img.getAttribute('src');largeImage.alt=img.alt;document.querySelector('#photo-caption').textContent=img.alt;document.querySelector('#photo-counter').textContent=`${currentPhoto+1} / ${galleryButtons.length}`;}
galleryButtons.forEach((button,index)=>button.addEventListener('click',()=>{opener=button;showPhoto(index);dialog.showModal();document.body.classList.add('modal-open');}));
document.querySelector('#close-photo').addEventListener('click',()=>dialog.close());
document.querySelector('#previous-photo').addEventListener('click',()=>showPhoto(currentPhoto-1));
document.querySelector('#next-photo').addEventListener('click',()=>showPhoto(currentPhoto+1));
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')showPhoto(currentPhoto+1);if(e.key==='ArrowLeft')showPhoto(currentPhoto-1);});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(opener)opener.focus();});
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});


const BUSINESS_NAME="Ярстайлинг";
const WHATSAPP_URL="https://wa.me/79201255557";

const service=document.querySelector('#booking-service');
const vehicle=document.querySelector('#vehicle');
const issue=document.querySelector('#issue');
const bookingLink=document.querySelector('#booking-link');
function updateBooking(){let text='Здравствуйте! Хочу обратиться в '+BUSINESS_NAME+'.\nУслуга: '+service.value+'.';if(vehicle.value.trim())text+='\nАвтомобиль: '+vehicle.value.trim()+'.';if(issue.value.trim())text+='\nВопрос: '+issue.value.trim();bookingLink.href=WHATSAPP_URL+'?text='+encodeURIComponent(text);}
service.addEventListener('change',updateBooking);vehicle.addEventListener('input',updateBooking);issue.addEventListener('input',updateBooking);
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{service.value=link.dataset.service;updateBooking();}));updateBooking();
const search=document.querySelector('#price-search');
if(search){const category=document.querySelector('#price-category');const rows=[...document.querySelectorAll('.price-row')];const norm=value=>value.toLocaleLowerCase('ru').replace(/ё/g,'е');function filterPrices(){const q=norm(search.value.trim());let count=0;rows.forEach(row=>{const show=(!category.value||row.dataset.category===category.value)&&(!q||norm(row.textContent).includes(q));row.hidden=!show;if(show)count++;});document.querySelector('#price-count').textContent='Услуг: '+count;document.querySelector('#no-services').hidden=count>0;}search.addEventListener('input',filterPrices);category.addEventListener('change',filterPrices);}
