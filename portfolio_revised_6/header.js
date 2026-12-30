const load=()=>{let m='dark';try{m=localStorage.getItem('mode')||m}catch(e){}document.documentElement.dataset.mode=m};
load();
// 상단 nav 단일 컴포넌트: 수정은 여기서만
customElements.define('site-header',class extends HTMLElement{
  connectedCallback(){
    this.innerHTML='<header><div class="wrap"><a class="logo" href="./"><img src="assets/logo.svg" alt="Saeeun Yang" width="282" height="48"></a><nav><a href="./">Work</a><a href="about.html">About</a><button class="mode" type="button" role="switch" aria-label="다크 모드"><i></i></button></nav></div></header>';
    this.querySelector('.mode').addEventListener('click',()=>{
      const next=this.theme()==='dark'?'light':'dark';
      document.documentElement.dataset.mode=next;
      try{localStorage.setItem('mode',next)}catch(e){}
      this.sync();
    });
    this.setActive(this.getAttribute('page'));
    addEventListener('pageshow',()=>{load();this.sync()});
    requestAnimationFrame(()=>this.sync());
  }
  theme(){return document.documentElement.dataset.mode||(document.body.classList.contains('light')?'light':'dark')}
  sync(){this.querySelector('.mode').setAttribute('aria-checked',this.theme()==='dark')}
  setActive(p){this.sync();this.querySelectorAll('nav a').forEach(a=>a.textContent===p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
});
