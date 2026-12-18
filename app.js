const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const menu=$('#menu'), nav=$('nav'), dialog=$('dialog')
function toggleMenu(open){
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',open)
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggleMenu(false)})
$('#book').onclick=()=>dialog.showModal()
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog && !dialog.matches(':hover')) dialog.close()}
$('.profile')?.replaceWith($('.verify').cloneNode(true))
for(const a of all('.social a')){
  const link=a.cloneNode(true)
  link.textContent=a.getAttribute('aria-label')||'نظام پزشکی'
  link.className=''
  link.prepend(a.firstElementChild.cloneNode(true))
  $('#links').append(link)
}
for(const a of all('a[href^="https"]')){
  a.target='_blank'
  a.rel='noopener noreferrer'
}
const sections=all('nav a[href^="#"], aside a').map(link=>[link,$(link.hash)])
function updateScroll(){
  const max=document.documentElement.scrollHeight-innerHeight
  document.documentElement.style.setProperty('--read',scrollY/Math.max(max,1))
  const active=sections.filter(([,section])=>section.getBoundingClientRect().top<=innerHeight*.42).sort((a,b)=>a[1].offsetTop-b[1].offsetTop).pop()
  for(const [link] of sections){
    link.classList.toggle('active',scrollY>=max-2?link.hash==='#contact':link===active?.[0])
  }
}
addEventListener('scroll',updateScroll,{passive:true})
addEventListener('resize',updateScroll)
updateScroll()

function reveal(el,start,delay=0,duration=900){
  el.animate([{opacity:0,...start},{opacity:1,transform:'none',clipPath:'inset(0)'}],{
    duration, delay, easing:'cubic-bezier(.18,.8,.25,1)',fill:'backwards'
  })
}
const entrances=new IntersectionObserver(entries=>{
  for(const {isIntersecting,target:el} of entries){
    if(!isIntersecting)continue
    entrances.unobserve(el)
    if(motion.matches)continue
    if(el.matches('.frame')){
      const start=el.classList.contains('medical')?{clipPath:'inset(48% 0)',transform:'scale(.93)'}:
        el.classList.contains('beauty')?{clipPath:'inset(100% 0 0)',transform:'translateY(45px)'}:
        {transform:'rotate(-24deg) scale(.6)'}
      reveal(el,start,0,1200)
      el.classList.add('lit')
    }else if(el.matches('.cards a')){
      reveal(el,{transform:'perspective(700px) rotateX(-40deg) translateY(60px)'},all('.cards a').indexOf(el)*95)
    }else if(el.matches('article')){
      reveal(el,{transform:'translateY(42px)'})
      reveal(el.firstElementChild,{transform:'scale(2.2) rotate(12deg)'},150)
    }else{
      Array.from(el.children).forEach((child,i)=>{
        const start=el.id==='links'?{transform:'scale(.78) translateY(24px)'}:
          el.id==='about'?{transform:'translateX('+(i?'-':'')+'48px)'}:
          {clipPath:'inset(0 0 100% 0)',transform:'translateY(28px)'}
        reveal(child,start,i*110)
      })
    }
  }
},{threshold:.06})
all('.cards a,.story .text,.frame,article,#about,#contact>div,aside').forEach(el=>entrances.observe(el))


if($('canvas')){
// A flowing bundle of gold strands follows the lower edge of the portrait.
const canvas=$('canvas'), ctx=canvas.getContext('2d')
let width,height,frame,last=0,visible=true
function size(){
  width=canvas.clientWidth
  height=canvas.clientHeight
  const ratio=Math.min(devicePixelRatio,2)
  canvas.width=width*ratio
  canvas.height=height*ratio
  ctx.setTransform(ratio,0,0,ratio,0,0)
  draw(0)
}
function draw(time){
  const t=time/2400
  ctx.clearRect(0,0,width,height)
  const base=height*.91, amp=Math.min(height*.18,width*.15)
  const g=ctx.createLinearGradient(0,0,width,0)
  ;['#e3ac59','#ffe1a0','#da963d','#b88845','#ffe4a0'].forEach((c,i)=>g.addColorStop(i/4,c))
  ctx.strokeStyle=g
  for(let i=0;i<34;i++){
    const f=i/33,s=Math.sin(t+f*2)
    ctx.globalAlpha=i===0?.85:.1+.21*(1-f)
    ctx.lineWidth=i===0?1.3:.65
    ctx.beginPath()
    ctx.moveTo(-2,base-amp*(1.55-f*.95+.16*s))
    ctx.bezierCurveTo(width*.16,base+amp*(1-f),width*.27,base-amp*(.92+.19*s-f*.96),width*.45,base-amp*(.05+f*.23))
    ctx.bezierCurveTo(width*.68,base+amp*(1.1-f*.6),width*.85,base-amp*(.46+.14*s-f*.7),width+2,base-amp*(.5+f*.63+.17*s))
    ctx.stroke()
  }
  ctx.fillStyle='#ffda91'
  for(let i=0;i<78;i++){
    const x=(i*.618%1)*width,y=height*(.13+.81*(i*.373%1)) + 9*Math.sin(t+i)
    if(x>width*.5 && y<base-amp*.4 || width<741 && y<height*.53)continue
    ctx.globalAlpha=.35+.33*Math.sin(t*2+i)
    ctx.beginPath();ctx.arc(x,y,.5+i%4*.34,0,2*Math.PI);ctx.fill()
  }
}
function tick(time){
  if(time-last>33){draw(time);last=time}
  frame=requestAnimationFrame(tick)
}
function refresh(){
  cancelAnimationFrame(frame)
  if(visible&&!motion.matches)frame=requestAnimationFrame(tick)
}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;refresh()}).observe(canvas)
motion.addEventListener('change',refresh)
new ResizeObserver(size).observe(canvas)
size()

}
