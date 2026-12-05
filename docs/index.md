---
layout: home

hero:
  name: "مبانی کامپیوتر و برنامه‌سازی"
  text: "آرشیو تمرین‌ها و پروژه پایانی"
  tagline: "دانشگاه هرمزگان · نیم‌سال اول ۱۴۰۴–۱۴۰۵ · زبان برنامه‌نویسی C"
  actions:
    - theme: brand
      text: "مشاهده تمرین‌ها"
      link: /assignments/hw01
    - theme: alt
      text: "پروژه پایانی"
      link: /projects/final-project
    - theme: alt
      text: "مخزن گیت‌هاب"
      link: https://github.com/MohammadMahdiSalimi/FOCP-TA-Fall2025
---

<div class="reader" dir="rtl">
<section class="sheet" aria-labelledby="staff-title">
<header class="sheet-head">
<h2 id="staff-title">کادر آموزشی</h2>
</header>
<dl class="staff">
<div>
<dt>استاد درس</dt>
<dd>دکتر عبدالله خلیلی</dd>
</div>
<div>
<dt>حل تمرین</dt>
<dd><a href="https://github.com/MohammadMahdiSalimi" target="_blank" rel="noreferrer">محمدمهدی سلیمی</a></dd>
</div>
<div>
<dt>حل تمرین</dt>
<dd>امیررضا خان‌محمدی</dd>
</div>
</dl>
</section>
<section class="sheet" aria-labelledby="assignments-title">
<header class="sheet-head">
<h2 id="assignments-title">تمرین‌ها</h2>
<p class="sheet-lead">سه سری نخست دارای فایل PDF هستند و سری چهارم فایل‌های PDF و ZIP را شامل می‌شود.</p>
</header>
<ol class="toc">
<li>
<a class="toc-row" href="/assignments/hw01">
<span class="toc-line"><span class="toc-num">سری اول</span><span class="toc-leader" aria-hidden="true"></span><span class="toc-kind">PDF</span></span>
<span class="toc-topics">الگوریتم‌نویسی، رسم فلوچارت، تشخیص اعداد متقارن، استاندارد IEEE 754، جدول ردیابی (Trace Table)</span>
</a>
</li>
<li>
<a class="toc-row" href="/assignments/hw02">
<span class="toc-line"><span class="toc-num">سری دوم</span><span class="toc-leader" aria-hidden="true"></span><span class="toc-kind">PDF</span></span>
<span class="toc-topics">پیاده‌سازی در زبان C، دستورات شرطی و حلقه‌ها، شمارش آرا، جابه‌جایی بدون متغیر کمکی (Swap)، FizzBuzz، پنل فیبوناچی</span>
</a>
</li>
<li>
<a class="toc-row" href="/assignments/hw03">
<span class="toc-line"><span class="toc-num">سری سوم</span><span class="toc-leader" aria-hidden="true"></span><span class="toc-kind">PDF</span></span>
<span class="toc-topics">آرایه‌ها، ماتریس‌ها، رشته‌ها و توابع، تبدیل مبنا، ماتریس سحرآمیز و مارپیچی، اعتبارسنجی نام کاربری، سودوکو</span>
</a>
</li>
<li>
<a class="toc-row" href="/assignments/hw04">
<span class="toc-line"><span class="toc-num">سری چهارم</span><span class="toc-leader" aria-hidden="true"></span><span class="toc-kind">PDF و ZIP</span></span>
<span class="toc-topics">کار با فایل‌ها، اشاره‌گرها بدون اندیس، ساختارها (Struct)، فایل‌های پیوست</span>
</a>
</li>
</ol>
</section>
<section class="sheet" aria-labelledby="project-title">
<header class="sheet-head">
<h2 id="project-title">پروژه پایانی</h2>
</header>
<a class="proj" href="/projects/final-project">
<span class="proj-name">سامانه رزرواسیون هواپیمایی</span>
<span class="proj-desc">پیاده‌سازی سامانه‌ی کامل ثبت‌نام، ورود، رزرو و لغو بلیت هواپیما با ذخیره‌سازی دائمی در فایل‌های متنی.</span>
</a>
</section>
</div>

<style>
.VPHome{direction:rtl;}
.VPHome .VPHero .container{max-width:820px;border-bottom:1px solid var(--vp-c-divider);padding-bottom:1.85rem;}
.VPHome .VPHero .main{width:100%;max-width:none;margin:0;text-align:right;}
.VPHome .VPHero .heading{display:flex;flex-direction:column;align-items:flex-start;margin:0;}
.VPHome .VPHero .heading::before{content:"";display:block;width:3rem;height:2px;margin:0 0 1.05rem;background:var(--vp-c-brand-1);}
.VPHome .VPHero .name,
.VPHome .VPHero .name.clip{background:none;-webkit-background-clip:border-box;background-clip:border-box;-webkit-text-fill-color:var(--vp-c-text-1);color:var(--vp-c-text-1);letter-spacing:0;white-space:normal;font-weight:700;line-height:1.4;font-size:clamp(1.75rem,4.2vw,2.55rem);max-width:16em;}
.VPHome .VPHero .text{margin:0.6rem 0 0;max-width:36rem;background:none;-webkit-text-fill-color:var(--vp-c-text-2);color:var(--vp-c-text-2);font-size:clamp(1.02rem,2vw,1.22rem);font-weight:500;line-height:1.75;letter-spacing:0;white-space:normal;}
.VPHome .VPHero .tagline{margin:0.7rem 0 0;max-width:40rem;color:var(--vp-c-text-2);font-size:0.98rem;line-height:1.85;}
.VPHome .VPHero .actions{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:0.65rem;margin:1.35rem 0 0;}
.VPHome .VPHero .action{margin:0;}
.VPHome .VPButton{border-radius:2px;transition:background-color .18s ease,border-color .18s ease,color .18s ease;}
.VPHome .vp-doc.container{max-width:820px;padding-bottom:4.5rem;}
.vp-doc .reader{margin:0.35rem 0 0;padding-top:0.35rem;overflow-wrap:break-word;}
.vp-doc .reader h2{margin:0;padding:0;border:0;font-size:1.28rem;font-weight:700;line-height:1.55;color:var(--vp-c-text-1);}
.vp-doc .reader p{margin:0;line-height:1.9;}
.vp-doc .reader ol,
.vp-doc .reader ul,
.vp-doc .reader dl{margin:0;padding:0;list-style:none;}
.vp-doc .reader li+li{margin-top:0;}
.sheet+.sheet{margin-top:3.35rem;}
.sheet-lead{margin-top:0.35rem;max-width:40rem;color:var(--vp-c-text-2);font-size:0.96rem;text-align:justify;}
.toc{margin-top:0.85rem;}
.toc-row{display:block;margin:0 -0.7rem;padding:0.95rem 0.7rem;color:var(--vp-c-text-1);text-decoration:none;border-inline-start:2px solid transparent;transition:background-color .18s ease,border-color .18s ease,color .18s ease;}
.toc li+li .toc-row{box-shadow:inset 0 1px 0 var(--vp-c-divider);}
.toc-row:hover{background:var(--vp-c-bg-soft);}
.toc-line{display:flex;align-items:baseline;gap:0.75rem;}
.toc-num{font-weight:700;font-size:1.02rem;line-height:1.6;}
.toc-leader{flex:1 1 auto;min-width:1.25rem;border-bottom:1px dotted var(--vp-c-divider);}
.toc-kind{color:var(--vp-c-text-2);font-size:0.78rem;font-weight:600;line-height:1.4;}
.toc-topics{display:block;margin-top:0.35rem;color:var(--vp-c-text-2);font-size:0.92rem;line-height:1.9;}
.proj{display:block;margin-top:1rem;padding:1.05rem 1.15rem 1.15rem;background:var(--vp-c-bg-soft);border-inline-start:2px solid var(--vp-c-brand-1);color:inherit;text-decoration:none;transition:background-color .18s ease;}
.proj-name{display:block;color:var(--vp-c-text-1);font-size:1.12rem;font-weight:700;line-height:1.65;}
.proj-desc{display:block;margin-top:0.4rem;color:var(--vp-c-text-2);font-size:0.96rem;line-height:1.9;text-align:justify;}
.staff{margin-top:0.85rem;}
.staff div{display:grid;grid-template-columns:minmax(12.5rem,46%) minmax(0,1fr);gap:0.35rem 1.5rem;align-items:baseline;padding:0.92rem 0;border-top:1px solid var(--vp-c-divider);}
.staff div:last-child{border-bottom:1px solid var(--vp-c-divider);}
.staff dt{margin:0;color:var(--vp-c-text-2);font-size:0.9rem;font-weight:500;line-height:1.7;}
.staff dd{margin:0;color:var(--vp-c-text-1);font-size:1.02rem;font-weight:650;line-height:1.7;}
.reader a:focus-visible,
.VPHome .VPButton:focus-visible{outline:2px solid var(--ta-accent);outline-offset:3px;}
@media (max-width:640px){
.VPHome .VPHero .actions{flex-direction:column;align-items:stretch;}
.VPHome .VPHero .action,
.VPHome .VPButton{width:100%;}
.VPHome .VPButton{display:flex;justify-content:center;}
.staff div{grid-template-columns:1fr;gap:0.15rem;}
.toc-row{margin-inline:0;padding-inline:0.7rem;}
}
@media (prefers-reduced-motion:reduce){
.VPHome .toc-row,
.VPHome .proj,
.VPHome .VPButton,
.VPHome .staff a{transition:none;}
}

.VPHome{--ta-accent:#8a6d3b;}
.dark .VPHome{--ta-accent:#c9a86a;}

.vp-doc .reader a.toc-row,
.vp-doc .reader a.proj,
.vp-doc .reader a.toc-row:hover,
.vp-doc .reader a.proj:hover{color:var(--vp-c-text-1);text-decoration:none;font-weight:inherit;}

.VPHome .toc-row:hover{border-inline-start-color:var(--ta-accent);}
.VPHome .toc-row:hover .toc-num,
.VPHome .proj:hover .proj-name{color:var(--ta-accent);}
.VPHome .proj{border-inline-start-color:var(--ta-accent);}
.VPHome .VPHero .heading::before{background:var(--ta-accent);}

.vp-doc .reader .staff a{color:var(--vp-c-text-1);text-decoration:none;font-weight:inherit;}
.vp-doc .reader .staff a::after{content:"\2197";margin-inline-start:0.45rem;font-size:0.8em;color:var(--vp-c-text-3);transition:color .18s ease;}
.vp-doc .reader .staff a:hover,
.vp-doc .reader .staff a:hover::after{color:var(--ta-accent);}

.VPHome .VPButton.brand{background-color:var(--vp-c-text-1);border-color:var(--vp-c-text-1);color:var(--vp-c-bg);}
.VPHome .VPButton.brand:hover{background-color:var(--ta-accent);border-color:var(--ta-accent);color:var(--vp-c-bg);}
</style>