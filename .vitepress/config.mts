import { defineConfig } from 'vitepress'
import mathjax3 from 'markdown-it-mathjax3'

export default defineConfig({
  base: '/',

  markdown: {
    config: (md) => {
      md.use(mathjax3)
    }
  },

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }]
  ],

  title: "Duno's Blog",

  description: "Personal Learning Records and Sharing",

  lastUpdated: true,
  
  cleanUrls: true,

  themeConfig: {
    logo: '/favicon.ico',

    nav: [
      { text: 'Home', link: '/' },
      {
        text: '计算机基础',
        items: [
          { text: '数据结构与算法', link: '/docs/计算机基础/数据结构与算法/index.md' }
        ]
      },
      {
        text: '网络安全',
        items: [
          { text: 'CTF', link: '/docs/网络安全/CTF/index.md' }
        ]
      },
    ],

    sidebar: {
      '/docs/计算机基础/数据结构与算法/': [
        {
          text: '数据结构与算法',
          collapsed: false,
          items: [
            { text: '算法设计与分析·期末复习', link: '/docs/计算机基础/数据结构与算法/算法设计与分析-期末复习.md' },
          ]
        }
      ],
      '/docs/网络安全/CTF/': [
        {
          text: 'WriteUp',
          collapsed: false,
          items: [
            {
              text: "Bugku CTF",
              items: [
                { text: '[Misc]beautiful壁纸', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-misc-beautiful壁纸' },
                { text: '[Misc]Pokergame', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-misc-Pokergame' },
                { text: '[Misc]不可以破译的密码', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-misc-不可以破译的密码' },
                { text: '[Misc]成果狗成果狗', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-misc-成果狗成果狗' },
                { text: '[Misc]这是一张单纯的图片', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-misc-这是一张单纯的图片' },
                { text: '[Reverse]2048', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-reverse-2048' },
                { text: '[Reverse]Easy-100', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-reverse-easy-100' },
                { text: '[Reverse]Luck', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-reverse-Luck' },
                { text: '[Reverse]Marco', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-reverse-Marco' },
                { text: '[Reverse]Mountain climbing', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-reverse-Mountain climbing' },
                { text: '[Reverse]patch_call', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-reverse-patch_call' },
                { text: '[Reverse]SafeBox', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-reverse-SafeBox' },
                { text: '[Reverse]Timer', link: '/docs/网络安全/CTF/WriteUp/BugkuCTF/bugku-reverse-Timer' }
              ]
            },
            {
              text: "WHUCTF",
              items: [
                { text: '[Misc]MydataLeaks', link: '/docs/CTF/WriteUp/WHUCTF/whu-misc-MydataLeaks' },
                { text: '[Crypto]来签个到吧', link: '/docs/CTF/WriteUp/WHUCTF/whu-crypto-来签个到吧' },
                { text: '[Crypto]myHash', link: '/docs/CTF/WriteUp/WHUCTF/whu-crypto-myHash' },
                { text: '[Crypto]maybe_Wiener', link: '/docs/CTF/WriteUp/WHUCTF/whu-crypto-maybe_Wiener' }
              ]
            }
          ]
        },
        {
          text: 'CTF 指北',
          collapsed: false,
          items: [
          ]
        }
      ],
    },

    outline: {
      level: [2, 3],
      label: '目录'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/DunoDoge' }
    ],

    search: { provider: 'local' }
  },

})
