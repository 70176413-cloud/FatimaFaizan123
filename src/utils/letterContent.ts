export interface LetterStanza {
  id: string;
  chapter: string;
  lines: string[];
  emphasis?: 'greeting' | 'dua' | 'finale';
}

export interface PromiseCardItem {
  id: string;
  number: string;
  title: string;
  urduLine: string;
  reflection: string;
}

export interface LoveNoteItem {
  id: string;
  endearment: string;
  message: string;
  tag: string;
}

export const WIFE_NAME = 'Fatima';

export const EXPRESSIVE_BANNER_WORDS: string[] = [
  'HAPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY',
  'BIRTHDAYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY',
  'TOOOOOOOOOOOOOOOOOOO',
  'YOUUUUUUUUUUUUUUUUUUUUUUU',
  'MERIIIIIIIIIIIIIIIII',
  'PYARIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII',
  'SIIIIIIIIIIIIIIIIIIIIII',
  'JANNNNNNNNNNNNNNNNNNN',
];

export const EXACT_ORIGINAL_PARAGRAPHS: string[] = [
  'HAPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY BIRTHDAYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY TOOOOOOOOOOOOOOOOOOO YOUUUUUUUUUUUUUUUUUUUUUUU MERIIIIIIIIIIIIIIIII PYARIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII SIIIIIIIIIIIIIIIIIIIIII JANNNNNNNNNNNNNNNNNNN',
  'MA BHOT BHOT BHOT BHOT BHOT ZYADA WALA ZYADA, US SA BHI ZYADA, SAB SA ZYADA HAPPY HO — BHOT ZYADA HAPPY HO, ITNA KA MA BATA NAHI SKTA APKO.',
  'ITNA TIME WAIT KRNA KA BAD FINALLY WO WAQT AGYA, WO DIN AGYA JAB MA APKO PYARA SA BIRTHDAY WISH KROGA. I AM SOO SOO MUCH HAPPY, MERI PYARI SI ZINDAGI, MERI JAN KA TUKRA, MARI PYARI SI LADOO RANIIII!',
  'HAPPIEST BIRTHDAY TO THE MOST AMAZING PERSON IN MY LIFE!',
  'APKO PATA AP MERI ZINDAGI KA SAB SA KHUBSORAT EHSAS HA. MARI ZINDAGI BAS APSA SHURU HA, AP PA KHATAM HA. AP SA ZYADA PYARA KOI NAHI MERA LIYA. AP TO PYARI SI JAAN HA MERI, BHAE AP TO BAS MERA MUNNA HA PYARA SA. LOVEEEEE YOOUUUU SOOO SOOOOO MUCCHHHHHHHHH!',
  'ALLAH HAM DONO KO HAMESHA SATH MA RAKHA, HAMESHA KHUSH RAKHA, HAMESHA AIK DOSRA KA RAKHA BAS, AUR KABHI ZINDAGI MA KOI GHAM NA AYE APKI. AP BAS MERI BEGUM BAN KA RAHA MARA SATH HAMESHA KA LIYA. HAM ASA HI ZINDAGI KI SARI BIRTHDAYS SATH MA MANAYE AUR HAMESHA KHUSH RAHA. AMEEEEN SUM AMEENN.',
  'LOVE YOUUU SOO SOO MUCHHHHH. I WILL ALWAYS LOVE YOUUUU.',
];

export const FORMATTED_STANZAS: LetterStanza[] = [
  {
    id: 'stanza-1',
    chapter: '01 · The Joy of Today',
    emphasis: 'greeting',
    lines: [
      'Happy Birthday to you, meri pyari si jaan!',
      'Ma bhot, bhot, bhot, bhot, bhot zyada wala zyada — us sa bhi zyada, sab sa zyada happy ho. Bhot zyada happy ho, itna ka ma bata nahi skta apko.',
    ],
  },
  {
    id: 'stanza-2',
    chapter: '02 · The Moment I Waited For',
    lines: [
      'Itna time wait krna ka bad finally wo waqt agya, wo din agya jab ma apko pyara sa birthday wish kroga.',
      'I am soo, soo much happy — meri pyari si zindagi, meri jaan ka tukra, mari pyari si ladoo raniiii!',
    ],
  },
  {
    id: 'stanza-3',
    chapter: '03 · Everything You Mean To Me',
    lines: [
      'Happiest birthday to the most amazing person in my life!',
      'Apko pata hai, ap meri zindagi ka sab sa khubsorat ehsas ha. Mari zindagi bas apsa shuru ha, ap pa khatam ha. Ap sa zyada pyara koi nahi mera liya.',
      'Ap to pyari si jaan ha meri — bhae, ap to bas mera munna ha pyara sa. Loveeeee yoouuuu sooo sooooo mucchhhhhhhh!',
    ],
  },
  {
    id: 'stanza-4',
    chapter: '04 · Hamari Dua',
    emphasis: 'dua',
    lines: [
      'Allah ham dono ko hamesha sath ma rakha, hamesha khush rakha, hamesha aik dosra ka rakha bas, aur kabhi zindagi ma koi gham na aye apki.',
      'Ap bas meri begum ban ka raha mara sath hamesha ka liya. Ham asa hi zindagi ki sari birthdays sath ma manaye aur hamesha khush raha.',
      'Ameeeen Sum Ameenn.',
    ],
  },
  {
    id: 'stanza-5',
    chapter: '05 · Forever Yours',
    emphasis: 'finale',
    lines: [
      'Love youuu soo soo muchhhhh.',
      'I will always love youuuu.',
    ],
  },
];

export const PROMISE_CARDS: PromiseCardItem[] = [
  {
    id: 'promise-zindagi',
    number: '01',
    title: 'Meri Zindagi',
    urduLine: 'Mari zindagi bas apsa shuru ha, ap pa khatam ha.',
    reflection:
      'Every morning begins with gratitude for you, and every quiet night ends with a prayer for your smile, Fatima.',
  },
  {
    id: 'promise-ehsas',
    number: '02',
    title: 'Sab Sa Khubsorat Ehsas',
    urduLine: 'Ap meri zindagi ka sab sa khubsorat ehsas ha.',
    reflection:
      'No words can measure how deeply happy you make me. Out of everyone in this world, nobody is dearer to my heart than you.',
  },
  {
    id: 'promise-begum',
    number: '03',
    title: 'Meri Begum, Hamesha',
    urduLine: 'Ap bas meri begum ban ka raha mara sath hamesha ka liya.',
    reflection:
      'From this birthday to every birthday ahead of us, my favourite place in the world will always be right beside you.',
  },
  {
    id: 'promise-dua',
    number: '04',
    title: 'Hamari Dua',
    urduLine:
      'Allah ham dono ko hamesha sath ma rakha, hamesha khush rakha, aur kabhi zindagi ma koi gham na aye apki. Ameeeen Sum Ameenn.',
    reflection:
      'My greatest wish for your birthday is that Allah shields your heart from every sorrow and keeps us forever for one another.',
  },
];

export const LOVE_NOTES: LoveNoteItem[] = [
  {
    id: 'note-1',
    endearment: 'Meri Pyari Si Jaan',
    message: 'Itna zyada happy ho aaj, itna ka ma alfazon ma bata nahi skta apko.',
    tag: 'Birthday Joy',
  },
  {
    id: 'note-2',
    endearment: 'Meri Ladoo Raniiii',
    message: 'Finally wo din agya jab ma apko dil sa pyara sa birthday wish kr rha ho.',
    tag: 'Sweetest Name',
  },
  {
    id: 'note-3',
    endearment: 'Meri Jaan Ka Tukra',
    message: 'Ap sa zyada pyara is poori duniya ma koi nahi mera liya.',
    tag: 'Pure Devotion',
  },
  {
    id: 'note-4',
    endearment: 'Mera Pyara Sa Munna',
    message: 'Apki ek muskurahat meri poori zindagi ko roshan kr deti ha.',
    tag: 'Tenderness',
  },
  {
    id: 'note-5',
    endearment: 'Sab Sa Khubsorat Ehsas',
    message: 'Mari zindagi bas apsa shuru ha aur ap hi pa khatam ha, Fatima.',
    tag: 'Heartfelt Truth',
  },
  {
    id: 'note-6',
    endearment: 'Meri Begum',
    message: 'Ap bas mera sath hamesha ka liya raho — yahi meri har dua ha.',
    tag: 'Forever Vow',
  },
  {
    id: 'note-7',
    endearment: 'Aik Dosra Ka Sath',
    message: 'Ham asa hi zindagi ki sari birthdays sath ma manaye aur hamesha khush raha.',
    tag: 'Our Prayer',
  },
  {
    id: 'note-8',
    endearment: 'Always & Forever',
    message: 'Love youuu soo soo muchhhhh. I will always love youuuu.',
    tag: 'Promise',
  },
];

export const IMAGE_ASSETS = {
  waxSealBouquet: '/src/assets/images/fatima_wax_seal_bouquet_1796057599458.jpg',
  fatimaPortrait: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_10.04.17_PM_d3af2f81.jpeg',
  coupleBackground: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_10.04.20__e4edd1da.jpeg',
} as const;
