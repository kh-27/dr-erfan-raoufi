const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const services = [
  [
    ['بیماری‌های حاد عفونی','بررسی علائمی مانند تب، گلودرد، سرفه و سوزش ادرار، معاینه و تصمیم‌گیری درباره آزمایش یا درمان.'],
    ['مشکلات حاد غیرعفونی','ارزیابی سردرد، حساسیت، دردهای عضلانی و مشکلات گوارشی و ارجاع به متخصص در صورت نیاز.'],
    ['فشار خون، دیابت و چربی خون','بررسی اندازه‌گیری‌های خانگی و نتایج آزمایش، مرور داروها و تنظیم برنامه پیگیری.'],
    ['کبد چرب','بررسی آزمایش‌های کبدی، گزارش سونوگرافی و عوامل مرتبط با وزن و قند خون برای برنامه‌ریزی مراقبت‌های بعدی.'],
    ['چکاپ و پیشگیری','انتخاب بررسی‌های دوره‌ای با توجه به سن، سابقه خانوادگی و وضعیت سلامت شما.']
  ],
  [
    ['بوتاکس','بررسی خطوط حرکتی صورت مانند خطوط اخم و پیشانی و گفت‌وگو درباره هدف تزریق، محدودیت‌ها و عوارض احتمالی.'],
    ['فیلر صورت','ارزیابی فرم صورت و حجم لب یا گونه و بررسی نوع فیلر، ماندگاری احتمالی و خطرات تزریق.'],
    ['مزوتراپی','مشاوره درباره تزریق‌های سطحی پوست، ترکیبات مورد استفاده و میزان شواهد موجود برای هدف شما.'],
    ['فیبرین غنی از پلاکت (PRF)','PRF فرآورده‌ای است که از خون خود فرد تهیه می‌شود. در جلسه مشاوره، کاربرد احتمالی آن برای پوست و محدودیت شواهد بررسی می‌شود.']
  ],
  [
    ['رژیم‌درمانی و مدیریت وزن','بررسی عادت‌های غذایی، سطح فعالیت، سابقه بیماری و هدف شما برای تنظیم برنامه غذایی قابل اجرا.'],
    ['داروهای تزریقی کاهش وزن','بررسی شرایط تجویز آمپول‌های کاهش وزن، تداخل‌ها و عوارض احتمالی. مصرف این داروها به ارزیابی و پیگیری پزشک در کنار برنامه غذایی و فعالیت بدنی نیاز دارد.'],
    ['مشاوره درباره فیلر بدن','فیلر بدن روشی برای کاهش وزن نیست. تزریق حجیم برای فرم‌دهی بدن می‌تواند باعث عفونت و آسیب جدی بافتی شود. در مشاوره، خطرات و گزینه‌های جایگزین را بررسی کنید.'],
    ['محاسبه شاخص توده بدنی','برای محاسبه شاخص توده بدنی، قد و وزن خود را در ابزار همین صفحه وارد کنید.']
  ]
]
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
$('.profile').replaceWith($('.verify').cloneNode(true))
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
const cards=all('[data-service]'), panel=$('#detail')
cards.forEach((card,i)=>{
  card.setAttribute('aria-expanded',false)
  card.setAttribute('aria-controls','detail')
  card.onclick=()=>{
    const close=card.getAttribute('aria-expanded')==='true'
    cards.forEach(c=>c.setAttribute('aria-expanded',false))
    panel.hidden=close
    if(close)return
    card.setAttribute('aria-expanded',true)
    panel.innerHTML='<h2>'+card.querySelector('span').firstChild.textContent+'</h2>'+
      services[i].map(([title,desc],n)=>'<details '+(!n?'open':'')+'><summary>'+title+'</summary><p>'+desc+'</p></details>').join('')+
      (i===2?'<a class="gold" href="#bmi">محاسبه BMI</a>':'<button class="gold">درخواست نوبت</button>')
    if(i!==2)panel.querySelector('button').onclick=()=>dialog.showModal()
    panel.focus({preventScroll:true})
    $(innerWidth<=740?'#detail':'#services').scrollIntoView()
  }
})
function numeric(value){
  const n=value.trim().replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)%16).replace(/[٫,]/,'.')
  return /^\d+(\.\d+)?$/.test(n)?Number(n):NaN
}
const form=$('form'), output=$('output')
form.oninput=()=>output.value=''
form.onsubmit=e=>{
  e.preventDefault()
  const h=numeric(form.elements.height.value),w=numeric(form.elements.weight.value)
  if(!(h>=50&&h<=280&&w>=10&&w<=650)){
    output.value='قد را به سانتی‌متر و وزن را به کیلوگرم بررسی کنید.'
    return
  }
  const bmi=w/(h/100)**2
  output.value='شاخص شما '+bmi.toLocaleString('fa-IR',{maximumFractionDigits:2})+' · '+(bmi<18.5?'کمبود وزن':bmi<25?'محدوده وزن سالم':bmi<30?'اضافه وزن':'چاقی')
}
function highlight(){
  let current=all('nav a').filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.38).pop()
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)current=$('nav a:last-child')
  all('nav a').forEach(a=>a.classList.toggle('active',a===current))
}
addEventListener('scroll',highlight,{passive:true})
highlight()
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    if(!motion.matches)entry.target.animate([{transform:'translateY(45px)',opacity:0},{transform:'none',opacity:1}],{duration:800,easing:'ease-out'})
    observer.unobserve(entry.target)
  }
})
all('.reveal').forEach(el=>observer.observe(el))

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
