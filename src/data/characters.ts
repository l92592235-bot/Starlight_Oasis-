import { BiomeId, EnvironmentTheme, Language } from '../types/game';

export type IceDayHeroId =
  | 'koko'
  | 'sakeena'
  | 'snow_bunny'
  | 'thalji'
  | 'walrus_faris'
  | 'qutbi'
  | 'husky_rahal'
  | 'balloor'
  | 'ermine_loaloa'
  | 'polar_king'
  | 'puffin_bareq'
  | 'lynx_wameed'
  | 'otter_murjan'
  | 'narwhal_safi'
  | 'moose_raed'
  | 'yeti_jawwad';

export type IceNightHeroId =
  | 'qamar'
  | 'shihab'
  | 'seal_ghaym'
  | 'fajr'
  | 'lemming_qabas'
  | 'hilal'
  | 'fox_sadeem'
  | 'shafaq'
  | 'ram_suhaili'
  | 'layth'
  | 'marten_shurooq'
  | 'whale_noor'
  | 'bear_naseem'
  | 'stag_majd'
  | 'griffin_zomorrod'
  | 'dragon_almas';

export type DesertDayHeroId =
  | 'samar'
  | 'ramli'
  | 'jerboa_qafiz'
  | 'suhail'
  | 'meerkat_rashid'
  | 'reem'
  | 'turtle_dana'
  | 'sidra'
  | 'ibex_wael'
  | 'taj'
  | 'hoopoe_basim'
  | 'hawk_saqr'
  | 'oryx_aseel'
  | 'cheetah_barq'
  | 'stallion_rih'
  | 'sphinx_shams';

export type DesertNightHeroId =
  | 'badr'
  | 'najm'
  | 'fennec_kawkab'
  | 'layla'
  | 'cat_zafir'
  | 'maha'
  | 'hare_ghazal'
  | 'suha'
  | 'bat_tayar'
  | 'qaswar'
  | 'fox_qutayba'
  | 'caracal_wafi'
  | 'ibis_hilali'
  | 'mare_qamra'
  | 'falcon_shahab'
  | 'simurgh_thuraya';

export type IceHeroId = IceDayHeroId | IceNightHeroId;

export type DesertHeroId = DesertDayHeroId | DesertNightHeroId;

export type HeroCharacterId =
  | IceDayHeroId
  | IceNightHeroId
  | DesertDayHeroId
  | DesertNightHeroId;

export type HeroSoundStyle = 'chirp' | 'shimmer' | 'rustle' | 'bloom' | 'chime';

export interface HeroCharacterDef {
  id: HeroCharacterId;
  environment: EnvironmentTheme;
  rank: number;
  name: string;
  title: string;
  requiredCoins: number;
  accentColor: string;
  soundStyle?: HeroSoundStyle;
  phrases: string[];
  i18n: Record<Language, { name: string; title: string; phrases: string[] }>;
}

export function getLocalizedHero(hero: HeroCharacterDef, lang: Language) {
  return hero.i18n[lang] ?? hero.i18n.ar;
}

export const ICE_DAY_CHARACTERS: HeroCharacterDef[] = [
  {
    id: 'koko',
    environment: 'ice_day',
    rank: 1,
    name: 'البطريق كوكو',
    title: 'مستكشف النهار',
    requiredCoins: 0,
    accentColor: '#7DD3FC',
    soundStyle: 'chirp',
    phrases: ['هيا نجمع فقاعات النهار!', 'انزلاق لطيف ♪', 'بداية منعشة!'],
    i18n: {
      ar: { name: 'البطريق كوكو', title: 'مستكشف النهار', phrases: ['هيا نجمع فقاعات النهار!', 'انزلاق لطيف ♪', 'بداية منعشة!'] },
      en: { name: 'Koko Penguin', title: 'Daylight Explorer', phrases: ["Let's catch glowing orbs!", 'Smooth glide ♪', 'Fresh start!'] },
      fr: { name: 'Koko le Manchot', title: 'Explorateur du Jour', phrases: ['Attrapons les bulles !', 'Glisse douce ♪', 'Beau départ !'] },
    },
  },
  {
    id: 'sakeena',
    environment: 'ice_day',
    rank: 2,
    name: 'الفقمة سكينة',
    title: 'سبّاحة البحيرات',
    requiredCoins: 25,
    accentColor: '#BAE6FD',
    soundStyle: 'chime',
    phrases: ['صفاء عذب!', 'تصفيق لطيف ♪', 'مياه بلورية'],
    i18n: {
      ar: { name: 'الفقمة سكينة', title: 'سبّاحة البحيرات', phrases: ['صفاء عذب!', 'تصفيق لطيف ♪', 'مياه بلورية'] },
      en: { name: 'Sakeena Seal', title: 'Lagoon Swimmer', phrases: ['Pure calm!', 'Happy clap ♪', 'Crystal water'] },
      fr: { name: 'Sakeena le Phoque', title: 'Nageuse des Lagons', phrases: ['Calme pur !', 'Bravo ♪', 'Eau cristalline'] },
    },
  },
  {
    id: 'snow_bunny',
    environment: 'ice_day',
    rank: 3,
    name: 'الأرنب نديف',
    title: 'قافز الثلوج',
    requiredCoins: 45,
    accentColor: '#FBCFE8',
    soundStyle: 'chirp',
    phrases: ['قفزة ثلجية خفيفة!', 'فراء ناعم ♪', 'ثلج أبيض جميل!'],
    i18n: {
      ar: { name: 'الأرنب نديف', title: 'قافز الثلوج', phrases: ['قفزة ثلجية خفيفة!', 'فراء ناعم ♪', 'ثلج أبيض جميل!'] },
      en: { name: 'Nadeef Bunny', title: 'Snow Hopper', phrases: ['Light snow hop!', 'Fluffy fur ♪', 'Soft white snow!'] },
      fr: { name: 'Lapin Nadeef', title: 'Sauteur des Neiges', phrases: ['Petit bond blanc !', 'Fourrure douce ♪', 'Neige fraîche !'] },
    },
  },
  {
    id: 'thalji',
    environment: 'ice_day',
    rank: 4,
    name: 'الثعلب ثلجي',
    title: 'حارس الصقيع',
    requiredCoins: 65,
    accentColor: '#E0F2FE',
    soundStyle: 'shimmer',
    phrases: ['هدوء دافئ', 'ثلجي مستعد ♥', 'نسيم بارد لطيف'],
    i18n: {
      ar: { name: 'الثعلب ثلجي', title: 'حارس الصقيع', phrases: ['هدوء دافئ', 'ثلجي مستعد ♥', 'نسيم بارد لطيف'] },
      en: { name: 'Thalji Fox', title: 'Frost Guardian', phrases: ['Warm serenity', 'Ready to dash ♥', 'Crisp breeze'] },
      fr: { name: 'Renard Thalji', title: 'Gardien du Givre', phrases: ['Douce sérénité', 'Prêt à bondir ♥', 'Brise fraîche'] },
    },
  },
  {
    id: 'walrus_faris',
    environment: 'ice_day',
    rank: 5,
    name: 'الفظ فارس',
    title: 'صديق الجليد',
    requiredCoins: 90,
    accentColor: '#93C5FD',
    soundStyle: 'rustle',
    phrases: ['مرحباً بالأبطال!', 'أنياب متينة ♪', 'ابتسامة دافئة'],
    i18n: {
      ar: { name: 'الفظ فارس', title: 'صديق الجليد', phrases: ['مرحباً بالأبطال!', 'أنياب متينة ♪', 'ابتسامة دافئة'] },
      en: { name: 'Faris Walrus', title: 'Glacier Buddy', phrases: ['Hello champions!', 'Sturdy tusks ♪', 'Warm smile'] },
      fr: { name: 'Morse Faris', title: 'Ami du Glacier', phrases: ['Salut les héros !', 'Défenses solides ♪', 'Sourire chaleureux'] },
    },
  },
  {
    id: 'qutbi',
    environment: 'ice_day',
    rank: 6,
    name: 'الأيل قطبي',
    title: 'نبيل القمم البيضاء',
    requiredCoins: 120,
    accentColor: '#6EE7B7',
    soundStyle: 'chime',
    phrases: ['قرون متلألئة!', 'شموخ وهدوء', 'خطوة نبيلة ♪'],
    i18n: {
      ar: { name: 'الأيل قطبي', title: 'نبيل القمم البيضاء', phrases: ['قرون متلألئة!', 'شموخ وهدوء', 'خطوة نبيلة ♪'] },
      en: { name: 'Qutbi Stag', title: 'Noble of White Peaks', phrases: ['Sparkling antlers!', 'Calm grace', 'Noble stride ♪'] },
      fr: { name: 'Cerf Qutbi', title: 'Noble des Cimes', phrases: ['Bois étincelants !', 'Grâce paisible', 'Pas noble ♪'] },
    },
  },
  {
    id: 'husky_rahal',
    environment: 'ice_day',
    rank: 7,
    name: 'الهاسكي رحال',
    title: 'عدّاء الجليد الوفي',
    requiredCoins: 155,
    accentColor: '#FCA5A5',
    soundStyle: 'shimmer',
    phrases: ['هيا ننطلق بسرعة!', 'طريقنا أبيض نقي ♪', 'وفاء ونشاط!'],
    i18n: {
      ar: { name: 'الهاسكي رحال', title: 'عدّاء الجليد الوفي', phrases: ['هيا ننطلق بسرعة!', 'طريقنا أبيض نقي ♪', 'وفاء ونشاط!'] },
      en: { name: 'Rahal Husky', title: 'Loyal Ice Runner', phrases: ["Let's dash fast!", 'Pure white trail ♪', 'Loyal energy!'] },
      fr: { name: 'Husky Rahal', title: 'Coureur Fidèle', phrases: ['Fonçons vite !', 'Piste blanche ♪', 'Fidèle énergie !'] },
    },
  },
  {
    id: 'balloor',
    environment: 'ice_day',
    rank: 8,
    name: 'البجعة بلور',
    title: 'أجنحة النور',
    requiredCoins: 200,
    accentColor: '#A5B4FC',
    soundStyle: 'bloom',
    phrases: ['تحليق مشرق!', 'ريش من نور', 'مقام رفيع ♪'],
    i18n: {
      ar: { name: 'البجعة بلور', title: 'أجنحة النور', phrases: ['تحليق مشرق!', 'ريش من نور', 'مقام رفيع ♪'] },
      en: { name: 'Balloor Swan', title: 'Wings of Light', phrases: ['Radiant flight!', 'Feathers of light', 'High honor ♪'] },
      fr: { name: 'Cygne Balloor', title: 'Ailes de Lumière', phrases: ['Vol radieux !', 'Plumes de lumière', 'Haut rang ♪'] },
    },
  },
  {
    id: 'ermine_loaloa',
    environment: 'ice_day',
    rank: 9,
    name: 'القاقم لؤلؤة',
    title: 'رشاقة اللؤلؤ',
    requiredCoins: 250,
    accentColor: '#5EEAD4',
    soundStyle: 'shimmer',
    phrases: ['رشاقة كاللؤلؤ!', 'خطوة سريعة ♥', 'بريق الصباح'],
    i18n: {
      ar: { name: 'القاقم لؤلؤة', title: 'رشاقة اللؤلؤ', phrases: ['رشاقة كاللؤلؤ!', 'خطوة سريعة ♥', 'بريق الصباح'] },
      en: { name: 'Loaloa Ermine', title: 'Pearl Agility', phrases: ['Graceful as pearl!', 'Quick step ♥', 'Morning sparkle'] },
      fr: { name: 'Hermine Loaloa', title: 'Grâce Nacrée', phrases: ['Agile comme une perle !', 'Pas vif ♥', 'Éclat du matin'] },
    },
  },
  {
    id: 'polar_king',
    environment: 'ice_day',
    rank: 10,
    name: 'الدب تاج الجليد',
    title: 'ملك الجليد النهاري',
    requiredCoins: 320,
    accentColor: '#FDE047',
    soundStyle: 'bloom',
    phrases: ['تاج الجليد لك!', 'عظمة وهدوء ملكي', 'أنت الفائز في القطب!'],
    i18n: {
      ar: { name: 'الدب تاج الجليد', title: 'ملك الجليد النهاري', phrases: ['تاج الجليد لك!', 'عظمة وهدوء ملكي', 'أنت الفائز في القطب!'] },
      en: { name: 'Ice Crown Bear', title: 'King of Ice Day', phrases: ['The Ice Crown is yours!', 'Royal calm', 'Champion of the North!'] },
      fr: { name: 'Ours Couronne', title: 'Roi de Glace Jour', phrases: ['La couronne est à vous !', 'Calme royal', 'Champion polaire !'] },
    },
  },
  {
    id: 'puffin_bareq',
    environment: 'ice_day',
    rank: 11,
    name: 'البافن بارق',
    title: 'ملاح الشواطئ',
    requiredCoins: 400,
    accentColor: '#FB923C',
    soundStyle: 'chirp',
    phrases: ['انطلاقة بحرية!', 'نظارات الصقيع جاهزة ♪', 'أفق مشرق!'],
    i18n: {
      ar: { name: 'البافن بارق', title: 'ملاح الشواطئ', phrases: ['انطلاقة بحرية!', 'نظارات الصقيع جاهزة ♪', 'أفق مشرق!'] },
      en: { name: 'Bareq Puffin', title: 'Shore Navigator', phrases: ['Sea breeze takeoff!', 'Frost goggles ready ♪', 'Bright horizon!'] },
      fr: { name: 'Macareux Bareq', title: 'Marin des Côtes', phrases: ['Envol marin !', 'Lunettes prêtes ♪', 'Horizon clair !'] },
    },
  },
  {
    id: 'lynx_wameed',
    environment: 'ice_day',
    rank: 12,
    name: 'الوشق وميض',
    title: 'حارس البلورات',
    requiredCoins: 490,
    accentColor: '#67E8F9',
    soundStyle: 'shimmer',
    phrases: ['نظرة حادة كالبلور!', 'قفزة واثقة ♪', 'سيد الممرات الثلجية'],
    i18n: {
      ar: { name: 'الوشق وميض', title: 'حارس البلورات', phrases: ['نظرة حادة كالبلور!', 'قفزة واثقة ♪', 'سيد الممرات الثلجية'] },
      en: { name: 'Wameed Lynx', title: 'Crystal Watcher', phrases: ['Crystal-sharp gaze!', 'Confident leap ♪', 'Snow trail master'] },
      fr: { name: 'Lynx Wameed', title: 'Veilleur Cristal', phrases: ['Regard cristallin !', 'Bond sûr ♪', 'Maître des sentiers'] },
    },
  },
  {
    id: 'otter_murjan',
    environment: 'ice_day',
    rank: 13,
    name: 'القضاعة مرجان',
    title: 'جامع الدرر',
    requiredCoins: 590,
    accentColor: '#FDE68A',
    soundStyle: 'chime',
    phrases: ['جوهرة ثلجية لك!', 'لعب ومرح في البحيرة ♪', 'كنوز الجليد!'],
    i18n: {
      ar: { name: 'القضاعة مرجان', title: 'جامع الدرر', phrases: ['جوهرة ثلجية لك!', 'لعب ومرح في البحيرة ♪', 'كنوز الجليد!'] },
      en: { name: 'Murjan Otter', title: 'Pearl Collector', phrases: ['A frost gem for you!', 'Lagoon fun ♪', 'Treasures of ice!'] },
      fr: { name: 'Loutre Murjan', title: 'Chercheur de Perles', phrases: ['Une gemme pour vous !', 'Joie du lagon ♪', 'Trésors glacés !'] },
    },
  },
  {
    id: 'narwhal_safi',
    environment: 'ice_day',
    rank: 14,
    name: 'الحوت صافي',
    title: 'قرن النور القطبي',
    requiredCoins: 700,
    accentColor: '#FDE047',
    soundStyle: 'bloom',
    phrases: ['قرن ذهبي متلألئ!', 'سباحة بين الجليد ♪', 'سحر المحيط القطبي'],
    i18n: {
      ar: { name: 'الحوت صافي', title: 'قرن النور القطبي', phrases: ['قرن ذهبي متلألئ!', 'سباحة بين الجليد ♪', 'سحر المحيط القطبي'] },
      en: { name: 'Safi Narwhal', title: 'Golden Horn', phrases: ['Gleaming golden tusk!', 'Gliding through ice ♪', 'Arctic sea magic'] },
      fr: { name: 'Narval Safi', title: 'Corne Dorée', phrases: ['Corne dorée brillante !', 'Glisse marine ♪', 'Magie arctique'] },
    },
  },
  {
    id: 'moose_raed',
    environment: 'ice_day',
    rank: 15,
    name: 'الموظ رعد',
    title: 'عميد الغابات البيضاء',
    requiredCoins: 820,
    accentColor: '#34D399',
    soundStyle: 'rustle',
    phrases: ['ثبات الجبال!', 'قرون مهيبة ♪', 'حارس الأشجار الثلجية'],
    i18n: {
      ar: { name: 'الموظ رعد', title: 'عميد الغابات البيضاء', phrases: ['ثبات الجبال!', 'قرون مهيبة ♪', 'حارس الأشجار الثلجية'] },
      en: { name: 'Raed Moose', title: 'Elder of White Woods', phrases: ['Mountain poise!', 'Majestic antlers ♪', 'Snow pine guardian'] },
      fr: { name: 'Élan Raed', title: 'Doyen des Bois Blancs', phrases: ['Force sereine !', 'Bois majestueux ♪', 'Gardien des sapins'] },
    },
  },
  {
    id: 'yeti_jawwad',
    environment: 'ice_day',
    rank: 16,
    name: 'جواد الجليدي',
    title: 'أسطورة القمم المشرقة',
    requiredCoins: 960,
    accentColor: '#7DD3FC',
    soundStyle: 'bloom',
    phrases: ['أسطورة النهار القطبي!', 'دفء في قلب الجليد ♥', 'قوة ووداعة لا تُقهر!'],
    i18n: {
      ar: { name: 'جواد الجليدي', title: 'أسطورة القمم المشرقة', phrases: ['أسطورة النهار القطبي!', 'دفء في قلب الجليد ♥', 'قوة ووداعة لا تُقهر!'] },
      en: { name: 'Jawwad Frost Titan', title: 'Legend of Bright Peaks', phrases: ['Polar Day Legend!', 'Kind heart in frost ♥', 'Gentle snowy might!'] },
      fr: { name: 'Géant Jawwad', title: 'Légende des Cimes', phrases: ['Légende polaire !', 'Cœur chaleureux ♥', 'Force paisible !'] },
    },
  },
];

export const ICE_NIGHT_CHARACTERS: HeroCharacterDef[] = [
  {
    id: 'qamar',
    environment: 'ice_night',
    rank: 1,
    name: 'البافن قمر',
    title: 'مستكشف النجوم',
    requiredCoins: 0,
    accentColor: '#7DD3FC',
    soundStyle: 'chirp',
    phrases: ['ضوء القمر يرافقنا!', 'قفزة ليلية ♪', 'سكون رائع!'],
    i18n: {
      ar: { name: 'البافن قمر', title: 'مستكشف النجوم', phrases: ['ضوء القمر يرافقنا!', 'قفزة ليلية ♪', 'سكون رائع!'] },
      en: { name: 'Qamar Puffin', title: 'Starlight Scout', phrases: ['Moonlight guides us!', 'Night hop ♪', 'Peaceful sky!'] },
      fr: { name: 'Macareux Qamar', title: 'Éclaireur Étoilé', phrases: ['La lune nous guide !', 'Bond nocturne ♪', 'Ciel paisible !'] },
    },
  },
  {
    id: 'shihab',
    environment: 'ice_night',
    rank: 2,
    name: 'الأرنب شهاب',
    title: 'عدّاء السكون الليلي',
    requiredCoins: 25,
    accentColor: '#BAE6FD',
    soundStyle: 'shimmer',
    phrases: ['سرعة النجوم!', 'خطوة خفيفة ♪', 'ثلج تحت القمر'],
    i18n: {
      ar: { name: 'الأرنب شهاب', title: 'عدّاء السكون الليلي', phrases: ['سرعة النجوم!', 'خطوة خفيفة ♪', 'ثلج تحت القمر'] },
      en: { name: 'Shihab Hare', title: 'Nightfall Runner', phrases: ['Starlight speed!', 'Light step ♪', 'Moonlit snow'] },
      fr: { name: 'Lièvre Shihab', title: 'Coureur Nocturne', phrases: ['Vitesse stellaire !', 'Pas léger ♪', 'Neige lunaire'] },
    },
  },
  {
    id: 'seal_ghaym',
    environment: 'ice_night',
    rank: 3,
    name: 'الفقمة غيم',
    title: 'عاشقة النجوم',
    requiredCoins: 45,
    accentColor: '#C7D2FE',
    soundStyle: 'chime',
    phrases: ['سباحة تحت الشفق!', 'نقاط مضيئة ♪', 'هدوء البحر الليلي'],
    i18n: {
      ar: { name: 'الفقمة غيم', title: 'عاشقة النجوم', phrases: ['سباحة تحت الشفق!', 'نقاط مضيئة ♪', 'هدوء البحر الليلي'] },
      en: { name: 'Ghaym Star Seal', title: 'Stargazer Swimmer', phrases: ['Swim under aurora!', 'Starlight spots ♪', 'Calm night waters'] },
      fr: { name: 'Phoque Ghaym', title: 'Rêveuse Étoilée', phrases: ['Nage sous l’aurore !', 'Taches célestes ♪', 'Eaux nocturnes'] },
    },
  },
  {
    id: 'fajr',
    environment: 'ice_night',
    rank: 4,
    name: 'البومة فجر',
    title: 'حارسة الليل القطبي',
    requiredCoins: 65,
    accentColor: '#A5B4FC',
    soundStyle: 'rustle',
    phrases: ['رؤية ليلية صافية', 'همس القطب ♥', 'أضواء الشفق تلمع'],
    i18n: {
      ar: { name: 'البومة فجر', title: 'حارسة الليل القطبي', phrases: ['رؤية ليلية صافية', 'همس القطب ♥', 'أضواء الشفق تلمع'] },
      en: { name: 'Fajr Owl', title: 'Polar Night Watcher', phrases: ['Clear night sight', 'Arctic whisper ♥', 'Aurora shines'] },
      fr: { name: 'Chouette Fajr', title: 'Gardienne Polaire', phrases: ['Vue nocturne claire', 'Murmure arctique ♥', "L'aurore brille"] },
    },
  },
  {
    id: 'lemming_qabas',
    environment: 'ice_night',
    rank: 5,
    name: 'اللاموس قبس',
    title: 'حامل المصباح',
    requiredCoins: 90,
    accentColor: '#FDE047',
    soundStyle: 'chirp',
    phrases: ['نور صغير ينير الدرب!', 'فانوس النجوم ♪', 'دفء وسط الظلام'],
    i18n: {
      ar: { name: 'اللاموس قبس', title: 'حامل المصباح', phrases: ['نور صغير ينير الدرب!', 'فانوس النجوم ♪', 'دفء وسط الظلام'] },
      en: { name: 'Qabas Lemming', title: 'Lantern Bearer', phrases: ['A tiny glow guides us!', 'Starlight lantern ♪', 'Cozy light at night'] },
      fr: { name: 'Lemming Qabas', title: 'Porteur de Lanterne', phrases: ['Une lueur nous guide !', 'Lanterne céleste ♪', 'Douce clarté'] },
    },
  },
  {
    id: 'hilal',
    environment: 'ice_night',
    rank: 6,
    name: 'الذئب هلال',
    title: 'نبيل الشفق',
    requiredCoins: 120,
    accentColor: '#67E8F9',
    soundStyle: 'shimmer',
    phrases: ['عواء هادئ تحت القمر', 'فراء من فضة!', 'حضور مهيب ♪'],
    i18n: {
      ar: { name: 'الذئب هلال', title: 'نبيل الشفق', phrases: ['عواء هادئ تحت القمر', 'فراء من فضة!', 'حضور مهيب ♪'] },
      en: { name: 'Hilal Wolf', title: 'Aurora Noble', phrases: ['Gentle moon howl', 'Silver coat!', 'Majestic presence ♪'] },
      fr: { name: 'Loup Hilal', title: 'Noble des Aurores', phrases: ['Doux hurlement lunaire', 'Pelage argenté !', 'Présence noble ♪'] },
    },
  },
  {
    id: 'fox_sadeem',
    environment: 'ice_night',
    rank: 7,
    name: 'الثعلب سديم',
    title: 'ساحر المجرات',
    requiredCoins: 155,
    accentColor: '#C084FC',
    soundStyle: 'shimmer',
    phrases: ['ذيل متوهج بالسديم!', 'سرعة البرق الليلي ♪', 'أضواء الكون معنا'],
    i18n: {
      ar: { name: 'الثعلب سديم', title: 'ساحر المجرات', phrases: ['ذيل متوهج بالسديم!', 'سرعة البرق الليلي ♪', 'أضواء الكون معنا'] },
      en: { name: 'Sadeem Nebula Fox', title: 'Galaxy Trickster', phrases: ['Nebula-glowing tail!', 'Night dash ♪', 'Cosmos lights our path'] },
      fr: { name: 'Renard Sadeem', title: 'Esprit des Nébuleuses', phrases: ['Queue étoilée !', 'Élan nocturne ♪', 'Lueur cosmique'] },
    },
  },
  {
    id: 'shafaq',
    environment: 'ice_night',
    rank: 8,
    name: 'الصقر شفق',
    title: 'أجنحة الأضواء',
    requiredCoins: 200,
    accentColor: '#6EE7B7',
    soundStyle: 'bloom',
    phrases: ['تحليق بين النجوم!', 'سرعة الشفق', 'مقام رفيع ♪'],
    i18n: {
      ar: { name: 'الصقر شفق', title: 'أجنحة الأضواء', phrases: ['تحليق بين النجوم!', 'سرعة الشفق', 'مقام رفيع ♪'] },
      en: { name: 'Shafaq Falcon', title: 'Wings of Aurora', phrases: ['Soaring through stars!', 'Aurora swiftness', 'High prestige ♪'] },
      fr: { name: 'Faucon Shafaq', title: 'Ailes Boréales', phrases: ['Vol parmi les étoiles !', 'Élan boréal', 'Haut prestige ♪'] },
    },
  },
  {
    id: 'ram_suhaili',
    environment: 'ice_night',
    rank: 9,
    name: 'الكبش سهيلي',
    title: 'حارس قمم القمر',
    requiredCoins: 250,
    accentColor: '#38BDF8',
    soundStyle: 'rustle',
    phrases: ['قرون من فضة صلبة!', 'ثبات فوق القمم ♪', 'صديق ليالي الشتاء'],
    i18n: {
      ar: { name: 'الكبش سهيلي', title: 'حارس قمم القمر', phrases: ['قرون من فضة صلبة!', 'ثبات فوق القمم ♪', 'صديق ليالي الشتاء'] },
      en: { name: 'Suhaili Arctic Ram', title: 'Moon Peak Guard', phrases: ['Silver-curved horns!', 'Steady on peaks ♪', 'Winter night friend'] },
      fr: { name: 'Bélier Suhaili', title: 'Garde des Sommets', phrases: ['Cornes d’argent !', 'Ferme sur les cimes ♪', 'Ami de l’hiver'] },
    },
  },
  {
    id: 'layth',
    environment: 'ice_night',
    rank: 10,
    name: 'النمر الثلجي ليث',
    title: 'ملك الليل القطبي',
    requiredCoins: 320,
    accentColor: '#FDE047',
    soundStyle: 'bloom',
    phrases: ['تاج الليل القطبي لك!', 'هيبة القمم الليلية', 'أنت الفائز في ليل القطب!'],
    i18n: {
      ar: { name: 'النمر الثلجي ليث', title: 'ملك الليل القطبي', phrases: ['تاج الليل القطبي لك!', 'هيبة القمم الليلية', 'أنت الفائز في ليل القطب!'] },
      en: { name: 'Layth Leopard', title: 'King of Polar Night', phrases: ['Polar Night Crown is yours!', 'Night peak majesty', 'Master of Polar Night!'] },
      fr: { name: 'Léopard Layth', title: 'Roi Nuit Polaire', phrases: ['La couronne nocturne est vôtre !', 'Majesté des cimes', 'Maître de la nuit !'] },
    },
  },
  {
    id: 'marten_shurooq',
    environment: 'ice_night',
    rank: 11,
    name: 'السمور شروق',
    title: 'شبح الغابة المضيئة',
    requiredCoins: 400,
    accentColor: '#6EE7B7',
    soundStyle: 'shimmer',
    phrases: ['بريق قبل الفجر!', 'خفة بين الصنوبر ♪', 'أضواء هادئة'],
    i18n: {
      ar: { name: 'السمور شروق', title: 'شبح الغابة المضيئة', phrases: ['بريق قبل الفجر!', 'خفة بين الصنوبر ♪', 'أضواء هادئة'] },
      en: { name: 'Shurooq Marten', title: 'Dawn Glow Spirit', phrases: ['Shimmer before dawn!', 'Swift among pines ♪', 'Calm night glow'] },
      fr: { name: 'Martre Shurooq', title: 'Esprit de l’Aube', phrases: ['Éclat avant l’aube !', 'Agile sous les pins ♪', 'Lueur douce'] },
    },
  },
  {
    id: 'whale_noor',
    environment: 'ice_night',
    rank: 12,
    name: 'البيلوغا نور',
    title: 'نجمة البحار القطبية',
    requiredCoins: 490,
    accentColor: '#E0F2FE',
    soundStyle: 'chime',
    phrases: ['أنغام البحر العميق!', 'نجوم على موج هادئ ♪', 'صفاء لا ينتهي'],
    i18n: {
      ar: { name: 'البيلوغا نور', title: 'نجمة البحار القطبية', phrases: ['أنغام البحر العميق!', 'نجوم على موج هادئ ♪', 'صفاء لا ينتهي'] },
      en: { name: 'Noor Beluga', title: 'Polar Sea Star', phrases: ['Deep sea melody!', 'Stars on calm waves ♪', 'Endless clarity'] },
      fr: { name: 'Béluga Noor', title: 'Étoile des Mers', phrases: ['Mélodie marine !', 'Étoiles sur l’eau ♪', 'Clarté infinie'] },
    },
  },
  {
    id: 'bear_naseem',
    environment: 'ice_night',
    rank: 13,
    name: 'الدب نسيم',
    title: 'فلكي القطب',
    requiredCoins: 590,
    accentColor: '#818CF8',
    soundStyle: 'rustle',
    phrases: ['نراقب النجوم معاً!', 'وشاح الفلك السماوي ♪', 'ليلة سعيدة ومربحة'],
    i18n: {
      ar: { name: 'الدب نسيم', title: 'فلكي القطب', phrases: ['نراقب النجوم معاً!', 'وشاح الفلك السماوي ♪', 'ليلة سعيدة ومربحة'] },
      en: { name: 'Naseem Star Bear', title: 'Polar Astronomer', phrases: ['Stargazing together!', 'Celestial scarf ♪', 'Bright lucky night'] },
      fr: { name: 'Ours Naseem', title: 'Astronome Polaire', phrases: ['Observons les étoiles !', 'Écharpe céleste ♪', 'Nuit prospère'] },
    },
  },
  {
    id: 'stag_majd',
    environment: 'ice_night',
    rank: 14,
    name: 'الأيل مجد',
    title: 'أجمل قرون الشفق',
    requiredCoins: 700,
    accentColor: '#34D399',
    soundStyle: 'bloom',
    phrases: ['قرون تنبض بالشفق!', 'وقار وجمال ليلي ♪', 'رفيق النخبة'],
    i18n: {
      ar: { name: 'الأيل مجد', title: 'أجمل قرون الشفق', phrases: ['قرون تنبض بالشفق!', 'وقار وجمال ليلي ♪', 'رفيق النخبة'] },
      en: { name: 'Majd Aurora Stag', title: 'Aurora Antler Lord', phrases: ['Antlers glow with aurora!', 'Midnight grace ♪', 'Elite companion'] },
      fr: { name: 'Cerf Majd', title: 'Seigneur Boréal', phrases: ['Bois d’aurore brillants !', 'Grâce nocturne ♪', 'Compagnon d’élite'] },
    },
  },
  {
    id: 'griffin_zomorrod',
    environment: 'ice_night',
    rank: 15,
    name: 'زمرد القطبي',
    title: 'عقاب السماء الليلية',
    requiredCoins: 820,
    accentColor: '#2DD4BF',
    soundStyle: 'bloom',
    phrases: ['أجنحة من زمرد السماء!', 'تحليق فوق الغيوم ♪', 'نجم ساطع!'],
    i18n: {
      ar: { name: 'زمرد القطبي', title: 'عقاب السماء الليلية', phrases: ['أجنحة من زمرد السماء!', 'تحليق فوق الغيوم ♪', 'نجم ساطع!'] },
      en: { name: 'Zomorrod Griffin', title: 'Night Sky Griffin', phrases: ['Wings of sky emerald!', 'Soar above clouds ♪', 'Shining star!'] },
      fr: { name: 'Griffon Zomorrod', title: 'Aigle Céleste', phrases: ['Ailes d’émeraude !', 'Vol sur les nuages ♪', 'Étoile vive !'] },
    },
  },
  {
    id: 'dragon_almas',
    environment: 'ice_night',
    rank: 16,
    name: 'التنين ألماس',
    title: 'أسطورة الشفق السماوي',
    requiredCoins: 960,
    accentColor: '#67E8F9',
    soundStyle: 'bloom',
    phrases: ['نَفَس من نور الألماس!', 'حامي مجرة القطب ♥', 'أعلى مراتب الفخامة!'],
    i18n: {
      ar: { name: 'التنين ألماس', title: 'أسطورة الشفق السماوي', phrases: ['نَفَس من نور الألماس!', 'حامي مجرة القطب ♥', 'أعلى مراتب الفخامة!'] },
      en: { name: 'Almas Aurora Dragon', title: 'Celestial Frost Myth', phrases: ['Breath of diamond light!', 'Polar galaxy guardian ♥', 'Supreme prestige!'] },
      fr: { name: 'Dragon Almas', title: 'Mythe de l’Aurore', phrases: ['Souffle de diamant !', 'Gardien galactique ♥', 'Prestige suprême !'] },
    },
  },
];

export const DESERT_DAY_CHARACTERS: HeroCharacterDef[] = [
  {
    id: 'samar',
    environment: 'desert_day',
    rank: 1,
    name: 'الجمل سمر',
    title: 'مستكشف الرمال',
    requiredCoins: 0,
    accentColor: '#FBBF24',
    soundStyle: 'chirp',
    phrases: ['هيا نجمع قطع النهار!', 'خطوة هادئة ♪', 'رحلة سعيدة!'],
    i18n: {
      ar: { name: 'الجمل سمر', title: 'مستكشف الرمال', phrases: ['هيا نجمع قطع النهار!', 'خطوة هادئة ♪', 'رحلة سعيدة!'] },
      en: { name: 'Samar Camel', title: 'Dune Explorer', phrases: ["Let's catch sunlit coins!", 'Steady stride ♪', 'Happy journey!'] },
      fr: { name: 'Chameau Samar', title: 'Explorateur des Dunes', phrases: ['Attrapons les pièces !', 'Pas tranquille ♪', 'Bon voyage !'] },
    },
  },
  {
    id: 'ramli',
    environment: 'desert_day',
    rank: 2,
    name: 'الثعلب رملي',
    title: 'حارس الكثبان',
    requiredCoins: 25,
    accentColor: '#FDE68A',
    soundStyle: 'shimmer',
    phrases: ['أهلاً برفيقي!', 'رؤية ثاقبة ♥', 'رشاقة الكثبان!'],
    i18n: {
      ar: { name: 'الثعلب رملي', title: 'حارس الكثبان', phrases: ['أهلاً برفيقي!', 'رؤية ثاقبة ♥', 'رشاقة الكثبان!'] },
      en: { name: 'Ramli Fennec', title: 'Dune Guardian', phrases: ['Hello friend!', 'Keen sight ♥', 'Dune agility!'] },
      fr: { name: 'Fennec Ramli', title: 'Gardien des Dunes', phrases: ['Salut ami !', 'Regard vif ♥', 'Agilité dorée !'] },
    },
  },
  {
    id: 'jerboa_qafiz',
    environment: 'desert_day',
    rank: 3,
    name: 'اليربوع قافز',
    title: 'بهلوان الكثبان',
    requiredCoins: 45,
    accentColor: '#FCD34D',
    soundStyle: 'chirp',
    phrases: ['قفزة ذهبية عالية!', 'خفة وظرافة ♪', 'رمال الشمس دافئة'],
    i18n: {
      ar: { name: 'اليربوع قافز', title: 'بهلوان الكثبان', phrases: ['قفزة ذهبية عالية!', 'خفة وظرافة ♪', 'رمال الشمس دافئة'] },
      en: { name: 'Qafiz Jerboa', title: 'Dune Acrobat', phrases: ['High golden hop!', 'Quick & cute ♪', 'Warm sunny sands'] },
      fr: { name: 'Gerboise Qafiz', title: 'Acrobate des Dunes', phrases: ['Grand bond doré !', 'Vif et mignon ♪', 'Sable ensoleillé'] },
    },
  },
  {
    id: 'suhail',
    environment: 'desert_day',
    rank: 4,
    name: 'البومة سهيل',
    title: 'حكيم الواحة',
    requiredCoins: 65,
    accentColor: '#A5B4FC',
    soundStyle: 'rustle',
    phrases: ['حكمة وهدوء', 'شمس دافئة ♪', 'تأمل عميق'],
    i18n: {
      ar: { name: 'البومة سهيل', title: 'حكيم الواحة', phrases: ['حكمة وهدوء', 'شمس دافئة ♪', 'تأمل عميق'] },
      en: { name: 'Suhail Owl', title: 'Oasis Sage', phrases: ['Calm wisdom', 'Warm sunshine ♪', 'Quiet reflection'] },
      fr: { name: 'Hibou Suhail', title: "Sage de l'Oasis", phrases: ['Sagesse calme', 'Soleil doux ♪', 'Douce réflexion'] },
    },
  },
  {
    id: 'meerkat_rashid',
    environment: 'desert_day',
    rank: 5,
    name: 'السرقاط راشد',
    title: 'كشاف الواحة',
    requiredCoins: 90,
    accentColor: '#FB7185',
    soundStyle: 'chirp',
    phrases: ['الطريق آمن ومليء بالذهب!', 'يقظة دائمة ♪', 'ابتسامة الصحراء'],
    i18n: {
      ar: { name: 'السرقاط راشد', title: 'كشاف الواحة', phrases: ['الطريق آمن ومليء بالذهب!', 'يقظة دائمة ♪', 'ابتسامة الصحراء'] },
      en: { name: 'Rashid Meerkat', title: 'Oasis Scout', phrases: ['Clear trail full of gold!', 'Always alert ♪', 'Desert smile'] },
      fr: { name: 'Suricate Rashid', title: "Éclaireur d'Oasis", phrases: ['Piste pleine d’or !', 'Toujours alerte ♪', 'Sourire du désert'] },
    },
  },
  {
    id: 'reem',
    environment: 'desert_day',
    rank: 6,
    name: 'الغزال ريم',
    title: 'أمير الصحراء',
    requiredCoins: 120,
    accentColor: '#34D399',
    soundStyle: 'chime',
    phrases: ['رشاقة الصحراء!', 'نور الضحى', 'قفزة نبيلة ♪'],
    i18n: {
      ar: { name: 'الغزال ريم', title: 'أمير الصحراء', phrases: ['رشاقة الصحراء!', 'نور الضحى', 'قفزة نبيلة ♪'] },
      en: { name: 'Reem Gazelle', title: 'Desert Prince', phrases: ['Desert grace!', 'Sunlit poise', 'Noble leap ♪'] },
      fr: { name: 'Gazelle Reem', title: 'Prince du Désert', phrases: ['Grâce du désert !', 'Éclat doré', 'Bond noble ♪'] },
    },
  },
  {
    id: 'turtle_dana',
    environment: 'desert_day',
    rank: 7,
    name: 'السلحفاة دانة',
    title: 'درع الواحة الذهبي',
    requiredCoins: 155,
    accentColor: '#84CC16',
    soundStyle: 'chime',
    phrases: ['درعي يحفظ كنوزنا!', 'مياه الواحة عذبة ♪', 'هدوء وثبات'],
    i18n: {
      ar: { name: 'السلحفاة دانة', title: 'درع الواحة الذهبي', phrases: ['درعي يحفظ كنوزنا!', 'مياه الواحة عذبة ♪', 'هدوء وثبات'] },
      en: { name: 'Dana Tortoise', title: 'Golden Oasis Shell', phrases: ['My shell guards treasure!', 'Fresh oasis water ♪', 'Calm & steady'] },
      fr: { name: 'Tortue Dana', title: 'Carapace Dorée', phrases: ['Ma carapace protège l’or !', 'Eau fraîche ♪', 'Calme et sûre'] },
    },
  },
  {
    id: 'sidra',
    environment: 'desert_day',
    rank: 8,
    name: 'العنقاء سدرة',
    title: 'طائر النور الذهبي',
    requiredCoins: 200,
    accentColor: '#FB923C',
    soundStyle: 'bloom',
    phrases: ['نور متجدد!', 'أجنحة السلام', 'مقام رفيع ♪'],
    i18n: {
      ar: { name: 'العنقاء سدرة', title: 'طائر النور الذهبي', phrases: ['نور متجدد!', 'أجنحة السلام', 'مقام رفيع ♪'] },
      en: { name: 'Sidra Phoenix', title: 'Golden Light Bird', phrases: ['Renewed light!', 'Wings of peace', 'High honor ♪'] },
      fr: { name: 'Phénix Sidra', title: 'Oiseau de Lumière', phrases: ['Lumière vive !', 'Ailes de paix', 'Haut prestige ♪'] },
    },
  },
  {
    id: 'ibex_wael',
    environment: 'desert_day',
    rank: 9,
    name: 'الوعل وائل',
    title: 'سيد الجبال الحمر',
    requiredCoins: 250,
    accentColor: '#2DD4BF',
    soundStyle: 'rustle',
    phrases: ['قمم الرمال لا تخيفنا!', 'قرون شامخة ♪', 'شجاعة النهار'],
    i18n: {
      ar: { name: 'الوعل وائل', title: 'سيد الجبال الحمر', phrases: ['قمم الرمال لا تخيفنا!', 'قرون شامخة ♪', 'شجاعة النهار'] },
      en: { name: 'Wael Ibex', title: 'Red Cliff Lord', phrases: ['High cliffs are easy!', 'Proud curved horns ♪', 'Daylight courage'] },
      fr: { name: 'Bouquetin Wael', title: 'Seigneur des Roches', phrases: ['Nul sommet ne nous arrête !', 'Cornes fières ♪', 'Courage doré'] },
    },
  },
  {
    id: 'taj',
    environment: 'desert_day',
    rank: 10,
    name: 'الأسد تاج',
    title: 'سيد الصحراء النهارية',
    requiredCoins: 320,
    accentColor: '#FCD34D',
    soundStyle: 'bloom',
    phrases: ['تاج الصحراء لك!', 'هيبة وهدوء ملكي', 'أنت الفائز في النهار!'],
    i18n: {
      ar: { name: 'الأسد تاج', title: 'سيد الصحراء النهارية', phrases: ['تاج الصحراء لك!', 'هيبة وهدوء ملكي', 'أنت الفائز في النهار!'] },
      en: { name: 'Taj Lion', title: 'Lord of Desert Day', phrases: ['Sunlit Crown is yours!', 'Royal poise', 'Champion of Desert Day!'] },
      fr: { name: 'Lion Taj', title: 'Roi du Désert Jour', phrases: ['La couronne est vôtre !', 'Calme royal', 'Champion du Jour !'] },
    },
  },
  {
    id: 'hoopoe_basim',
    environment: 'desert_day',
    rank: 11,
    name: 'الهدهد باسم',
    title: 'رسول البشائر',
    requiredCoins: 400,
    accentColor: '#FDBA74',
    soundStyle: 'chirp',
    phrases: ['أبشّرك بكنوز قادمة!', 'تاج الريش الجميل ♪', 'رسول الواحة السعيد'],
    i18n: {
      ar: { name: 'الهدهد باسم', title: 'رسول البشائر', phrases: ['أبشّرك بكنوز قادمة!', 'تاج الريش الجميل ♪', 'رسول الواحة السعيد'] },
      en: { name: 'Basim Hoopoe', title: 'Herald of Good News', phrases: ['Treasure awaits ahead!', 'Feathered crown ♪', 'Happy oasis messenger'] },
      fr: { name: 'Huppe Basim', title: 'Messager Joyeux', phrases: ['Des trésors approchent !', 'Couronne de plumes ♪', 'Héraut de l’oasis'] },
    },
  },
  {
    id: 'hawk_saqr',
    environment: 'desert_day',
    rank: 12,
    name: 'الصقر ضياء',
    title: 'نسر الشمس الذهبية',
    requiredCoins: 490,
    accentColor: '#F59E0B',
    soundStyle: 'shimmer',
    phrases: ['انقضاض نحو الذهب!', 'بصر حاد كالشمس ♪', 'عزة السماء'],
    i18n: {
      ar: { name: 'الصقر ضياء', title: 'نسر الشمس الذهبية', phrases: ['انقضاض نحو الذهب!', 'بصر حاد كالشمس ♪', 'عزة السماء'] },
      en: { name: 'Diyaa Sun Falcon', title: 'Golden Sun Hawk', phrases: ['Swoop for gold!', 'Sun-sharp eyes ♪', 'Pride of the sky'] },
      fr: { name: 'Faucon Diyaa', title: 'Aigle du Soleil', phrases: ['Piqué vers l’or !', 'Regard solaire ♪', 'Fierté du ciel'] },
    },
  },
  {
    id: 'oryx_aseel',
    environment: 'desert_day',
    rank: 13,
    name: 'المها أصيل',
    title: 'درة الصحراء البيضاء',
    requiredCoins: 590,
    accentColor: '#FEF3C7',
    soundStyle: 'chime',
    phrases: ['أصالة الكثبان العربية!', 'أبيض ناصع كالنور ♪', 'توازن وجمال'],
    i18n: {
      ar: { name: 'المها أصيل', title: 'درة الصحراء البيضاء', phrases: ['أصالة الكثبان العربية!', 'أبيض ناصع كالنور ♪', 'توازن وجمال'] },
      en: { name: 'Aseel Sun Oryx', title: 'Pearl of the Dunes', phrases: ['Pure Arabian grace!', 'Bright as daylight ♪', 'Poise and beauty'] },
      fr: { name: 'Oryx Aseel', title: 'Perle des Dunes', phrases: ['Grâce arabe pure !', 'Blanc éclatant ♪', 'Équilibre et noblesse'] },
    },
  },
  {
    id: 'cheetah_barq',
    environment: 'desert_day',
    rank: 14,
    name: 'الفهد برق',
    title: 'أسرع عداء في الرمال',
    requiredCoins: 700,
    accentColor: '#FDE047',
    soundStyle: 'shimmer',
    phrases: ['سرعة خاطفة كالبرق!', 'ولا قطعة تفوتنا ♪', 'انطلاق ذهبي!'],
    i18n: {
      ar: { name: 'الفهد برق', title: 'أسرع عداء في الرمال', phrases: ['سرعة خاطفة كالبرق!', 'ولا قطعة تفوتنا ♪', 'انطلاق ذهبي!'] },
      en: { name: 'Barq Sun Cheetah', title: 'Fastest Sand Runner', phrases: ['Lightning speed!', 'Not a single coin missed ♪', 'Golden sprint!'] },
      fr: { name: 'Guépard Barq', title: 'Éclair du Désert', phrases: ['Rapide comme l’éclair !', 'Aucune pièce ratée ♪', 'Sprint doré !'] },
    },
  },
  {
    id: 'stallion_rih',
    environment: 'desert_day',
    rank: 15,
    name: 'الجواد ريح',
    title: 'أصيل الخيل العربية',
    requiredCoins: 820,
    accentColor: '#FB923C',
    soundStyle: 'bloom',
    phrases: ['عدوٌ أسرع من الريح!', 'كبرياء الأصالة ♪', 'رفيق الانتصارات'],
    i18n: {
      ar: { name: 'الجواد ريح', title: 'أصيل الخيل العربية', phrases: ['عدوٌ أسرع من الريح!', 'كبرياء الأصالة ♪', 'رفيق الانتصارات'] },
      en: { name: 'Rih Arabian Stallion', title: 'Noble Desert Steed', phrases: ['Swifter than wind!', 'Noble spirit ♪', 'Companion of triumph'] },
      fr: { name: 'Étalon Rih', title: 'Pur-Sang du Désert', phrases: ['Plus vif que le vent !', 'Esprit noble ♪', 'Héros triomphant'] },
    },
  },
  {
    id: 'sphinx_shams',
    environment: 'desert_day',
    rank: 16,
    name: 'الحارس شمس',
    title: 'أسطورة الكنوز الشمسية',
    requiredCoins: 960,
    accentColor: '#FACC15',
    soundStyle: 'bloom',
    phrases: ['حارس الكنوز الأسطوري!', 'تاج الشمس الساطع ♥', 'أعلى أوسمة الصحراء!'],
    i18n: {
      ar: { name: 'الحارس شمس', title: 'أسطورة الكنوز الشمسية', phrases: ['حارس الكنوز الأسطوري!', 'تاج الشمس الساطع ♥', 'أعلى أوسمة الصحراء!'] },
      en: { name: 'Shams Sun Guardian', title: 'Solar Treasure Legend', phrases: ['Legendary vault keeper!', 'Radiant sun crown ♥', 'Supreme desert honor!'] },
      fr: { name: 'Gardien Shams', title: 'Légende Solaire', phrases: ['Gardien des trésors !', 'Couronne solaire ♥', 'Honneur suprême !'] },
    },
  },
];

export const DESERT_NIGHT_CHARACTERS: HeroCharacterDef[] = [
  {
    id: 'badr',
    environment: 'desert_night',
    rank: 1,
    name: 'اليربوع بدر',
    title: 'مستكشف القمر',
    requiredCoins: 0,
    accentColor: '#A5B4FC',
    soundStyle: 'chirp',
    phrases: ['قمر الواحة ينير طريقنا!', 'قفزة ليلية ♪', 'سكون النجوم!'],
    i18n: {
      ar: { name: 'اليربوع بدر', title: 'مستكشف القمر', phrases: ['قمر الواحة ينير طريقنا!', 'قفزة ليلية ♪', 'سكون النجوم!'] },
      en: { name: 'Badr Jerboa', title: 'Moonlight Scout', phrases: ['Oasis moon lights our way!', 'Night hop ♪', 'Starry calm!'] },
      fr: { name: 'Gerboise Badr', title: 'Éclaireur Lunaire', phrases: ['La lune guide nos pas !', 'Bond nocturne ♪', 'Douce nuit !'] },
    },
  },
  {
    id: 'najm',
    environment: 'desert_night',
    rank: 2,
    name: 'القنفذ نجم',
    title: 'حارس الكثبان الليلي',
    requiredCoins: 25,
    accentColor: '#7DD3FC',
    soundStyle: 'shimmer',
    phrases: ['بريق النجوم!', 'خطوة رشيقة ♪', 'رمال فضية باردة'],
    i18n: {
      ar: { name: 'القنفذ نجم', title: 'حارس الكثبان الليلي', phrases: ['بريق النجوم!', 'خطوة رشيقة ♪', 'رمال فضية باردة'] },
      en: { name: 'Najm Hedgehog', title: 'Night Dune Guard', phrases: ['Starlight gleam!', 'Nimble step ♪', 'Cool silver sands'] },
      fr: { name: 'Hérisson Najm', title: 'Gardien Nocturne', phrases: ['Éclat stellaire !', 'Pas agile ♪', 'Sable argenté'] },
    },
  },
  {
    id: 'fennec_kawkab',
    environment: 'desert_night',
    rank: 3,
    name: 'الفنك كوكب',
    title: 'سمير الليالي',
    requiredCoins: 45,
    accentColor: '#C4B5FD',
    soundStyle: 'shimmer',
    phrases: ['آذان تسمع همس النجوم!', 'رمال ناعمة باردة ♪', 'جولة تحت القمر'],
    i18n: {
      ar: { name: 'الفنك كوكب', title: 'سمير الليالي', phrases: ['آذان تسمع همس النجوم!', 'رمال ناعمة باردة ♪', 'جولة تحت القمر'] },
      en: { name: 'Kawkab Star Fennec', title: 'Night Companion', phrases: ['Ears hear starry whispers!', 'Cool silky sand ♪', 'Moonlight stroll'] },
      fr: { name: 'Fennec Kawkab', title: 'Compagnon de Nuit', phrases: ['Écoute les étoiles !', 'Sable frais ♪', 'Balade lunaire'] },
    },
  },
  {
    id: 'layla',
    environment: 'desert_night',
    rank: 4,
    name: 'البومة ليلى',
    title: 'حارسة السماء الليلية',
    requiredCoins: 65,
    accentColor: '#FDE68A',
    soundStyle: 'rustle',
    phrases: ['رؤية صافية تحت الهلال', 'همس الواحة ♥', 'سحر الليل يلمع'],
    i18n: {
      ar: { name: 'البومة ليلى', title: 'حارسة السماء الليلية', phrases: ['رؤية صافية تحت الهلال', 'همس الواحة ♥', 'سحر الليل يلمع'] },
      en: { name: 'Layla Night Owl', title: 'Starry Sky Watcher', phrases: ['Clear crescent sight', 'Oasis whisper ♥', 'Night magic shines'] },
      fr: { name: 'Chouette Layla', title: 'Veilleuse Étoilée', phrases: ['Vue claire sous la lune', 'Murmure oasis ♥', 'Magie nocturne'] },
    },
  },
  {
    id: 'cat_zafir',
    environment: 'desert_night',
    rank: 5,
    name: 'قط الرمال ظافر',
    title: 'صياد النجوم الصامت',
    requiredCoins: 90,
    accentColor: '#93C5FD',
    soundStyle: 'chirp',
    phrases: ['خطوات كالحرير على الرمل!', 'عيون تلمع بالليل ♪', 'قط الواحة الظريف'],
    i18n: {
      ar: { name: 'قط الرمال ظافر', title: 'صياد النجوم الصامت', phrases: ['خطوات كالحرير على الرمل!', 'عيون تلمع بالليل ♪', 'قط الواحة الظريف'] },
      en: { name: 'Zafir Sand Cat', title: 'Silent Star Prowler', phrases: ['Silky steps on sand!', 'Eyes gleam at night ♪', 'Charming oasis cat'] },
      fr: { name: 'Chat Zafir', title: 'Félin des Étoiles', phrases: ['Pas de velours !', 'Yeux brillants ♪', 'Adorable chat des sables'] },
    },
  },
  {
    id: 'maha',
    environment: 'desert_night',
    rank: 6,
    name: 'المها ميس',
    title: 'أميرة الكثبان القمرية',
    requiredCoins: 120,
    accentColor: '#6EE7B7',
    soundStyle: 'chime',
    phrases: ['شموخ تحت النجوم!', 'قرون فضية لامعة', 'خطوة راقية ♪'],
    i18n: {
      ar: { name: 'المها ميس', title: 'أميرة الكثبان القمرية', phrases: ['شموخ تحت النجوم!', 'قرون فضية لامعة', 'خطوة راقية ♪'] },
      en: { name: 'Maha Oryx', title: 'Moonlit Oryx', phrases: ['Grace beneath stars!', 'Silver horns gleam', 'Noble stride ♪'] },
      fr: { name: 'Oryx Maha', title: 'Princesse Lunaire', phrases: ['Grâce sous les étoiles !', 'Cornes argentées', 'Pas noble ♪'] },
    },
  },
  {
    id: 'hare_ghazal',
    environment: 'desert_night',
    rank: 7,
    name: 'الأرنب غيث',
    title: 'وميض السهول الليلية',
    requiredCoins: 155,
    accentColor: '#E0E7FF',
    soundStyle: 'shimmer',
    phrases: ['انطلاق خفيف نحو القمر!', 'أسرع من الظلال ♪', 'بركة الليل'],
    i18n: {
      ar: { name: 'الأرنب غيث', title: 'وميض السهول الليلية', phrases: ['انطلاق خفيف نحو القمر!', 'أسرع من الظلال ♪', 'بركة الليل'] },
      en: { name: 'Ghaith Moon Hare', title: 'Night Plain Flash', phrases: ['Light dash toward moon!', 'Faster than shadows ♪', 'Nighttime blessing'] },
      fr: { name: 'Lièvre Ghaith', title: 'Éclair des Plaines', phrases: ['Bond vers la lune !', 'Plus vif que l’ombre ♪', 'Douce fortune'] },
    },
  },
  {
    id: 'suha',
    environment: 'desert_night',
    rank: 8,
    name: 'الحبارى سهى',
    title: 'أجنحة الشهب',
    requiredCoins: 200,
    accentColor: '#C4B5FD',
    soundStyle: 'bloom',
    phrases: ['تحليق مع الشهب!', 'سرعة الليل الصافي', 'مقام رفيع ♪'],
    i18n: {
      ar: { name: 'الحبارى سهى', title: 'أجنحة الشهب', phrases: ['تحليق مع الشهب!', 'سرعة الليل الصافي', 'مقام رفيع ♪'] },
      en: { name: 'Suha Starbird', title: 'Shooting Star Wings', phrases: ['Soar with meteors!', 'Midnight swiftness', 'High prestige ♪'] },
      fr: { name: 'Oiseau Suha', title: 'Ailes des Météores', phrases: ['Vol avec les étoiles !', 'Élan nocturne', 'Haut prestige ♪'] },
    },
  },
  {
    id: 'bat_tayar',
    environment: 'desert_night',
    rank: 9,
    name: 'طيار الواحة',
    title: 'طيار التمور القمري',
    requiredCoins: 250,
    accentColor: '#A78BFA',
    soundStyle: 'rustle',
    phrases: ['طيران مرن بين النخيل!', 'عيون ذهبية ساهرة ♪', 'نسيم الليل المنعش'],
    i18n: {
      ar: { name: 'طيار الواحة', title: 'طيار التمور القمري', phrases: ['طيران مرن بين النخيل!', 'عيون ذهبية ساهرة ♪', 'نسيم الليل المنعش'] },
      en: { name: 'Tayar Oasis Bat', title: 'Moonlight Flyer', phrases: ['Glide among palms!', 'Golden night eyes ♪', 'Cool night breeze'] },
      fr: { name: 'Chauve-souris Tayar', title: 'Voltigeur Lunaire', phrases: ['Vol parmi les palmiers !', 'Yeux d’or ♪', 'Brise nocturne'] },
    },
  },
  {
    id: 'qaswar',
    environment: 'desert_night',
    rank: 10,
    name: 'الفهد قسور',
    title: 'ملك الصحراء الليلية',
    requiredCoins: 320,
    accentColor: '#FDE047',
    soundStyle: 'bloom',
    phrases: ['تاج الليل الصحراوي لك!', 'هيبة تحت الهلال', 'أنت الفائز في ليل الواحة!'],
    i18n: {
      ar: { name: 'الفهد قسور', title: 'ملك الصحراء الليلية', phrases: ['تاج الليل الصحراوي لك!', 'هيبة تحت الهلال', 'أنت الفائز في ليل الواحة!'] },
      en: { name: 'Qaswar Leopard', title: 'King of Desert Night', phrases: ['Desert Night Crown is yours!', 'Crescent majesty', 'Master of Desert Night!'] },
      fr: { name: 'Guépard Qaswar', title: 'Roi du Désert Nuit', phrases: ['Couronne nocturne vôtre !', 'Majesté lunaire', 'Maître du Désert Nuit !'] },
    },
  },
  {
    id: 'fox_qutayba',
    environment: 'desert_night',
    rank: 11,
    name: 'الثعلب ليليان',
    title: 'ثعلب الذيلين المضيئين',
    requiredCoins: 400,
    accentColor: '#818CF8',
    soundStyle: 'shimmer',
    phrases: ['ذيلان بنور المجرة!', 'رقصة على الكثبان ♪', 'سحر ليالي الصحراء'],
    i18n: {
      ar: { name: 'الثعلب ليليان', title: 'ثعلب الذيلين المضيئين', phrases: ['ذيلان بنور المجرة!', 'رقصة على الكثبان ♪', 'سحر ليالي الصحراء'] },
      en: { name: 'Lilian Moon Fox', title: 'Twin-Star Fox', phrases: ['Twin glowing star tails!', 'Dance across dunes ♪', 'Desert night charm'] },
      fr: { name: 'Renard Lilian', title: 'Renard Double-Étoile', phrases: ['Deux queues étoilées !', 'Danse nocturne ♪', 'Charme du désert'] },
    },
  },
  {
    id: 'caracal_wafi',
    environment: 'desert_night',
    rank: 12,
    name: 'الوشق وافي',
    title: 'قناص الكثبان الفضية',
    requiredCoins: 490,
    accentColor: '#F472B6',
    soundStyle: 'shimmer',
    phrases: ['قفزات مذهلة في السكون!', 'طوق الهلال الفضي ♪', 'حارس أمين'],
    i18n: {
      ar: { name: 'الوشق وافي', title: 'قناص الكثبان الفضية', phrases: ['قفزات مذهلة في السكون!', 'طوق الهلال الفضي ♪', 'حارس أمين'] },
      en: { name: 'Wafi Night Caracal', title: 'Silver Dune Caracal', phrases: ['Graceful leaps in calm!', 'Silver moon collar ♪', 'Faithful guard'] },
      fr: { name: 'Caracal Wafi', title: 'Gardien d’Argent', phrases: ['Bonds agiles dans la nuit !', 'Collier lunaire ♪', 'Gardien fidèle'] },
    },
  },
  {
    id: 'ibis_hilali',
    environment: 'desert_night',
    rank: 13,
    name: 'أبو منجل هلالي',
    title: 'طائر النهر السماوي',
    requiredCoins: 590,
    accentColor: '#38BDF8',
    soundStyle: 'chime',
    phrases: ['منقار ذهبي كالهلال!', 'نقاء ماء الواحة ♪', 'رشاقة طائر القمر'],
    i18n: {
      ar: { name: 'أبو منجل هلالي', title: 'طائر النهر السماوي', phrases: ['منقار ذهبي كالهلال!', 'نقاء ماء الواحة ♪', 'رشاقة طائر القمر'] },
      en: { name: 'Hilali Night Ibis', title: 'Celestial Water Bird', phrases: ['Crescent golden beak!', 'Pure oasis waters ♪', 'Moonbird elegance'] },
      fr: { name: 'Ibis Hilali', title: 'Oiseau Céleste', phrases: ['Bec en croissant d’or !', 'Eau limpide ♪', 'Élégance lunaire'] },
    },
  },
  {
    id: 'mare_qamra',
    environment: 'desert_night',
    rank: 14,
    name: 'الفرس قمرة',
    title: 'جوهرة الخيول الليلية',
    requiredCoins: 700,
    accentColor: '#A5B4FC',
    soundStyle: 'bloom',
    phrases: ['عدوٌ تحت ضوء البدر!', 'عرف مرصع بالنجوم ♪', 'فخامة الأصالة'],
    i18n: {
      ar: { name: 'الفرس قمرة', title: 'جوهرة الخيول الليلية', phrases: ['عدوٌ تحت ضوء البدر!', 'عرف مرصع بالنجوم ♪', 'فخامة الأصالة'] },
      en: { name: 'Qamra Moon Mare', title: 'Jewel of Night Steeds', phrases: ['Gallop under full moon!', 'Star-spangled mane ♪', 'Noble grace'] },
      fr: { name: 'Jument Qamra', title: 'Perle Nocturne', phrases: ['Galop sous la pleine lune !', 'Crinière étoilée ♪', 'Grande noblesse'] },
    },
  },
  {
    id: 'falcon_shahab',
    environment: 'desert_night',
    rank: 15,
    name: 'الصقر شهاب',
    title: 'نيزك السماء الليلية',
    requiredCoins: 820,
    accentColor: '#FBBF24',
    soundStyle: 'bloom',
    phrases: ['تحليق بأجنحة من ذهب وليل!', 'سرعة الشهاب المضيء ♪', 'سيد الآفاق'],
    i18n: {
      ar: { name: 'الصقر شهاب', title: 'نيزك السماء الليلية', phrases: ['تحليق بأجنحة من ذهب وليل!', 'سرعة الشهاب المضيء ♪', 'سيد الآفاق'] },
      en: { name: 'Shahab Night Falcon', title: 'Night Sky Meteor', phrases: ['Midnight & gold wings!', 'Meteor swiftness ♪', 'Lord of horizons'] },
      fr: { name: 'Faucon Shahab', title: 'Météore Nocturne', phrases: ['Ailes d’or et de nuit !', 'Élan de météore ♪', 'Maître des cieux'] },
    },
  },
  {
    id: 'simurgh_thuraya',
    environment: 'desert_night',
    rank: 16,
    name: 'سيمرغ الثريا',
    title: 'أسطورة نجوم الصحراء',
    requiredCoins: 960,
    accentColor: '#FDE047',
    soundStyle: 'bloom',
    phrases: ['ريش مرصع بعنقود الثريا!', 'حارسة أحلام الصحراء ♥', 'أعلى مراتب الأسطورة!'],
    i18n: {
      ar: { name: 'سيمرغ الثريا', title: 'أسطورة نجوم الصحراء', phrases: ['ريش مرصع بعنقود الثريا!', 'حارسة أحلام الصحراء ♥', 'أعلى مراتب الأسطورة!'] },
      en: { name: 'Thuraya Star Simurgh', title: 'Pleiades Desert Myth', phrases: ['Plumes of Pleiades stars!', 'Keeper of desert dreams ♥', 'Mythic perfection!'] },
      fr: { name: 'Simorgh Thuraya', title: 'Mythe des Pléiades', phrases: ['Plumes des Pléiades !', 'Gardienne des rêves ♥', 'Perfection mythique !'] },
    },
  },
];

export const DESERT_CHARACTERS = DESERT_DAY_CHARACTERS;

/**
 * Progressive ascending unlock curve (32 tiers per biome):
 * starts gently at 0 -> 50 -> 120 -> 250 -> 450 and climbs smoothly to reward long-term mastery.
 */
export const PROGRESSIVE_COSTS: readonly number[] = [
  0, 50, 120, 250, 450, 700, 1000, 1350,
  1750, 2200, 2700, 3250, 3850, 4500, 5200, 5950,
  6750, 7600, 8500, 9450, 10500, 11600, 12800, 14100,
  15500, 17000, 18600, 20300, 22100, 24000, 26000, 28500,
];

function interleaveBiomeRoster(
  dayList: HeroCharacterDef[],
  nightList: HeroCharacterDef[]
): HeroCharacterDef[] {
  const combined: HeroCharacterDef[] = [];
  const maxLen = Math.max(dayList.length, nightList.length);
  for (let i = 0; i < maxLen; i++) {
    if (dayList[i]) combined.push(dayList[i]);
    if (nightList[i]) combined.push(nightList[i]);
  }
  return combined.map((hero, idx) => ({
    ...hero,
    rank: idx + 1,
    requiredCoins: PROGRESSIVE_COSTS[idx] ?? Math.round(28500 + (idx - 31) * 2500),
  }));
}

export const ICE_UNIFIED_CHARACTERS: HeroCharacterDef[] = interleaveBiomeRoster(
  ICE_DAY_CHARACTERS,
  ICE_NIGHT_CHARACTERS
);

export const DESERT_UNIFIED_CHARACTERS: HeroCharacterDef[] = interleaveBiomeRoster(
  DESERT_DAY_CHARACTERS,
  DESERT_NIGHT_CHARACTERS
);

export function getCharactersForBiome(biome: BiomeId): HeroCharacterDef[] {
  return biome === 'desert' ? DESERT_UNIFIED_CHARACTERS : ICE_UNIFIED_CHARACTERS;
}

export function getCharactersForEnv(env: EnvironmentTheme): HeroCharacterDef[] {
  return env === 'desert_day' || env === 'desert_night'
    ? DESERT_UNIFIED_CHARACTERS
    : ICE_UNIFIED_CHARACTERS;
}

export const ALL_HERO_CHARACTERS: HeroCharacterDef[] = [
  ...ICE_UNIFIED_CHARACTERS,
  ...DESERT_UNIFIED_CHARACTERS,
];
