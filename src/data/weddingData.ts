export const WEDDING_DATA = {
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
  bismillahEnglish: 'In the name of Allah, the Most Gracious, the Most Merciful',
  tagline: "We're getting married",

  bride: {
    name: 'Fatema Akter Tumpa',
    shortName: 'Tumpa',
    father: 'Mohammad Musa',
    mother: 'Anowara Begum',
    address: 'Sylhet Munshir Bari, New Rajapur, Barakumira, Sitakunda, Chattogram.',
  },

  groom: {
    name: 'Mohammad Sohel',
    shortName: 'Sohel',
    father: 'Late Shamsul Haque',
    mother: 'Rowshan Ara Begum',
    address: 'Rowshan Villa, Agrabad Jame Mosque By Lane, Double Mooring, Chattogram.',
  },

  mehediNight: {
    title: 'Mehedi Night',
    date: '7 January 2027',
    dayAndTime: 'Thursday, 8:00 PM',
    venueName: 'King of Kumira Convention Hall',
    venueAddress: 'New Rajapur, Barakumira, Sitakunda, Chattogram.',
  },

  wedding: {
    title: 'Wedding Ceremony',
    date: '8 January 2027',
    day: 'Friday',
    displayDate: '8 January 2027, Friday',
    banglaHijriDate: '24 Poush 1433 Bangla · 29 Rajab 1448 Hijri',
    isoTarget: '2027-01-08T19:30:00+06:00',
    venueName: 'King of Kumira Convention Hall',
    venueAddress: 'New Rajapur, Barakumira, Sitakunda, Chattogram.',
    schedule: [
      {
        time: '7:30 PM',
        title: "Groom's Arrival",
        subtitle: 'Warm welcome & ceremonial reception',
      },
      {
        time: '8:30 PM',
        title: 'Wedding Feast',
        subtitle: 'Traditional dinner & family celebration',
      },
    ],
  },

  parentsInvitation: {
    heading: 'Invitation from the Parents',
    greeting: 'Assalamu Alaikum,',
    salutation: 'Dear Sir/Madam,',
    message:
      'The wedding of our first daughter, Fatema Akter Tumpa, has been fixed for Friday, 8 January 2027 (24 Poush 1433 Bangla, 29 Rajab 1448 Hijri). We sincerely request your presence and prayers at this auspicious occasion.',
    queriesLabel: 'For any queries',
    phones: ['01823-944515', '01894-077508'],
    hostedByLabel: 'Hosted by',
    hosts: ['Mohammad Musa', 'Anowara Begum'],
  },

  siblingsInvitation: {
    heading: 'Invitation from the Siblings',
    salutation: 'Dear Guest,',
    message:
      "Our sister's wedding ceremony will be held on Friday, 8 January 2027. Your presence will bring us immense joy.",
    signOff: 'With best wishes',
    names: 'Sanju, Sajjad',
  },

  music: {
    youtubeId: 'OY7xMXf2KHA',
    youtubeUrl: 'https://youtu.be/OY7xMXf2KHA?si=5Mva_2xakPhC14nF',
    title: 'The Wedding Mashup 3.0',
    subtitle: 'Trending Romantic Playlist · VDj Royal',
  },

  assets: {
    emeraldCover: '/src/assets/images/emerald_cover_embroidery_1797256508245.jpg',
    goldenArch: '/src/assets/images/golden_arch_frame_1797256507523.jpg',
    coupleHands: 'https://i.postimg.cc/K814SQPY/image.png',
    mehediLanterns: '/src/assets/images/mehedi_venue_lanterns_1797256507106.jpg',
    venueExterior: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_7.33.00_PM_79ca6a3e.jpeg',
    venueInterior: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_7.33.00_PM_ee36199d.jpeg',
  },
} as const;

export function getGoogleMapsUrl(): string {
  const query = encodeURIComponent(
    `${WEDDING_DATA.wedding.venueName}, ${WEDDING_DATA.wedding.venueAddress}`
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function downloadWeddingCalendarICS(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tumpa & Sohel Wedding//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:tumpa-sohel-mehedi-20270107@weddingcard',
    'DTSTAMP:20261214T120000Z',
    'DTSTART:20270107T140000Z',
    'DTEND:20270107T173000Z',
    'SUMMARY:Mehedi Night — Fatema Akter Tumpa & Mohammad Sohel',
    `LOCATION:${WEDDING_DATA.mehediNight.venueName}, ${WEDDING_DATA.mehediNight.venueAddress}`,
    'DESCRIPTION:Mehedi Night celebration starting at 8:00 PM BST.',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:tumpa-sohel-wedding-20270108@weddingcard',
    'DTSTAMP:20261214T120000Z',
    'DTSTART:20270108T133000Z',
    'DTEND:20270108T173000Z',
    'SUMMARY:Wedding Ceremony — Fatema Akter Tumpa & Mohammad Sohel',
    `LOCATION:${WEDDING_DATA.wedding.venueName}, ${WEDDING_DATA.wedding.venueAddress}`,
    "DESCRIPTION:Groom's arrival: 7:30 PM | Wedding feast: 8:30 PM. Hosted by Mohammad Musa & Anowara Begum.",
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Tumpa-and-Sohel-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
