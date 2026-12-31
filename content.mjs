// Everything you are likely to change is in this file.
// Times are Gent local time, 24-hour "HH:MM". Days: 0 = Sunday ... 6 = Saturday.
// The vigil starts at midnight as the last Friday of the month ends, and runs into Saturday.
// If the street address changes, static/map.svg has to be redrawn too.

export const address = { street: 'Harelbekestraat 64', postcode: '9000' };

export const contact = { email: 'info@vncworldwide.com', phone: '+32 489 49 69 93' };

export const social = {
  Instagram: 'https://instagram.com/vncworldwide/',
  Facebook: 'https://facebook.com/vncworldwide',
  YouTube: 'https://youtube.com/@vncintl',
};

export const gatherings = [
  { id: 'sunday', day: 0, start: '10:30', end: '13:00' },
  { id: 'prayer', day: 2, start: '20:00', end: '21:00', online: true },
  { id: 'schoolFr', day: 3, start: '20:30', end: '21:30', online: true },
  { id: 'schoolEn', day: 4, start: '19:00', end: '20:30', online: true },
  { id: 'vigil', day: 5, lastOfMonth: true, start: '00:00', online: true },
];

// "\u00AD" marks where a long word may break on a narrow card.
export const languages = {
  en: {
    path: '/', name: 'English', locale: 'en-GB', city: 'Gent',
    headline: ['Sundays in Gent.', 'Weekdays on Teams.'],
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    lastOfMonth: 'Last Friday of the month',
    names: { sunday: 'Sunday Service', prayer: 'Prayer Meeting', schoolFr: 'Prayer School', schoolEn: 'Prayer School', vigil: 'Night Vigil' },
    places: { sunday: 'At church', prayer: 'On Teams', schoolFr: 'On Teams, in French', schoolEn: 'On Teams, in English', vigil: 'On Teams, Friday into Saturday' },
    midnight: 'Midnight', next: 'Next:', night: 'night of {from} to {to}', gatherings: 'Gatherings',
    find: 'Find the church', directions: 'Get directions', map: 'Map of the streets around Harelbekestraat 64 in Gent',
    skip: 'Skip to content', language: 'Language', mapData: 'Map data ©', contributors: 'OpenStreetMap contributors',
    title: 'VNC Worldwide | Church in Ghent (Gent)',
    description: 'Christian church in Ghent (Gent), Belgium. Sunday service at Harelbekestraat 64, 9000 Gent, and prayer on Teams during the week. Victory Christian Network of Churches.',
  },
  fr: {
    path: '/fr', name: 'Français', locale: 'fr-BE', city: 'Gand',
    headline: ['Le dimanche à Gand.', 'La semaine sur Teams.'],
    days: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
    lastOfMonth: 'Dernier vendredi du mois',
    names: { sunday: 'Culte du dimanche', prayer: 'Réunion de prière', schoolFr: 'École de prière', schoolEn: 'École de prière', vigil: 'Veillée de prière' },
    places: { sunday: 'À l’église', prayer: 'Sur Teams', schoolFr: 'Sur Teams, en français', schoolEn: 'Sur Teams, en anglais', vigil: 'Sur Teams, de vendredi à samedi' },
    midnight: 'Minuit', next: 'Prochaine :', night: 'nuit du {from} au {to}', gatherings: 'Rendez-vous',
    find: 'Trouver l’église', directions: 'Itinéraire', map: 'Plan des rues autour de la Harelbekestraat 64 à Gand',
    skip: 'Aller au contenu', language: 'Langue', mapData: 'Données cartographiques ©', contributors: 'les contributeurs d’OpenStreetMap',
    title: 'VNC Worldwide | Église à Gand',
    description: 'Église chrétienne à Gand, en Belgique. Culte du dimanche à la Harelbekestraat 64, 9000 Gand, et prière sur Teams en semaine. Victory Christian Network of Churches.',
  },
  nl: {
    path: '/nl', name: 'Nederlands', locale: 'nl-BE', city: 'Gent',
    headline: ['Zondagen in Gent.', 'Weekdagen op Teams.'],
    days: ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'],
    lastOfMonth: 'Laatste vrijdag van de maand',
    names: { sunday: 'Zondagsdienst', prayer: 'Gebeds\u00ADbijeenkomst', schoolFr: 'Gebedsschool', schoolEn: 'Gebedsschool', vigil: 'Gebedswake' },
    places: { sunday: 'In de kerk', prayer: 'Op Teams', schoolFr: 'Op Teams, in het Frans', schoolEn: 'Op Teams, in het Engels', vigil: 'Op Teams, van vrijdag op zaterdag' },
    midnight: 'Middernacht', next: 'Volgende:', night: 'nacht van {from} op {to}', gatherings: 'Bijeenkomsten',
    find: 'Vind de kerk', directions: 'Routebeschrijving', map: 'Kaart van de straten rond Harelbekestraat 64 in Gent',
    skip: 'Naar de inhoud', language: 'Taal', mapData: 'Kaartgegevens ©', contributors: 'OpenStreetMap-bijdragers',
    title: 'VNC Worldwide | Kerk in Gent',
    description: 'Christelijke kerk in Gent, België. Zondagsdienst in de Harelbekestraat 64, 9000 Gent, en gebed op Teams in de week. Victory Christian Network of Churches.',
  },
};
