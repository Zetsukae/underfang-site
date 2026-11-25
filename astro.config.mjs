import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeVintage from 'starlight-theme-vintage';

export default defineConfig({
  site: 'https://underfang.com',
  integrations: [
    starlight({
      title: 'Underfang',
      logo: {
        dark: './public/logo.png',
        light: './public/logo-light.png',
        alt: 'Underfang',
        replacesTitle: true,
      },
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        {
          label: 'Underfang',
          collapsed: false,
          items: [{ label: 'Overview', link: '/underfang/' }],
        },
        {
          label: 'Underfang: Prologue',
          collapsed: true,
          items: [{ label: 'Overview', link: '/underfang-prologue/' }],
        },
        {
          label: 'Zetsukae',
          collapsed: true,
          items: [{ label: 'Overview', link: '/zetsukae/' }],
        },
        {
          label: 'Community chat',
          link: '/community-chat/',
          attrs: { class: 'community-chat-nav-item' },
        },
      ],
      plugins: [starlightThemeVintage()],
    }),
  ],
});
