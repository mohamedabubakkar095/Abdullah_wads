/**
 * Centralized Official Wedding Information
 * ---------------------------------------------------------------------------
 * Edit any name, date, time, address, portrait path, Google Maps link,
 * or QR code destination URL in this single file.
 * All names and spellings are preserved exactly as provided.
 */

export const weddingData = {
  bismillah: {
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    translation: 'In the Name of Allah, the Most Gracious, the Most Merciful',
  },

  couple: {
    tagline: 'Together With Our Families',
    heroLead: 'Together With Their Families',
    heroSubtitle: 'Our beautiful journey begins',
    connector: 'Weds',
    monogram: 'M & S',

    groom: {
      role: 'The Groom',
      name: 'Mohamed Abdullah',
      qualification: 'B.Tech',
      grandparentLabel: 'Grandson of',
      grandparents: 'S.T.N. S. Sheik Dawood and Rukkiya Ammal',
      grandparentsShort: 'S.T.N. S. Sheik Dawood & Rukkiya Ammal',
      parentLabel: 'Son of',
      parents: 'S. Eliyas and Alibu Nisha',
      parentsShort: 'S. Eliyas & Alibu Nisha',
      // Replace with a real portrait path inside public/images/, e.g. '/images/groom.jpg'
      portraitUrl: '/images/groom-portrait.jpg',
    },

    bride: {
      role: 'The Bride',
      name: 'Sumaiya Begum',
      qualification: '',
      grandparentLabel: 'Granddaughter of',
      grandparents: 'E.L. Mohamed Hanifa and Mariyathul Johara',
      grandparentsShort: 'E.L. Mohamed Hanifa & Mariyathul Johara',
      parentLabel: 'Daughter of',
      parents: 'ELM. Noorul Ameen and Bazeera',
      parentsShort: 'ELM. Noorul Ameen & Bazeera',
      // Replace with a real portrait path inside public/images/, e.g. '/images/bride.jpg'
      portraitUrl: '/images/bride-portrait.jpg',
    },
  },

  ceremony: {
    event: 'Nikah Ceremony',
    dateDisplay: 'Sunday, 13 December 2026',
    shortDateDisplay: '13 December 2026',
    timeDisplay: '12:00 PM',
    hijriDate: '1448 Rajab – 3',
    // Exact target timestamp in Indian Standard Time (Asia/Kolkata, UTC+05:30)
    isoDateTimeIST: '2026-12-13T12:00:00+05:30',
    timezoneLabel: 'Indian Standard Time (IST · Asia/Kolkata)',
    receptionNote: 'Reception to Follow',
  },

  venue: {
    name: 'Vasantham Wedding Mahal',
    town: 'North Manamelkudi',
    district: 'Pudukkottai',
    pinCode: '614620',
    state: 'Tamil Nadu',
    country: 'India',
    address: 'North Manamelkudi, Pudukkottai, Tamil Nadu 614620, India',
    addressLine: 'Vasantham Wedding Mahal, North Manamelkudi – 614620',
    fullAddress: 'Vasantham Wedding Mahal, North Manamelkudi, Pudukkottai, Tamil Nadu 614620, India',
    googleMapsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Vasantham%20Wedding%20Mahal%2C%20Mumpalai%2C%20Manamelkudi%2C%20Tamil%20Nadu%20614620%2C%20India&destination_place_id=ChIJ2w5_SPsiADsREgMkQ2pLfTg',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Vasantham%20Wedding%20Mahal%2C%20Mumpalai%2C%20Manamelkudi%2C%20Tamil%20Nadu%20614620%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  familyInvitation: {
    heading: 'With Best Compliments From',
    text: 'Families, Friends & Relatives',
  },

  duas: {
    nikah: {
      title: 'Nikah Blessing Dua',
      arabic: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
      transliteration:
        "Barakallahu laka, wa baraka 'alayka, wa jama'a baynakuma fi khayr.",
      meaning:
        'May Allah bless you, shower His blessings upon you, and unite you both in goodness.',
      reference: 'Jami at-Tirmidhi 1091',
    },
    quranic: {
      title: 'Quranic Dua for a Righteous Family',
      arabic:
        'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
      translation:
        'Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.',
      reference: 'Surah Al-Furqan 25:74',
    },
  },

  audio: {
    trackTitle: 'Wedding – Muhammad Al Muqit',
    audioUrl: '/music/Wedding.mp3',
  },

  whatsapp: {
    buildShareText: (siteUrl) =>
      [
        'Assalamu Alaikum!',
        '',
        'With great happiness, we invite you to the Nikah ceremony of Mohamed Abdullah & Sumaiya Begum.',
        '',
        'Date: Sunday, 13 December 2026',
        'Time: 12:00 PM',
        'Venue: Vasantham Wedding Mahal, North Manamelkudi.',
        '',
        'We look forward to celebrating this special occasion with you.',
        '',
        'Insha Allah!',
        siteUrl ? `\nInvitation Link: ${siteUrl}` : '',
      ]
        .filter((line, index, arr) => !(line === '' && index === arr.length - 1))
        .join('\n'),
  },

  closing: {
    prayer:
      'May Allah bless this beautiful union with endless love, happiness, mercy and barakah.',
    gratitude: 'JazakAllahu Khairan',
    coupleNames: 'Mohamed Abdullah & Sumaiya Begum',
    date: '13 December 2026',
  },
}

