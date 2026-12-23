import { COPYRIGHT_YEAR, DEVELOPER_NAME } from '../constants/credits';
import { BiomeId, EnvironmentTheme, Language, SnowDensity } from '../types/game';

export interface Translations {
  gameTitle: string;
  welcomeSubtitle: string;
  chooseLanguage: string;
  enterGame: string;
  biomes: Record<BiomeId, string>;
  dayLabel: string;
  nightLabel: string;
  dayShiftBanner: string;
  nightShiftBanner: string;
  comboLabel: string;
  environments: Record<EnvironmentTheme, string>;
  envTagline: Record<EnvironmentTheme, string>;
  challengeMode: string;
  freeMode: string;
  soundLabel: string;
  mutedLabel: string;
  pointsLabel: string;
  charactersLabel: string;
  coinsLabel: string;
  walletLabel: string;
  runCoinsLabel: string;
  bestRunCoinsLabel: string;
  nextCharacterPrefix: string;
  allUnlockedInEnv: string;
  moveHintBanner: string;
  dontTouchAlert: string;
  jumpAlert: string;
  magnetLabel: string;
  shieldLabel: string;
  doubleLabel: string;
  feverLabel: string;
  shieldSavedFeedback: string;
  jumpedWaveFeedback: string;
  heroesTab: string;
  upgradesTab: string;
  levelLabel: string;
  maxLevelLabel: string;
  upgradeActionLabel: string;
  missionLabel: string;
  missionCompleteBanner: string;
  missionTemplates: {
    collect_coins: string;
    jump_waves: string;
    catch_orbs: string;
    catch_powerups: string;
  };
  upgradeNames: {
    magnetLevel: string;
    doubleLevel: string;
    fortuneLevel: string;
  };
  upgradeDescs: {
    magnetLevel: string;
    doubleLevel: string;
    fortuneLevel: string;
  };
  rankLabel: string;
  selectedLabel: string;
  availableLabel: string;
  unlockActionLabel: string;
  bestScoreLabel: string;
  startPlayingWith: string;
  changeLanguageLabel: string;
  gameOverTitle: string;
  hitRedMsg: string;
  hitVioletMsg: string;
  hitWaveMsg: string;
  hitWaveMsgMobile: string;
  hitWaveMsgDesktop: string;
  playAgain: string;
  characterMenu: string;
  victoryTitle: string;
  victoryBody: string;
  playFreely: string;
  newJourney: string;
  breezeLabel: string;
  densityLabels: {
    desert: Record<SnowDensity, string>;
    ice: Record<SnowDensity, string>;
  };
  decorLabels: {
    campfire: { ice: string; desert: string };
    paper_boat: { ice: string; desert: string };
    ice_arch: { ice: string; desert: string };
  };
  newCharacterBanner: string;
  readyToUnlockBanner: string;
  unlockedFeedback: string;
  feedbacks: {
    warmth: string;
    oasisChime: string;
    iceChime: string;
    palmBreeze: string;
    snowFall: string;
    amberGlow: string;
    auroraGlow: string;
    warmTent: string;
    warmIgloo: string;
    campfire: string;
    paperBoat: string;
    starArch: string;
    crystalArch: string;
  };
  scenicSnowmanPhrases: string[];
  scenicTurtlePhrases: string[];
  settingsTitle: string;
  closeLabel: string;
  aboutTitle: string;
  developerLabel: string;
  copyrightLine: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ar: {
    gameTitle: 'واحة النجوم',
    welcomeSubtitle:
      'انطلق في عالمي الجليد والصحراء تحت دورة ليل ونهار ديناميكية، واجمع القطع النقدية المتتالية لفتح الشخصيات',
    chooseLanguage: 'اختر اللغة',
    enterGame: 'دخول اللعبة',
    biomes: {
      ice: 'بيئة الجليد',
      desert: 'بيئة الصحراء',
    },
    dayLabel: 'نهار',
    nightLabel: 'ليل',
    dayShiftBanner: 'أشرق النهار في واحة النجوم!',
    nightShiftBanner: 'حلّ الليل وتلألأت الفوانيس والنجوم!',
    comboLabel: 'تتابع',
    environments: {
      ice_day: 'الجليد النهاري',
      ice_night: 'الجليد الليلي',
      desert_day: 'الصحراء النهارية',
      desert_night: 'الصحراء الليلية',
    },
    envTagline: {
      ice_day:
        'اختر شخصيتك في الجليد النهاري، وحرّكها باللمس أو الأسهم لالتقاط القطع النقدية والفقاعات، وتجنّب الكرات الحمراء والبنفسجية!',
      ice_night:
        'اختر شخصيتك في الجليد الليلي، وحرّكها لالتقاط القطع النقدية تحت الشفق القطبي، وتجنّب الكرات الحمراء والبنفسجية!',
      desert_day:
        'اختر شخصيتك في الصحراء النهارية، وحرّكها باللمس أو الأسهم لالتقاط القطع النقدية والفقاعات، وتجنّب الكرات الحمراء والبنفسجية!',
      desert_night:
        'اختر شخصيتك في الصحراء الليلية، وحرّكها تحت قمر الواحة والنجوم لجمع القطع النقدية وتجنّب الكرات الحمراء والبنفسجية!',
    },
    challengeMode: 'سباق القطع',
    freeMode: 'تأمل حر',
    soundLabel: 'الصوت',
    mutedLabel: 'صامت',
    pointsLabel: 'النقاط',
    charactersLabel: 'الشخصيات',
    coinsLabel: 'القطع النقدية',
    walletLabel: 'الرصيد',
    runCoinsLabel: 'قطع الجولة',
    bestRunCoinsLabel: 'أفضل ربح',
    nextCharacterPrefix: 'القادمة',
    allUnlockedInEnv: 'كل الشخصيات مفتوحة',
    moveHintBanner: 'حرّك شخصيتك لالتقاط القطع النقدية وتجنّب الكرات المحظورة!',
    dontTouchAlert: 'لا تلمس!',
    jumpAlert: 'اقفز!',
    magnetLabel: 'مغناطيس',
    shieldLabel: 'درع',
    doubleLabel: 'مضاعف ×2',
    feverLabel: 'مطر الذهب!',
    shieldSavedFeedback: 'الدرع حماك!',
    jumpedWaveFeedback: 'قفزة بارعة!',
    heroesTab: 'الشخصيات',
    upgradesTab: 'الترقيات',
    levelLabel: 'مستوى',
    maxLevelLabel: 'الحد الأقصى',
    upgradeActionLabel: 'ترقية',
    missionLabel: 'المهمة',
    missionCompleteBanner: 'اكتملت المهمة!',
    missionTemplates: {
      collect_coins: 'اجمع {n} قطعة',
      jump_waves: 'اقفز فوق {n} موجة',
      catch_orbs: 'التقط {n} فقاعة مضيئة',
      catch_powerups: 'اجمع {n} قدرة مساعدة',
    },
    upgradeNames: {
      magnetLevel: 'مغناطيس القطع',
      doubleLevel: 'المضاعف الذهبي ×2',
      fortuneLevel: 'بركة المهام والمطر',
    },
    upgradeDescs: {
      magnetLevel: 'يزيد مدة ومدى جذب القطع النقدية نحو شخصيتك تلقائياً',
      doubleLevel: 'يمدّد مدة مضاعفة القطع والنقاط إلى الضعف',
      fortuneLevel: 'يرفع مكافأة المهام وفرص ظهور القدرات ومطر الذهب',
    },
    rankLabel: 'الرتبة',
    selectedLabel: 'مختارة',
    availableLabel: 'متاحة',
    unlockActionLabel: 'افتح',
    bestScoreLabel: 'أعلى نتيجة',
    startPlayingWith: 'ابدأ اللعب بـ',
    changeLanguageLabel: 'اللغة',
    gameOverTitle: 'انتهت الجولة',
    hitRedMsg:
      'اصطدمت شخصيتك بالكرة الحمراء المحظورة! قطعك النقدية وشخصياتك المكتسبة محفوظة، العب مجدداً لربح المزيد.',
    hitVioletMsg:
      'اصطدمت شخصيتك بالكرة البنفسجية المحظورة! قطعك النقدية وشخصياتك المكتسبة محفوظة، العب مجدداً لربح المزيد.',
    hitWaveMsg:
      'اصطدمت شخصيتك بالموجة الأرضية السريعة! اسحب للأعلى للقفز فوقها.',
    hitWaveMsgMobile:
      'اصطدمت شخصيتك بالموجة الأرضية السريعة! اسحب للأعلى للقفز فوقها.',
    hitWaveMsgDesktop:
      'اصطدمت شخصيتك بالموجة الأرضية السريعة! اضغط زر المسافة للقفز فوقها.',
    playAgain: 'العب مجدداً',
    characterMenu: 'الشخصيات والمتجر',
    victoryTitle: 'مبروك الفوز!',
    victoryBody:
      'لقد ربحت القطع النقدية واقتنيت جميع الشخصيات الـ 32 في هذه البيئة بنجاح!',
    playFreely: 'اللعب بحرية',
    newJourney: 'رحلة جديدة',
    breezeLabel: 'نسيم',
    densityLabels: {
      desert: { gentle: 'نسيم رمال', medium: 'غبار ذهبي', blizzard: 'رياح الصحراء' },
      ice: { gentle: 'ثلج خفيف', medium: 'ثلج متوسط', blizzard: 'عاصفة هادئة' },
    },
    decorLabels: {
      campfire: { ice: 'موقد الدفء', desert: 'موقد النار' },
      paper_boat: { ice: 'قارب الورق', desert: 'قارب الواحة' },
      ice_arch: { ice: 'قوس البلورات', desert: 'قوس النجوم' },
    },
    newCharacterBanner: 'شخصية جديدة!',
    readyToUnlockBanner: 'قطعك تكفي لفتح',
    unlockedFeedback: 'تم فتح',
    feedbacks: {
      warmth: 'دفء لطيف',
      oasisChime: '♪ لحن الواحة',
      iceChime: '♪ لحن جليدي',
      palmBreeze: 'نسيم النخيل',
      snowFall: 'تساقط الثلج',
      amberGlow: 'بريق العنبر',
      auroraGlow: 'وهج الشفق',
      warmTent: 'خيمة دافئة',
      warmIgloo: 'مأوى دافئ',
      campfire: 'نار هادئة',
      paperBoat: 'إبحار ناعم',
      starArch: 'بريق النجوم',
      crystalArch: 'صدى البلورات',
    },
    scenicSnowmanPhrases: ['قبعة أنيقة!', 'ثلج ناعم', 'مرحباً بك'],
    scenicTurtlePhrases: ['مياه صافية!', 'سباحة هادئة', 'زمرد سعيد'],
    settingsTitle: 'الإعدادات',
    closeLabel: 'إغلاق',
    aboutTitle: 'حول اللعبة / About',
    developerLabel: 'المطور',
    copyrightLine: `تطوير وتصميم: ${DEVELOPER_NAME} © ${COPYRIGHT_YEAR}`,
  },
  en: {
    gameTitle: 'Starlight Oasis',
    welcomeSubtitle:
      'Dash through Ice and Desert realms under a dynamic day & night cycle, chaining gold coins to unlock heroes',
    chooseLanguage: 'Choose Language',
    enterGame: 'Enter Game',
    biomes: {
      ice: 'Ice Realm',
      desert: 'Desert Realm',
    },
    dayLabel: 'Day',
    nightLabel: 'Night',
    dayShiftBanner: 'Daybreak shines over Starlight Oasis!',
    nightShiftBanner: 'Nightfall glows with lanterns and stars!',
    comboLabel: 'Combo',
    environments: {
      ice_day: 'Ice Day',
      ice_night: 'Polar Night',
      desert_day: 'Desert Day',
      desert_night: 'Desert Night',
    },
    envTagline: {
      ice_day:
        'Pick your Ice Day hero and steer by touch or arrow keys to sweep gold coin trails while dodging red and violet balls!',
      ice_night:
        'Pick your Polar Night hero and steer under the aurora to collect gold coins while dodging red and violet balls!',
      desert_day:
        'Pick your Desert Day hero and steer across sunlit dunes to collect gold coins while dodging red and violet balls!',
      desert_night:
        'Pick your Desert Night hero and steer beneath the moonlit stars to collect gold coins while dodging red and violet balls!',
    },
    challengeMode: 'Coin Run',
    freeMode: 'Free Sanctuary',
    soundLabel: 'Sound',
    mutedLabel: 'Muted',
    pointsLabel: 'Score',
    charactersLabel: 'Heroes',
    coinsLabel: 'Coins',
    walletLabel: 'Wallet',
    runCoinsLabel: 'Run Coins',
    bestRunCoinsLabel: 'Best Coins',
    nextCharacterPrefix: 'Next',
    allUnlockedInEnv: 'All heroes unlocked',
    moveHintBanner: 'Steer to catch gold coins and dodge red & violet balls!',
    dontTouchAlert: 'Don’t touch!',
    jumpAlert: 'Jump!',
    magnetLabel: 'Magnet',
    shieldLabel: 'Shield',
    doubleLabel: '2× Coins',
    feverLabel: 'Coin Fever!',
    shieldSavedFeedback: 'Shield saved you!',
    jumpedWaveFeedback: 'Clean leap!',
    heroesTab: 'Heroes',
    upgradesTab: 'Upgrades',
    levelLabel: 'Lv',
    maxLevelLabel: 'MAX',
    upgradeActionLabel: 'Upgrade',
    missionLabel: 'Mission',
    missionCompleteBanner: 'Mission Complete!',
    missionTemplates: {
      collect_coins: 'Collect {n} coins',
      jump_waves: 'Jump {n} ground waves',
      catch_orbs: 'Catch {n} glowing orbs',
      catch_powerups: 'Grab {n} power-ups',
    },
    upgradeNames: {
      magnetLevel: 'Coin Magnet',
      doubleLevel: 'Golden 2× Boost',
      fortuneLevel: 'Lucky Fortune',
    },
    upgradeDescs: {
      magnetLevel: 'Extends pull radius and duration to sweep nearby gold coins',
      doubleLevel: 'Extends 2× coin and score multiplier duration',
      fortuneLevel: 'Boosts mission coin rewards, power-up drops, and coin fever',
    },
    rankLabel: 'Rank',
    selectedLabel: 'Selected',
    availableLabel: 'Owned',
    unlockActionLabel: 'Unlock',
    bestScoreLabel: 'Best Score',
    startPlayingWith: 'Play as',
    changeLanguageLabel: 'Language',
    gameOverTitle: 'Run Over',
    hitRedMsg:
      'Your hero hit the forbidden red ball! Your earned coins and unlocked heroes are saved—play again for more.',
    hitVioletMsg:
      'Your hero hit the forbidden violet ball! Your earned coins and unlocked heroes are saved—play again for more.',
    hitWaveMsg:
      'Your hero hit the fast ground wave! Swipe up to jump over it.',
    hitWaveMsgMobile:
      'Your hero hit the fast ground wave! Swipe up to jump over it.',
    hitWaveMsgDesktop:
      'Your hero hit the fast ground wave! Press Space to jump over it.',
    playAgain: 'Play Again',
    characterMenu: 'Heroes & Shop',
    victoryTitle: 'Grand Victory!',
    victoryBody:
      'You collected enough coins and unlocked all 32 prestigious heroes in this realm!',
    playFreely: 'Play Freely',
    newJourney: 'New Journey',
    breezeLabel: 'Wind',
    densityLabels: {
      desert: { gentle: 'Sand Breeze', medium: 'Golden Dust', blizzard: 'Desert Wind' },
      ice: { gentle: 'Light Snow', medium: 'Steady Snow', blizzard: 'Calm Flurry' },
    },
    decorLabels: {
      campfire: { ice: 'Warm Fire', desert: 'Campfire' },
      paper_boat: { ice: 'Paper Boat', desert: 'Oasis Boat' },
      ice_arch: { ice: 'Crystal Arch', desert: 'Star Arch' },
    },
    newCharacterBanner: 'New Character!',
    readyToUnlockBanner: 'Enough coins for',
    unlockedFeedback: 'Unlocked',
    feedbacks: {
      warmth: 'Cozy warmth',
      oasisChime: '♪ Oasis chime',
      iceChime: '♪ Ice chime',
      palmBreeze: 'Palm breeze',
      snowFall: 'Soft snow',
      amberGlow: 'Amber glow',
      auroraGlow: 'Aurora glow',
      warmTent: 'Cozy tent',
      warmIgloo: 'Cozy igloo',
      campfire: 'Calm fire',
      paperBoat: 'Smooth sail',
      starArch: 'Starlight',
      crystalArch: 'Crystal echo',
    },
    scenicSnowmanPhrases: ['Nice hat!', 'Soft snow', 'Welcome!'],
    scenicTurtlePhrases: ['Clear water!', 'Calm swim', 'Happy shore'],
    settingsTitle: 'Settings',
    closeLabel: 'Close',
    aboutTitle: 'About / حول اللعبة',
    developerLabel: 'Developer',
    copyrightLine: `Developed & Designed by ${DEVELOPER_NAME} © ${COPYRIGHT_YEAR}`,
  },
  fr: {
    gameTitle: 'Oasis des Étoiles',
    welcomeSubtitle:
      'Parcourez les mondes Glace et Désert sous un cycle jour/nuit dynamique et enchaînez les pièces pour débloquer vos héros',
    chooseLanguage: 'Choisir la langue',
    enterGame: 'Entrer dans le jeu',
    biomes: {
      ice: 'Monde Glace',
      desert: 'Monde Désert',
    },
    dayLabel: 'Jour',
    nightLabel: 'Nuit',
    dayShiftBanner: 'Le jour se lève sur l’Oasis des Étoiles !',
    nightShiftBanner: 'La nuit brille de lanternes et d’étoiles !',
    comboLabel: 'Combo',
    environments: {
      ice_day: 'Glace Jour',
      ice_night: 'Nuit Polaire',
      desert_day: 'Désert Jour',
      desert_night: 'Désert Nuit',
    },
    envTagline: {
      ice_day:
        'Dirigez votre héros au toucher ou aux flèches pour récolter les files de pièces en évitant les boules rouges et violettes !',
      ice_night:
        'Dirigez votre héros sous les aurores pour récolter les pièces d’or tout en évitant les boules rouges et violettes !',
      desert_day:
        'Dirigez votre héros sur les dunes ensoleillées pour récolter les pièces d’or tout en évitant les boules rouges et violettes !',
      desert_night:
        'Dirigez votre héros sous le croissant de lune étoilé pour récolter les pièces d’or en évitant les boules rouges et violettes !',
    },
    challengeMode: 'Course aux Pièces',
    freeMode: 'Sanctuaire Libre',
    soundLabel: 'Son',
    mutedLabel: 'Muet',
    pointsLabel: 'Score',
    charactersLabel: 'Héros',
    coinsLabel: 'Pièces',
    walletLabel: 'Coffre',
    runCoinsLabel: 'Pièces gagnées',
    bestRunCoinsLabel: 'Record pièces',
    nextCharacterPrefix: 'Suivant',
    allUnlockedInEnv: 'Tous débloqués',
    moveHintBanner: 'Attrapez les pièces d’or et évitez les boules interdites !',
    dontTouchAlert: 'Ne touche pas!',
    jumpAlert: 'Saute !',
    magnetLabel: 'Aimant',
    shieldLabel: 'Bouclier',
    doubleLabel: 'Pièces ×2',
    feverLabel: 'Pluie d’or !',
    shieldSavedFeedback: 'Bouclier activé !',
    jumpedWaveFeedback: 'Beau saut !',
    heroesTab: 'Héros',
    upgradesTab: 'Améliorations',
    levelLabel: 'Niv',
    maxLevelLabel: 'MAX',
    upgradeActionLabel: 'Améliorer',
    missionLabel: 'Mission',
    missionCompleteBanner: 'Mission réussie !',
    missionTemplates: {
      collect_coins: 'Récolte {n} pièces',
      jump_waves: 'Saute {n} vagues',
      catch_orbs: 'Attrape {n} bulles',
      catch_powerups: 'Prends {n} bonus',
    },
    upgradeNames: {
      magnetLevel: 'Aimant à Pièces',
      doubleLevel: 'Multiplicateur ×2',
      fortuneLevel: 'Chance Dorée',
    },
    upgradeDescs: {
      magnetLevel: 'Augmente la portée et la durée d’attraction des pièces',
      doubleLevel: 'Prolonge la durée du multiplicateur de pièces et points ×2',
      fortuneLevel: 'Augmente les récompenses de mission et les pluies d’or',
    },
    rankLabel: 'Rang',
    selectedLabel: 'Choisi',
    availableLabel: 'Acquis',
    unlockActionLabel: 'Débloquer',
    bestScoreLabel: 'Meilleur score',
    startPlayingWith: 'Jouer avec',
    changeLanguageLabel: 'Langue',
    gameOverTitle: 'Manche terminée',
    hitRedMsg:
      'Votre héros a touché la boule rouge interdite ! Vos pièces et héros acquis sont conservés.',
    hitVioletMsg:
      'Votre héros a touché la boule violette interdite ! Vos pièces et héros acquis sont conservés.',
    hitWaveMsg:
      'Votre héros a heurté la vague rapide ! Glissez vers le haut pour sauter par-dessus.',
    hitWaveMsgMobile:
      'Votre héros a heurté la vague rapide ! Glissez vers le haut pour sauter par-dessus.',
    hitWaveMsgDesktop:
      'Votre héros a heurté la vague rapide ! Appuyez sur Espace pour sauter par-dessus.',
    playAgain: 'Rejouer',
    characterMenu: 'Héros & Boutique',
    victoryTitle: 'Grande Victoire !',
    victoryBody:
      'Vous avez gagné assez de pièces et réuni les 32 héros prestigieux de ce monde !',
    playFreely: 'Jouer librement',
    newJourney: 'Nouveau voyage',
    breezeLabel: 'Vent',
    densityLabels: {
      desert: { gentle: 'Brise sable', medium: 'Poussière dorée', blizzard: 'Vent du désert' },
      ice: { gentle: 'Neige légère', medium: 'Neige moyenne', blizzard: 'Bourrasque calme' },
    },
    decorLabels: {
      campfire: { ice: 'Feu chaleureux', desert: 'Feu de camp' },
      paper_boat: { ice: 'Bateau papier', desert: 'Bateau oasis' },
      ice_arch: { ice: 'Arche cristal', desert: 'Arche étoiles' },
    },
    newCharacterBanner: 'Nouveau héros !',
    readyToUnlockBanner: 'Assez de pièces pour',
    unlockedFeedback: 'Débloqué',
    feedbacks: {
      warmth: 'Douce chaleur',
      oasisChime: '♪ Carillon oasis',
      iceChime: '♪ Carillon glacé',
      palmBreeze: 'Brise palmiers',
      snowFall: 'Neige douce',
      amberGlow: 'Éclat ambre',
      auroraGlow: 'Lueur aurore',
      warmTent: 'Tente chaude',
      warmIgloo: 'Igloo chaud',
      campfire: 'Feu calme',
      paperBoat: 'Douce croisière',
      starArch: 'Éclat étoilé',
      crystalArch: 'Écho cristal',
    },
    scenicSnowmanPhrases: ['Joli chapeau !', 'Neige douce', 'Bienvenue !'],
    scenicTurtlePhrases: ['Eau limpide !', 'Nage paisible', 'Rivage heureux'],
    settingsTitle: 'Paramètres',
    closeLabel: 'Fermer',
    aboutTitle: 'À propos / About',
    developerLabel: 'Développeur',
    copyrightLine: `Développé et conçu par ${DEVELOPER_NAME} © ${COPYRIGHT_YEAR}`,
  },
};
