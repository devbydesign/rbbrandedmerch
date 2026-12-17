const byId=id=>document.getElementById(id)
const menu=byId('menu'), nav=byId('nav')
function toggle(open){
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open?'Close menu':'Menu')
  if(open)nav.querySelector('a').focus({preventScroll:true})
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
})
function openGoal(){
  const goal=byId(location.hash.slice(1))
  if(goal?.matches('details')){goal.open=true;goal.scrollIntoView()}
}
window.addEventListener('hashchange',openGoal)
openGoal()
const filters=document.querySelectorAll('[data-filter]')
function filterIdeas(group){
  document.querySelector('.invitation').hidden=group!=='-1'
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===group)))
  document.querySelectorAll('[data-group]').forEach(card=>{
    card.hidden=group!=='-1' && card.dataset.group!==group
  })
}
filters.forEach(b=>b.onclick=()=>filterIdeas(b.dataset.filter))
window.addEventListener('hashchange',()=>{
  const target=byId(location.hash.slice(1))
  if(target?.matches('article[hidden]')){
    filterIdeas('-1')
    target.scrollIntoView()
  }
})
const shortcuts=document.querySelectorAll('.highlights button')
shortcuts.forEach(button=>{
  const panel=byId(button.getAttribute('aria-controls'))
  button.setAttribute('aria-expanded',String(panel.open))
  panel.addEventListener('toggle',()=>button.setAttribute('aria-expanded',String(panel.open)))
  button.onclick=()=>{
    if(panel.open){panel.open=false;return}
    panel.open=true
    panel.querySelector('summary').focus({preventScroll:true})
    const rect=panel.getBoundingClientRect()
    if(rect.top<95||rect.bottom>innerHeight)panel.scrollIntoView({block:'center'})
  }
})
nav.addEventListener('click',()=>toggle(false))
const header=document.querySelector('header')
document.addEventListener('click',event=>{
  if(!nav.contains(event.target)&&!menu.contains(event.target))toggle(false)
})
header.addEventListener('focusout',e=>{
  if(e.relatedTarget&&!header.contains(e.relatedTarget))toggle(false)
})
const goals=byId('goals')
function updateHeader(){
  header.classList.toggle('raised',scrollY>5)
  if(!goals)return
  const y=header.offsetHeight+innerHeight*.25
  const section=['ideas','goals','rick','connect'].find(id=>{
    const r=byId(id).getBoundingClientRect()
    return r.top<=y&&r.bottom>y
  })||'home'
  if(header.dataset.active===section)return
  header.dataset.active=section
  nav.querySelector('[aria-current]')?.removeAttribute('aria-current')
  const links={home:'index.html',ideas:'ideas.html',rick:'about.html',goals:'index.html#goals'}
  nav.querySelector('a[href="'+links[section]+'"]')?.setAttribute('aria-current',section==='home'?'page':'location')
}
updateHeader()
window.addEventListener('scroll',updateHeader,{passive:true})
window.addEventListener('resize',updateHeader)
const featured=byId('featured')
if(featured){
  const [prev,next]=document.querySelectorAll('.controls button')
  const slides=Array.from(featured.children)
  let current=0
  function syncSlides(){
    const left=featured.getBoundingClientRect().left
    current=slides.reduce((a,el,i)=>Math.abs(el.getBoundingClientRect().left-left)<Math.abs(slides[a].getBoundingClientRect().left-left)?i:a,0)
    document.querySelector('.controls span').textContent=(current+1)+' of '+slides.length
    prev.disabled=current===0
    next.disabled=current===slides.length-1
    featured.tabIndex=featured.scrollWidth>featured.clientWidth?0:-1
  }
  function move(delta){
    const target=slides[current+delta]
    if(target)featured.scrollTo({left:target.offsetLeft-slides[0].offsetLeft})
  }
  prev.onclick=()=>move(-1)
  next.onclick=()=>move(1)
  featured.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      move(e.key==='ArrowRight'?1:-1)
    }
  }
  featured.addEventListener('scroll',syncSlides,{passive:true})
  window.addEventListener('resize',syncSlides)
  syncSlides()
}
function expandLinkedIdea(){
  const idea=byId(location.hash.slice(1))
  const detail=idea?.querySelector('.idea-detail')
  if(detail)detail.open=true
}
window.addEventListener('hashchange',expandLinkedIdea)
expandLinkedIdea()
