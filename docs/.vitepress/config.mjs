import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'fa-IR',
  dir: 'rtl',
  title: 'مبانی کامپیوتر و برنامه‌سازی',
  titleTemplate: ':title | مبانی کامپیوتر و برنامه‌سازی',
  description: 'آرشیو تمرین‌ها و پروژه پایانی درس مبانی کامپیوتر و برنامه‌سازی (زبان C)، دانشگاه هرمزگان',

  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        href: 'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;800&display=swap',
        rel: 'stylesheet'
      }
    ]
  ],

  markdown: {
    math: true,
    lineNumbers: true
  },

  themeConfig: {
    siteTitle: 'مبانی کامپیوتر و برنامه‌سازی',

    nav: [
      { text: 'خانه', link: '/' },
      { text: 'تمرین‌ها', link: '/assignments/hw01', activeMatch: '/assignments/' },
      { text: 'پروژه پایانی', link: '/projects/final-project', activeMatch: '/projects/' }
    ],

    sidebar: [
      {
        text: 'تمرین‌ها',
        items: [
          { text: 'سری اول: الگوریتم، فلوچارت و مبنای اعداد', link: '/assignments/hw01' },
          { text: 'سری دوم: دستورات شرطی و حلقه‌ها', link: '/assignments/hw02' },
          { text: 'سری سوم: آرایه‌ها، ماتریس‌ها و رشته‌ها', link: '/assignments/hw03' },
          { text: 'سری چهارم: فایل‌ها، اشاره‌گرها و ساختارها', link: '/assignments/hw04' }
        ]
      },
      {
        text: 'پروژه',
        items: [
          { text: 'پروژه پایانی: سامانه رزرواسیون هواپیمایی', link: '/projects/final-project' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/MohammadMahdiSalimi/FOCP-TA-Fall2025' }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'جستجو', buttonAriaLabel: 'جستجو' },
          modal: {
            displayDetails: 'نمایش جزئیات',
            resetButtonTitle: 'پاک‌کردن عبارت جستجو',
            backButtonTitle: 'بستن جستجو',
            noResultsText: 'نتیجه‌ای یافت نشد',
            footer: {
              selectText: 'انتخاب',
              selectKeyAriaLabel: 'Enter',
              navigateText: 'جابه‌جایی',
              navigateUpKeyAriaLabel: 'فلش بالا',
              navigateDownKeyAriaLabel: 'فلش پایین',
              closeText: 'بستن',
              closeKeyAriaLabel: 'Escape'
            }
          }
        }
      }
    },

    outline: { label: 'در این صفحه', level: [2, 3] },
    docFooter: { prev: 'صفحه قبل', next: 'صفحه بعد' },
    darkModeSwitchLabel: 'حالت نمایش',
    lightModeSwitchTitle: 'تغییر به حالت روشن',
    darkModeSwitchTitle: 'تغییر به حالت تیره',
    sidebarMenuLabel: 'فهرست',
    returnToTopLabel: 'بازگشت به بالا',
    langMenuLabel: 'تغییر زبان',
    skipToContentLabel: 'رفتن به محتوا'
  }
})