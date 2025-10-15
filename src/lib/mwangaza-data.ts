import { BookOpen, HandHelping, Newspaper, Gift } from 'lucide-react';

export const heroSlides = [
  {
    id: 1,
    imageId: 'hero-1',
    title: 'Karibu Mwangaza365',
    subtitle: 'Mahali pa kukua katika Neno la Mungu kila siku, kujenga imani, na kupata matumaini.',
    alt: 'Mandhari ya matumaini na mwanga wa jua',
  },
  {
    id: 2,
    imageId: 'hero-2',
    title: 'Masomo ya Biblia ya Kina',
    subtitle: 'Jiunge nasi katika safari ya kuchimba kwa undani Maandiko Matakatifu na kuelewa mapenzi ya Mungu.',
    alt: 'Mtu anayesoma Biblia kwa makini',
  },
  {
    id: 3,
    imageId: 'hero-3',
    title: 'Umoja Katika Maombi',
    subtitle: 'Tuma maombi yako na tuungane pamoja kama familia ya kiroho kumuomba Mungu.',
    alt: 'Watu wakiomba pamoja kwa mshikamano',
  },
];

export const services = [
  {
    id: 'bible',
    icon: BookOpen,
    title: 'Masomo ya Biblia',
    description: 'Masomo ya kina yaliyopangwa kwa misimu na mfululizo.',
    action: 'Jifunze Zaidi',
    href: '#',
  },
  {
    id: 'prayer',
    icon: HandHelping,
    title: 'Maombi',
    description: 'Tuma maombi yako; tuombe pamoja kama familia ya imani.',
    action: 'Omba Nasi',
    href: '#',
  },
  {
    id: 'news',
    icon: Newspaper,
    title: 'Habari & Makala',
    description: 'Makala za kiroho na simulizi za kutia moyo.',
    action: 'Soma Habari',
    href: '#',
  },
  {
    id: 'donate',
    icon: Gift,
    title: 'Michango',
    description: 'Shiriki katika kazi ya Mungu kwa kutoa kwa hiari.',
    action: 'Changia Sasa',
    href: '#',
  },
];

export const galleryImages = [
    { id: 1, imageId: 'gallery-1', alt: 'Picha ya huduma ya jamii' },
    { id: 2, imageId: 'gallery-2', alt: 'Ibada ya pamoja kanisani' },
    { id: 3, imageId: 'gallery-3', alt: 'Kikundi cha vijana kikijifunza neno' },
    { id: 4, imageId: 'gallery-4', alt: 'Mkutano wa injili nje' },
    { id: 5, imageId: 'gallery-5', alt: 'Ubatizo mtoni' },
];

export const recentLessons = [
  {
    id: 1,
    imageId: 'lesson-1',
    title: 'Maana ya Pendo katika Wakorintho',
    date: '12 Jul, 2024',
  },
  {
    id: 2,
    imageId: 'lesson-2',
    title: 'Mifano ya Yesu: Hadithi ya Msamaria Mwema',
    date: '10 Jul, 2024',
  },
  {
    id: 3,
    imageId: 'lesson-3',
    title: 'Kuishi kwa Imani, Sio kwa Kuona',
    date: '08 Jul, 2024',
  },
];

export const upcomingEvents = [
    {
        id: 1,
        title: 'Kongamano la Vijana la Mwaka',
        date: 'Agosti 15, 2024',
        location: 'Ukumbi wa Mikutano, Arusha',
    },
    {
        id: 2,
        title: 'Huduma ya Uinjilisti na Uponyaji',
        date: 'Septemba 5, 2024',
        location: 'Uwanja wa Jamhuri, Dodoma',
    },
    {
        id: 3,
        title: 'Semina ya Ndoa na Familia',
        date: 'Septemba 28, 2024',
        location: 'Kanisa Kuu, Dar es Salaam',
    },
];
