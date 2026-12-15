export interface GuideFact {
  label: string;
  value: string;
}

export interface GuideSource {
  label: string;
  href: string;
}

export interface GuideEntry {
  id: string;
  kind: 'landmark' | 'festival';
  number: string;
  name: string;
  place: string;
  tag: string;
  image: string;
  alt: string;
  photo: string;
  photoPage: string;
  license: string;
  licenseUrl: string;
  width: number;
  height: number;
  summary: string;
  detailTitle: string;
  history: string[];
  facts: GuideFact[];
  sources: GuideSource[];
}

export const landmarks: GuideEntry[] = [
  {
    id: 'sunken-cemetery',
    kind: 'landmark',
    number: '01',
    name: 'Sunken Cemetery',
    place: 'Catarman',
    tag: 'volcanic heritage',
    image: '/images/sunken-cemetery.jpg',
    alt: 'The cross marking Camiguin’s Sunken Cemetery off the coast of Catarman.',
    photo: 'Ray in Manila',
    photoPage: 'https://commons.wikimedia.org/wiki/File:The_Sunken_Cemetery_of_Camiguin_Island.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    width: 1502,
    height: 2002,
    summary: 'A cross rising above the water marks the cemetery submerged by Mount Vulcan’s 1871 eruption.',
    detailTitle: 'a cemetery remembered by the sea',
    history: [
      'Catarman was one of Camiguin’s early Spanish-era settlements. During Mount Vulcan’s 1871 eruption, parts of the old town subsided and the cemetery was left below sea level.',
      'A large cross now marks the submerged burial ground and serves as a memorial to the people and community connected to old Catarman. The site is both a landmark of Camiguin’s volcanic history and a place of remembrance.',
    ],
    facts: [
      { label: 'event', value: 'Mount Vulcan eruption · 1871' },
      { label: 'location', value: 'Catarman, Camiguin' },
      { label: 'landmark', value: 'Submerged cemetery and memorial cross' },
    ],
    sources: [
      { label: 'Camiguin Provincial Government · Where to Go', href: 'https://camiguin.gov.ph/where-to-go/' },
    ],
  },
  {
    id: 'old-guiob-church',
    kind: 'landmark',
    number: '02',
    name: 'Old Gui-ob Church Ruins',
    place: 'Bonbon, Catarman',
    tag: 'Spanish-era heritage',
    image: '/images/old-guiob-church.jpg',
    alt: 'Stone walls and remains of the Old Gui-ob Church in Catarman, Camiguin.',
    photo: 'Nikond80',
    photoPage: 'https://commons.wikimedia.org/wiki/File:Ruin_of_old_church_Bonbon_Catarman_Camiguin_island.jpg',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    width: 2294,
    height: 1536,
    summary: 'The remaining church walls recall Catarman, a Spanish-era town devastated by the 1871 eruption.',
    detailTitle: 'the old town left in stone',
    history: [
      'The ruins stand in Bonbon, Catarman, at the site of Katagman—the first major Spanish settlement established on Camiguin in 1679.',
      'Mount Vulcan’s 1871 eruption devastated the old town. Sections of the church complex, including moss-covered walls, the bell tower base, and portions of the convent, remain as reminders of Catarman before the eruption.',
    ],
    facts: [
      { label: 'settlement', value: 'Katagman · established 1679' },
      { label: 'eruption', value: 'Mount Vulcan · 1871' },
      { label: 'location', value: 'Bonbon, Catarman' },
    ],
    sources: [
      { label: 'Camiguin Provincial Government · Gui-ob Church Ruins', href: 'https://camiguin.gov.ph/where-to-go/guiob-church-ruins-4/' },
      { label: 'Camiguin Provincial Government · History', href: 'https://camiguin.gov.ph/profile/' },
    ],
  },
  {
    id: 'katibawasan-falls',
    kind: 'landmark',
    number: '03',
    name: 'Katibawasan Falls',
    place: 'Mambajao',
    tag: 'mountain waterfall',
    image: '/images/katibawasan-falls.jpg',
    alt: 'Katibawasan Falls dropping into its forest-fringed pool in Camiguin.',
    photo: 'Yojrel',
    photoPage: 'https://commons.wikimedia.org/wiki/File:Katibawasan_Falls,_Camiguin.JPG',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    width: 2592,
    height: 1944,
    summary: 'A 250-foot cascade descends into a pool surrounded by the island’s forested highlands.',
    detailTitle: 'water falling through the highlands',
    history: [
      'Katibawasan is a natural waterfall near Mambajao. Its stream drops about 250 feet into a clear pool framed by orchids, wild ferns, trees, and boulders.',
      'Unlike the island’s church ruins and memorial sites, the falls are a landscape landmark—an example of the forested interior that gives Camiguin its “Island Born of Fire” character.',
    ],
    facts: [
      { label: 'height', value: 'About 250 feet · 76 metres' },
      { label: 'setting', value: 'Forest and plunge pool' },
      { label: 'location', value: 'Mambajao, Camiguin' },
    ],
    sources: [
      { label: 'Camiguin Provincial Government · Katibawasan Falls', href: 'https://camiguin.gov.ph/where-to-go/katibawasan-falls/' },
    ],
  },
  {
    id: 'white-island',
    kind: 'landmark',
    number: '04',
    name: 'White Island',
    place: 'Off Mambajao',
    tag: 'offshore sandbar',
    image: '/images/white-island.jpg',
    alt: 'White Island’s pale sandbar and shallow sea off Camiguin.',
    photo: 'Wilborne Ian Lustre',
    photoPage: 'https://commons.wikimedia.org/wiki/File:The_White_Island_of_Camiguin.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    width: 4160,
    height: 2048,
    summary: 'Despite its name, White Island is a low sandbar offshore from Mambajao, not a permanently formed island.',
    detailTitle: 'a sandbar shaped by sea and sky',
    history: [
      'White Island is not a permanent island but an exposed sandbar off Camiguin’s northern coast. Its pale shore, shallow water, and open view back toward the volcanic peaks make it one of the province’s best-known natural sights.',
      'Because it is offshore and exposed to changing sea conditions, visits depend on boat access and weather. Check local guidance before making the crossing.',
    ],
    facts: [
      { label: 'landform', value: 'Offshore sandbar' },
      { label: 'location', value: 'Off Mambajao, Camiguin' },
      { label: 'access', value: 'Boat trip · check local sea conditions' },
    ],
    sources: [
      { label: 'Camiguin Provincial Government · Where to Go', href: 'https://camiguin.gov.ph/where-to-go/' },
    ],
  },
];

export const festivals: GuideEntry[] = [
  {
    id: 'lanzones-festival',
    kind: 'festival',
    number: '01',
    name: 'Lanzones Festival',
    place: 'Mambajao',
    tag: 'harvest · fruit · culture',
    image: '/images/lanzones-festival.jpg',
    alt: 'A cultural dance performance during Camiguin’s Lanzones Festival.',
    photo: 'Theglennpalacio',
    photoPage: 'https://commons.wikimedia.org/wiki/File:Lanzones_Festival_-_Camiguin.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    width: 3600,
    height: 2400,
    summary: 'Camiguin’s October harvest celebration honors the island’s sweet lanzones fruit and local culture.',
    detailTitle: 'a harvest celebration grows',
    history: [
      'The first Lanzones Festival was held in 1979 as a tourism celebration with a local-products fair and a dance competition. Its timing celebrates the island’s lanzones harvest, and the week-long event has grown into a province-wide cultural attraction.',
      'Traditional dances and community presentations are part of the celebration. The festival is generally held in October; confirm the current program and dates with Camiguin tourism before planning a visit.',
    ],
    facts: [
      { label: 'first held', value: '1979' },
      { label: 'season', value: 'October · harvest time' },
      { label: 'main events', value: 'Local products, dance, and cultural presentations' },
    ],
    sources: [
      { label: 'FestivalScape · Lanzones Festival history', href: 'https://www.festivalscape.com/philippines/camiguin/lanzones-festival/' },
      { label: 'Camiguin Provincial Government · About Camiguin', href: 'https://camiguin.gov.ph/profile/' },
    ],
  },
  {
    id: 'panaad-sa-camiguin',
    kind: 'festival',
    number: '02',
    name: 'Panaad sa Camiguin',
    place: 'Camiguin Island',
    tag: 'pilgrimage · faith · tradition',
    image: '/images/panaad-walkway.jpg',
    alt: 'The Walkway to the Old Volcano and Stations of the Cross, a pilgrimage site in Camiguin.',
    photo: 'Wilborne Ian Lustre',
    photoPage: 'https://commons.wikimedia.org/wiki/File:Walkway_to_the_Old_volcano.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    width: 4608,
    height: 3456,
    summary: 'A Holy Week pilgrimage rooted in personal vows, prayer, and a walk around the island.',
    detailTitle: 'a promise kept on foot',
    history: [
      'Panaad is a devotional promise: Camiguinons walk in prayer to fulfill a personal vow, often made in thanksgiving for an answered prayer. Participants reflect on the life and death of Jesus Christ during Holy Week.',
      'MindaNews reports that local devotees organized the pilgrimage as a yearly Holy Week practice in the early 1970s. The circumferential walk is about 64 kilometres; another devotional site is the Walkway to the Old Volcano, with Stations of the Cross.',
    ],
    facts: [
      { label: 'season', value: 'Holy Week' },
      { label: 'organized yearly', value: 'Early 1970s' },
      { label: 'island walk', value: 'About 64 kilometres' },
    ],
    sources: [
      { label: 'MindaNews · Panaad in Camiguin', href: 'https://mindanews.com/photo-of-the-day/2019/04/panaad-in-camiguin/' },
      { label: 'Camiguin Provincial Government · Where to Go', href: 'https://camiguin.gov.ph/where-to-go/' },
    ],
  },
];
