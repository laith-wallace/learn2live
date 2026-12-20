export default function manifest() {
  return {
    name: 'Learn 2 Live Legacy',
    short_name: 'Learn 2 Live',
    description:
      'Theatre, film and spoken word programmes that help young people respond to harm with forgiveness instead of retaliation.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0A',
    theme_color: '#0A0A0A',
    lang: 'en-GB',
    dir: 'ltr',
    orientation: 'portrait',
    categories: ['education', 'non-profit', 'arts'],
    icons: [
      { src: '/icon.png',       sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
