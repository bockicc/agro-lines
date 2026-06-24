import din8187 from '../../assets/images/products/standard/slika1.png';
import ansi8188 from '../../assets/images/products/standard/slika2.jpg';
import trailer from '../../assets/images/products/standard/slika3.jpg';

export const standardCategories = [
  {
    slug: 'din-8187',
    name: 'Standardni lanci — DIN 8187',
    description:
      'Evropski standardni valjkasti lanci proizvedeni prema DIN 8187 specifikacijama. Pogodni za širok spektar industrijskih primena prenosa snage gde su preciznost i izdržljivost ključni.',
    image: din8187,
    specs: [
      { label: 'Standard', value: 'DIN 8187' },
      { label: 'Korak', value: '6.35 – 50.8 mm' },
      { label: 'Serija', value: 'Jednostruki, Dvostruki, Trostruki' },
    ],
  },
  {
    slug: 'ansi-8188',
    name: 'Standardni lanci — ANSI 8188',
    description:
      'Američki standardni valjkasti lanci koji ispunjavaju ANSI 8188 specifikacije. Interoperabilni sa međunarodnim sistemima, idealni za poljoprivredne mašine i industrijsku opremu.',
    image: ansi8188,
    specs: [
      { label: 'Standard', value: 'ANSI 8188' },
      { label: 'Korak', value: '6.35 – 76.2 mm' },
      { label: 'Serija', value: 'Jednostruki, Dvostruki' },
    ],
  },
  {
    slug: 'trailer-chains',
    name: 'Lanci za prikolice',
    description:
      'Teški lanci dizajnirani specijalno za prikolice i transportne primene. Izrađeni za visoku zateznu čvrstoću i pouzdanost u zahtevnim uslovima opterećenja.',
    image: trailer,
    specs: [
      { label: 'Primena', value: 'Prikolice, Transport' },
      { label: 'Završna obrada', value: 'Pocinčani, Sirovi' },
      { label: 'Dužine po porudžbini', value: 'Dostupne' },
    ],
  },
];
