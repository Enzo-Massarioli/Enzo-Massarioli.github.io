'use strict';

const galleries = {
  academia: {title:'Elo Fit · Academia',images:[
    {src:'assets/elo-painel.webp',alt:'Painel do Elo Fit com perfil fictício Atleta Demo',caption:'Visão geral · Interface real executada com perfil e registros fictícios.'},
    {src:'assets/elo-treinos.webp',alt:'Planejamento de treino demonstrativo no Elo Fit',caption:'Treinos · Organização de exercícios e registro de séries. Conteúdo demonstrativo.'},
    {src:'assets/elo-dieta.webp',alt:'Área de alimentação do Elo Fit sem registros pessoais',caption:'Alimentação · Planejamento e diário por data, em ambiente isolado de demonstração.'},
  ]},
  casamento:{title:'Planejador de casamento',images:[
    {src:'assets/casamento-painel.webp',alt:'Visão geral genérica do planejador de casamento, sem nomes ou fotos',caption:'Visão geral · Interface anônima, sem nomes, fotos ou informações reais do evento.'},
    {src:'assets/casamento-enxoval.webp',alt:'Área de enxoval vazia, sem registros pessoais',caption:'Enxoval · Estrutura de organização apresentada sem compras, valores ou dados reais.'},
    {src:'assets/casamento-checklist.webp',alt:'Checklist vazio dos preparativos do casamento',caption:'Checklist · Interface de tarefas em ambiente de demonstração, sem dados pessoais.'},
  ]},
  livros:{title:'Casa Entrelinhas · Livros, HQs e mangás',images:[
    {src:'assets/livros.webp',alt:'Página inicial da plataforma Casa Entrelinhas',caption:'Página inicial · Identidade, navegação e apresentação da plataforma de leitura. Sem dados de usuários.'},
  ]},
  dls: { title: 'DLS Suite', images: [
    {src:'assets/dls-ponto.webp',alt:'Interface de leitura e revisão de cartões de ponto',caption:'DLS Ponto · Interface web para importação, ajuste e conferência de marcações.'},
    {src:'assets/dls-finance.webp',alt:'DLS Finance com ficha financeira fictícia e revisão de rubricas',caption:'DLS Finance · Extração e conferência demonstradas com documento fictício.'},
  ]},
  gestao: { title: 'SrRosa Gestão', images: [
    {src:'assets/srrosa-painel.webp',alt:'Painel do SrRosa Gestão em ambiente de demonstração',caption:'Visão do negócio · Interface real com dados fictícios e sem registros de clientes.'},
    {src:'assets/srrosa-precificacao.webp',alt:'Interface do módulo de precificação do SrRosa Gestão',caption:'Precificação · Custos, margem e preço sugerido organizados em um único fluxo.'},
  ]},
  marca: {title:'Identidade & catálogo · SrRosa Doces', images:[
    {src:'assets/srrosa-logo.webp',alt:'Logotipo horizontal da SrRosa Doces',caption:'Identidade visual · Logotipo e linguagem da marca.'},
    {src:'assets/srrosa-cardapio.webp',alt:'Cardápio digital da SrRosa Doces',caption:'Cardápio digital · Organização dos produtos em uma linguagem visual consistente. Fotografias ilustrativas.'},
    {src:'assets/srrosa-feed.webp',alt:'Conjunto de nove artes criadas para a SrRosa Doces',caption:'Aplicação da identidade nas peças de comunicação da marca.'},
  ]},
  social:{title:'Conteúdo para redes sociais',images:[
    {src:'assets/post-apresentacao.webp',alt:'Postagem de apresentação da SrRosa Doces',caption:'Apresentação da marca · Arte para feed. Fotografia ilustrativa.'},
    {src:'assets/post-essencia.webp',alt:'Postagem de posicionamento da SrRosa Doces',caption:'Essência da marca · Comunicação e identidade visual em conjunto.'},
    {src:'assets/post-brownies.webp',alt:'Arte para divulgação de brownies',caption:'Divulgação de produtos · Arte para feed com fotografia ilustrativa.'},
    {src:'assets/post-pedidos.webp',alt:'Postagem com etapas para encomendar',caption:'Conteúdo de orientação · Uma mensagem simples para facilitar o atendimento.'},
    {src:'assets/story-encomendas.webp',alt:'Story sobre encomendas',caption:'Story · A identidade da marca adaptada ao formato vertical. Fotografia ilustrativa.'},
    {src:'assets/srrosa-feed.webp',alt:'Prévia do feed com nove postagens',caption:'Conjunto do kit · 9 artes de feed, acompanhadas de stories, destaques, legendas e calendário editorial de 30 dias.'},
  ]},
};

const dialog=document.getElementById('gallery-dialog');
const title=document.getElementById('gallery-title');
const image=document.getElementById('gallery-image');
const caption=document.getElementById('gallery-caption');
const counter=document.getElementById('gallery-counter');
const previous=document.getElementById('gallery-prev');
const next=document.getElementById('gallery-next');
let activeGallery;
let activeIndex=0;
let trigger;

function renderImage(){
  const gallery=galleries[activeGallery];
  const item=gallery.images[activeIndex];
  title.textContent=gallery.title;
  image.src=item.src;
  image.alt=item.alt;
  caption.textContent=item.caption;
  counter.textContent=`DEMONSTRAÇÃO · ${activeIndex+1} DE ${gallery.images.length}`;
  previous.disabled=activeIndex===0;
  next.disabled=activeIndex===gallery.images.length-1;
}
document.querySelectorAll('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{
  trigger=button;
  activeGallery=button.dataset.gallery;
  activeIndex=Number(button.dataset.index)||0;
  renderImage();
  dialog.showModal();
  document.body.classList.add('modal-open');
  document.getElementById('gallery-close').focus();
}));
function closeGallery(){dialog.close();}
document.getElementById('gallery-close').addEventListener('click',closeGallery);
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');trigger?.focus();});
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeGallery();}});
previous.addEventListener('click',()=>{if(activeIndex>0){activeIndex--;renderImage();}});
next.addEventListener('click',()=>{if(activeIndex<galleries[activeGallery].images.length-1){activeIndex++;renderImage();}});
dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'&&!previous.disabled){activeIndex--;renderImage();}if(event.key==='ArrowRight'&&!next.disabled){activeIndex++;renderImage();}});
document.getElementById('year').textContent=String(new Date().getFullYear());

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const revealTargets=document.querySelectorAll('.section-heading,.service,.project,.brand-project,.social-piece,.social-bottom,.about-grid,.contact-inner');
if('IntersectionObserver' in window&&!reduceMotion.matches){
  document.documentElement.classList.add('motion-ready');
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}});
  },{threshold:0.08,rootMargin:'0px 0px -25px 0px'});
  revealTargets.forEach((element,index)=>{element.classList.add('reveal');if(element.matches('.service,.social-piece'))element.style.setProperty('--reveal-delay',`${index%3*70}ms`);revealObserver.observe(element);});
}

const headerLinks=[...document.querySelectorAll('.site-header nav a')];
if('IntersectionObserver' in window){
  const navigationObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){headerLinks.forEach(link=>{if(link.hash===`#${entry.target.id}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}});
  },{rootMargin:'-20% 0px -65% 0px',threshold:0});
  document.querySelectorAll('#servicos,#projetos,#sobre,#contato').forEach(section=>navigationObserver.observe(section));
}

let progressFrame;
function updateScrollProgress(){
  if(progressFrame)return;
  progressFrame=requestAnimationFrame(()=>{const distance=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--reading-progress',String(distance>0?Math.min(1,scrollY/distance):0));progressFrame=undefined;});
}
window.addEventListener('scroll',updateScrollProgress,{passive:true});
window.addEventListener('resize',updateScrollProgress);
updateScrollProgress();
