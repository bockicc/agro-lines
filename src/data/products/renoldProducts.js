import flatLamella from '../../assets/images/products/renold/slika1.jpg';
import withAttachments from '../../assets/images/products/renold/slika2.jpg';
import hollowShaft from '../../assets/images/products/renold/slika3.jpg';
import plateChain from '../../assets/images/products/renold/slika4.jpg';
import toothedChain from '../../assets/images/products/renold/slika5.jpg';

export const renoldCategories = [
  {
    slug: 'flat-lamella',
    name: 'Ravna lamela lanci',
    description:
      'Visoko-precizni transportni lanci sa ravnim lamela pločama za glatko rukovanje materijalom. Dizajnirani za primene koje zahtevaju stabilne površine sa niskim trenjem.',
    image: flatLamella,
    specs: [
      { label: 'Korak', value: '12.7 – 38.1 mm' },
      { label: 'Standard', value: 'RENOLD LTD' },
    ],
  },
  {
    slug: 'with-attachments',
    name: 'Lanci sa dodacima',
    description:
      'Standardni i prilagođeni lanci sa zavarenim ili zakovanim dodacima za specijalizovane transportne potrebe. Pogodni za montažne linije, pakovanje i sisteme za rukovanje materijalom.',
    image: withAttachments,
    specs: [
      { label: 'Tipovi dodataka', value: 'K, H, M, po želji' },
      { label: 'Standard', value: 'RENOLD LTD' },
    ],
  },
  {
    slug: 'hollow-shaft',
    name: 'Lanci sa šupljom osovinom',
    description:
      'Lanci sa šupljim osovinama za montažu poprečnih šipki u transportnim sistemima. Idealni za aplikacije sa teškim opterećenjem i širokim transporterima koje zahtevaju bočnu stabilnost.',
    image: hollowShaft,
    specs: [
      { label: 'Korak', value: '19.05 – 50.8 mm' },
      { label: 'Standard', value: 'RENOLD LTD' },
    ],
  },
  {
    slug: 'plate-chains',
    name: 'Pločasti lanci',
    description:
      'Robustni pločasti lanci za transport ekstremnih opterećenja u rudarstvu, cementnoj i teškoj industriji. Projektovani za visoku zateznu čvrstoću i otpornost na habanje.',
    image: plateChain,
    specs: [
      { label: 'Korak', value: '50 – 200 mm' },
      { label: 'Standard', value: 'RENOLD LTD' },
    ],
  },
  {
    slug: 'toothed-chains',
    name: 'Zupčasti lanci',
    description:
      'Tihi lanci (sa obrnutim zubima) za prenos snage pri velikim brzinama sa niskim nivoom buke. Precizno projektovani za sinhrone pogonske primene.',
    image: toothedChain,
    specs: [
      { label: 'Korak', value: '9.52 – 38.1 mm' },
      { label: 'Standard', value: 'RENOLD LTD' },
    ],
  },
];
