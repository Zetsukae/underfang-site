import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeVintage from 'starlight-theme-vintage';

export default defineConfig({
  site: 'https://underfang.com',
  integrations: [
    starlight({
      title: 'Underfang Wiki',
      logo: {
        dark: './public/logo.png',
        light: './public/logo-light.png',
        alt: 'Underfang',
        replacesTitle: true,
      },
      customCss: ['./src/styles/custom.css'],
      head: [
        {
          tag: 'script',
          attrs: { src: '/header-scroll.js', defer: true },
        },
      ],
      sidebar: [
        {
          label: 'Underfang',
          collapsed: false,
          items: [{ label: 'Overview', link: '/underfang/' }],
        },
        {
          label: 'Underfang: Prologue',
          collapsed: true,
          items: [
            { label: 'Overview', link: '/underfang-prologue/' },
            {
              label: 'Modding',
              items: [
                { label: 'Get started', link: '/underfang-prologue/modding/' },
                { label: 'mod.json', link: '/underfang-prologue/modding/mod-json/' },
                { label: 'Replace files', link: '/underfang-prologue/modding/replace-files/' },
                { label: 'Scripts', link: '/underfang-prologue/modding/scripts/' },
                { label: 'New places', link: '/underfang-prologue/modding/new-places/' },
                { label: 'Recipes', link: '/underfang-prologue/modding/recipes/' },
                { label: 'Test and share', link: '/underfang-prologue/modding/test-and-share/' },
                {
                  label: 'Reference',
                  collapsed: true,
                  items: [
                    { label: 'Names', link: '/underfang-prologue/modding/reference/names/' },
                    { label: 'Scripts', link: '/underfang-prologue/modding/reference/scripts/' },
                    { label: 'Files', link: '/underfang-prologue/modding/reference/files/' },
                  ],
                },
              ],
            },
          ],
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
