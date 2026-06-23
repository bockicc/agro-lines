export const productNavGroups = [
  {
    label: 'Standard Chains',
    href: '/products/standard-chains',
    description: 'DIN 8187, ANSI 8188, lanci za prikolice',
  },
  {
    label: 'RENOLD LTD Products',
    href: '/products/renold',
    description: 'Ravna lamela, sa dodacima, šuplja osovina, pločasti, zupčasti',
  },
  {
    label: 'Agricultural Chains',
    href: '/products/agricultural-chains',
    description: 'Lanci za poljoprivredne mašine',
  },
];

export const navItems = [
  { label: 'Početna', href: '/' },
  {
    label: 'Proizvodi',
    href: '/products',
    children: productNavGroups,
  },
  { label: 'Partneri', href: '/partners' },
  { label: 'O nama', href: '/about' },
  { label: 'Kontaktirajte nas', href: '/contact' },
];
