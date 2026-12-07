import logoRedley from '../assets/papori/logo-redley.webp';
import redley1 from '../assets/papori/redley-1.jpg';
import redley2 from '../assets/papori/redley-2.webp';
import redley3 from '../assets/papori/redley-3.webp';
import redley4 from '../assets/papori/redley-4.webp';
import logoHidrolact from '../assets/papori/logo-hidrolact.webp';
import hidrolact1 from '../assets/papori/hidrolact-1.webp';
import hidrolact2 from '../assets/papori/hidrolact-2.webp';
import hidrolact3 from '../assets/papori/hidrolact-3.webp';
import hidrolact4 from '../assets/papori/hidrolact-4.webp';
import logoWoobamboo from '../assets/papori/logo-woobamboo.webp';
import woobamboo1 from '../assets/papori/woobamboo-1.webp';
import woobamboo2 from '../assets/papori/woobamboo-2.webp';
import woobamboo3 from '../assets/papori/woobamboo-3.webp';
import woobamboo4 from '../assets/papori/woobamboo-4.webp';
import logoQuinta from '../assets/papori/logo-quinta.webp';
import quinta1 from '../assets/papori/quinta-1.jpg';
import quinta2 from '../assets/papori/quinta-2.webp';
import quinta3 from '../assets/papori/quinta-3.webp';
import logoDelparaiso from '../assets/papori/logo-delparaiso.webp';
import delparaiso1 from '../assets/papori/delparaiso-1.webp';
import delparaiso2 from '../assets/papori/delparaiso-2.webp';
import delparaiso3 from '../assets/papori/delparaiso-3.webp';
import delparaiso4 from '../assets/papori/delparaiso-4.webp';
import logoElena from '../assets/papori/logo-elena.webp';
import elena1 from '../assets/papori/elena-1.webp';
import elena2 from '../assets/papori/elena-2.webp';
import logoSaratsou from '../assets/papori/logo-saratsou.jpg';
import saratsou1 from '../assets/papori/saratsou-1.webp';
import saratsou2 from '../assets/papori/saratsou-2.webp';

// wideFirst: a primeira imagem ocupa a linha inteira
// fit: 'cover' corta a imagem para preencher o espaço
// background: cor de fundo das imagens do projeto
export const paporiCases = [
  {
    name: 'Redley',
    scope: 'Communication strategy • Website • Social media',
    text: 'A Brazilian fashion brand that was a hit in the 1990s, arriving in Europe. The brand language was adapted to a new market and carried through the website and social media.',
    url: 'https://papori.pt/portfolio/redley/',
    logo: logoRedley,
    images: [redley1, redley2, redley3, redley4],
    background: '#d9d7d7',
  },
  {
    name: 'Hidrolact',
    scope: 'Brand positioning • Social media • Website • Influencers',
    text: 'Skincare for women over 50. The project positioned the brand on social media around feeling happy in your own skin, with a website, blog content, and an influencer strategy to raise awareness.',
    url: 'https://papori.pt/portfolio/hidrolact/',
    logo: logoHidrolact,
    images: [hidrolact1, hidrolact2, hidrolact3, hidrolact4],
  },
  {
    name: 'WooBamboo',
    scope: 'Social media • Influencers • Digital ads • Online store',
    text: 'An American oral care brand that replaces plastic with bamboo. The work for the Portuguese market covered the website and online store, social media, influencers, and digital advertising.',
    url: 'https://papori.pt/portfolio/woobamboo/',
    logo: logoWoobamboo,
    images: [woobamboo1, woobamboo2, woobamboo3, woobamboo4],
  },
  {
    name: 'Quinta das Amoras',
    scope: 'Brand strategy • Naming • Website • Social media • Sales materials',
    text: 'A rustic-chic residential development in the mountains of Rio de Janeiro, Brazil. The brand was built from the start: strategy, name, and language, then the website, social media, and sales materials.',
    url: 'https://papori.pt/portfolio/quinta-das-amoras/',
    logo: logoQuinta,
    images: [quinta1, quinta2, quinta3],
    wideFirst: true,
    fit: 'cover',
  },
  {
    name: 'Del Paraiso',
    scope: 'Communication strategy • Website • Social media • Lead generation',
    text: 'A residential development with plots still unsold years after its launch. With a revised communication strategy, a new website, social media, and lead generation campaigns run with a partner, the remaining plots sold out in 9 months.',
    url: 'https://papori.pt/portfolio/del-paraiso/',
    logo: logoDelparaiso,
    images: [delparaiso1, delparaiso2, delparaiso3, delparaiso4],
  },
  {
    name: 'Doc Elena Cerviño',
    scope: 'Social media • Multimedia content • Digital ads',
    text: 'A dentist specialized in invisible orthodontics. Her warm personality set the tone for her social media, presentations, multimedia content, and digital advertising.',
    url: 'https://papori.pt/portfolio/doc-elena-cervino/',
    logo: logoElena,
    images: [elena1, elena2],
  },
  {
    name: 'Sara Tsou',
    scope: 'Website • Visual communication',
    text: 'A jewelry designer whose one-of-a-kind pieces tell stories. The website and visual communication follow the same feminine, intimate tone as the jewelry.',
    url: 'https://papori.pt/portfolio/sara-tsou-3/',
    logo: logoSaratsou,
    images: [saratsou1, saratsou2],
    background: '#fff',
  },
];
