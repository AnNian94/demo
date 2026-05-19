export type Language = 'zh' | 'en';

export interface GameTextMap {
    title: string;
    score: string;
    best: string;
    chain: string;
    restart: string;
    intro: string;
    gameOver: string;
    element: string;
    normal: string;
    fire: string;
    water: string;
    wind: string;
    earth: string;
    music: string;
    sound: string;
    exit: string;
    language: string;
    fireLabel: string;
    waterLabel: string;
    windLabel: string;
    earthLabel: string;
    rules: string;
}

export type GameTextKey = keyof GameTextMap;

const STORAGE_KEY = 'alchemy_language';

const GAME_TEXTS: { [key: string]: GameTextMap } = {
    zh: {
        title: '\u6570\u5b57\u70bc\u91d1',
        score: '\u5206\u6570',
        best: '\u6700\u9ad8',
        chain: '\u8fde\u9501',
        restart: '\u91cd\u65b0\u5f00\u59cb',
        intro: '\u4e0a\u4e0b\u5de6\u53f3\u6ed1\u52a8\uff0c\u5408\u6210\u540c\u6570\u5b57\u5e76\u89e6\u53d1\u5143\u7d20\u53cd\u5e94',
        gameOver: '\u70bc\u91d1\u7089\u5df2\u6ee1\uff0c\u70b9\u51fb\u91cd\u65b0\u5f00\u59cb\u518d\u6765\u4e00\u5c40',
        element: '\u5143\u7d20\u53cd\u5e94\u89e6\u53d1\uff0c\u8fde\u9501\u63d0\u5347',
        normal: '\u7ee7\u7eed\u5bfb\u627e\u76f8\u540c\u6570\u5b57',
        fire: '\u706b\u5143\u7d20\u7206\u88c2\uff0c\u6e05\u9664\u5468\u56f4\u4f4e\u7ea7\u65b9\u5757',
        water: '\u6c34\u5143\u7d20\u6f6e\u6c50\uff0c\u751f\u6210\u8865\u7ed9\u65b9\u5757',
        wind: '\u98ce\u5143\u7d20\u75be\u884c\uff0c\u672c\u56de\u5408\u4e0d\u751f\u6210\u65b0\u65b9\u5757',
        earth: '\u571f\u5143\u7d20\u6210\u76fe\uff0c\u4fdd\u62a4\u8fd9\u4e2a\u65b9\u5757\u4e00\u6b21',
        music: '\u97f3\u4e50',
        sound: '\u97f3\u6548',
        exit: '\u9000\u51fa\u6e38\u620f',
        language: 'English',
        fireLabel: '\u7206\u88c2\u6e05\u9664',
        waterLabel: '\u751f\u6210\u8865\u7ed9',
        windLabel: '\u514d\u751f\u4e00\u683c',
        earthLabel: '\u62a4\u76fe\u4fdd\u62a4',
        rules: '\u6e38\u620f\u89c4\u5219\n\n1. \u6ed1\u52a8\u68cb\u76d8\uff0c\u6240\u6709\u65b9\u5757\u4f1a\u5411\u540c\u4e00\u65b9\u5411\u79fb\u52a8\u3002\n\n2. \u76f8\u540c\u6570\u5b57\u7684\u65b9\u5757\u76f8\u649e\u65f6\u4f1a\u5408\u6210\uff0c\u6570\u5b57\u7ffb\u500d\u3002\n\n3. \u6bcf\u4e2a\u65b9\u5757\u90fd\u5e26\u6709\u4e00\u79cd\u5143\u7d20\uff1a\u706b\u3001\u6c34\u3001\u98ce\u3001\u571f\u3002\n\n4. \u76f8\u540c\u6570\u5b57\u4e14\u76f8\u540c\u5143\u7d20\u7684\u65b9\u5757\u5408\u6210\u65f6\uff0c\u4f1a\u89e6\u53d1\u5143\u7d20\u6548\u679c\u3002\n\n\u5143\u7d20\u6548\u679c\n\n\u706b\uff1a\u7206\u88c2\u6e05\u9664\u5468\u56f4\u4f4e\u7ea7\u65b9\u5757\u3002\n\n\u6c34\uff1a\u751f\u6210\u4e00\u4e2a\u8865\u7ed9\u65b9\u5757\u3002\n\n\u98ce\uff1a\u672c\u56de\u5408\u4e0d\u751f\u6210\u65b0\u65b9\u5757\u3002\n\n\u571f\uff1a\u4e3a\u5408\u6210\u540e\u7684\u65b9\u5757\u6dfb\u52a0\u62a4\u76fe\u3002\n\n\u6e38\u620f\u76ee\u6807\n\n\u5c3d\u91cf\u5408\u6210\u66f4\u5927\u7684\u6570\u5b57\uff0c\u83b7\u5f97\u66f4\u9ad8\u5206\u6570\u3002\n\n\u8fde\u7eed\u89e6\u53d1\u5143\u7d20\u6548\u679c\u53ef\u4ee5\u63d0\u5347\u8fde\u9501\u500d\u7387\u3002\n\n\u5f53\u68cb\u76d8\u5df2\u6ee1\uff0c\u4e14\u6ca1\u6709\u53ef\u5408\u6210\u7684\u76f8\u90bb\u65b9\u5757\u65f6\uff0c\u6e38\u620f\u7ed3\u675f\u3002',
    },
    en: {
        title: 'Number Alchemy',
        score: 'Score',
        best: 'Best',
        chain: 'Chain',
        restart: 'Restart',
        intro: 'Swipe to merge matching numbers and trigger elemental reactions.',
        gameOver: 'The alchemy board is full. Tap Restart for another run.',
        element: 'Elemental reaction triggered. Chain bonus increased.',
        normal: 'Keep searching for matching numbers.',
        fire: 'Fire burst clears nearby lower tiles.',
        water: 'Water tide creates a bonus tile.',
        wind: 'Wind rush skips the new tile this turn.',
        earth: 'Earth guard adds a one-time shield.',
        music: 'Music',
        sound: 'Sound',
        exit: 'Exit Game',
        language: '\u4e2d\u6587',
        fireLabel: 'Blast Clear',
        waterLabel: 'Bonus Tile',
        windLabel: 'Skip Spawn',
        earthLabel: 'Shield Guard',
        rules: 'Rules\n\n1. Swipe the board. All tiles slide in the same direction.\n\n2. Matching numbers merge into one tile with double value.\n\n3. Every tile carries one element: fire, water, wind, or earth.\n\n4. When matching numbers with the same element merge, an elemental reaction triggers.\n\nElement Effects\n\nFire: bursts and clears nearby lower-value tiles.\n\nWater: creates one bonus tile.\n\nWind: skips the normal new tile for this turn.\n\nEarth: gives the merged tile a one-time shield.\n\nGoal\n\nMerge into higher numbers and earn the highest score you can.\n\nTrigger elemental reactions in a row to raise your chain multiplier.\n\nThe game ends when the board is full and no adjacent tiles can merge.',
    },
};

let currentLanguage: Language = loadLanguage();

export function getLanguage(): Language {
    return currentLanguage;
}

export function getGameText(): GameTextMap {
    return GAME_TEXTS[currentLanguage];
}

export function toggleLanguage(): Language {
    currentLanguage = currentLanguage === 'zh' ? 'en' : 'zh';
    saveLanguage(currentLanguage);
    return currentLanguage;
}

function loadLanguage(): Language {
    const storage = cc.sys && cc.sys.localStorage;
    if (!storage) {
        return 'zh';
    }

    const value = storage.getItem(STORAGE_KEY);
    return value === 'en' ? 'en' : 'zh';
}

function saveLanguage(language: Language) {
    const storage = cc.sys && cc.sys.localStorage;
    if (storage) {
        storage.setItem(STORAGE_KEY, language);
    }
}
