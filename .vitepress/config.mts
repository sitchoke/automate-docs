import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: '/automate-docs/',
  title: "Automate Document (PEAK)",
  description: "This document provides guidelines, examples, and best practices for automating tests and workflows in the PEAK system. It is designed to help developers and QA engineers create reliable, maintainable, and efficient automation scripts.",
  head: [['link', { rel: 'icon', href: '/automate-docs/image/cypress_dark.png' }]],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Selection', link: '/pages/basic_cypress_methods' }
    ],

    sidebar: [
      {
        text: 'Selection',
        items: [
          { text: 'Basic Cypress Methods', link: '/pages/basic_cypress_methods' },
          { text: 'JavaScript in Cypress', link: '/pages/javascript_in_cypress' },
          { text: 'Page Object Model', link: '/pages/page_object_model' },
          { text: 'Locators', link: '/pages/locators' },
          { text: 'Custom Commands', link: '/pages/custom_commands' },
          { text: 'Helper Functions', link: '/pages/helper_functions' },
          { text: 'Async UI Problems', link: '/pages/async_ui_problems' },
          { text: 'Cypress API', link: '/pages/cypress_api_101' },
          { text: 'PEAK Custom Commands', link: '/pages/peak_custom_commands' },
          { text: 'Start Craete Test suits', link: '/pages/at_flow_creation' },
          { text: 'Debugging & Troubleshooting', link: '/pages/debugging_troubleshooting' },
        ]
      }
    ],

    // socialLinks: [
    //   { icon: 'google', link: 'https://github.com/vuejs/vitepress' }
    // ]

  }
})
