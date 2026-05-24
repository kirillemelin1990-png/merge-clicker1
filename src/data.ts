import { Player, ChaosEvent, PressEvent, GameState } from './types';

export const transferPlayers: Player[] = [
    { name: "Юрок Хова", rating: 65, trait: "Пьет шаверму, ест пиво", salary: 80000, scandal: 60, stamina: 50, price: 500000 },
    { name: "Дед Гульмэн", rating: 41, trait: "Супергерой российского 3D", salary: 40000, scandal: 10, stamina: 40, price: 200000 },
    { name: "Саня Озон", rating: 88, trait: "Терпит любой урон", salary: 300000, scandal: 80, stamina: 99, price: 2500000 },
    { name: "Герман Медовый", rating: 75, trait: "Подрубает стрим прямо с бровки", salary: 150000, scandal: 40, stamina: 70, price: 1200000 },
    { name: "Вася Подпивас", rating: 60, trait: "После 60-й минуты уходит в ларек", salary: 70000, scandal: 20, stamina: 45, price: 400000 },
    { name: "Карп Сомов", rating: 85, trait: "Пытается подсидеть Короля", salary: 260000, scandal: 70, stamina: 82, price: 1900000 },
    { name: "Илюха Метрострой", rating: 91, trait: "Может прокопать туннель до ворот", salary: 450000, scandal: 15, stamina: 95, price: 3000000 },
    { name: "Воздвиженский", rating: 72, trait: "Ищет артефакты ЧЗО в газоне", salary: 120000, scandal: 25, stamina: 80, price: 850000 },
    { name: "Костян Стукач (VAR)", rating: 69, trait: "Душит судей жалобами модераторам", salary: 100000, scandal: 45, stamina: 70, price: 950000 },
    { name: "Скуф Заводской", rating: 77, trait: "Тяжело дышит после автографа", salary: 180000, scandal: 30, stamina: 55, price: 1400000 }
];

export const questMessages = [
    'Разлитое на кнопочный телефон липкое пиво залило контракт Сомова!',
    'По ТВ: МЯЧтв в шоке. Сомов уволен за слабую аналитику!',
    'Фанаты выламывают дверь, скандируя: "Король вернулся!"',
    'Сомов со слезами собирает вещи под смех из чата...'
];

export const tvMessages = [
    'Сомов посмел назвать зрителей нормисами.',
    'МЯЧтв скорбит по тактике 4-4-2 и трезвым игрокам.',
    'Новый тренер заснул прямо во время презентации.',
    'Спонсоры клуба в панике гуглят, кто такой Илья.'
];

export const pressEvents: PressEvent[] = [
    {
        question: "Почему футболисты еле ходят по полю во втором тайме?",
        answers: [
            { text: "⚽ Мы тестируем движок на пролаги.", action: (u) => u({ spirit: 5 }) },
            { text: "📺 Физика сломана, пишите разработчикам ИРЛ.", action: (u) => u({ fans: 10, reputation: -5 }) },
            { text: "🙈 Я спал на скамейке, честно говоря.", action: (u) => u({ reputation: -10 }) },
            { text: "📺 Рекламная пауза от казино (AD)", rewarded: true, action: (u) => u({ fans: 20, spirit: 15, budget: 250000 }) }
        ]
    },
    {
        question: "Журналисты видели, как команда выходила из крафтового бара пред матчем. Объяснитесь.",
        answers: [
            { text: "🍺 Пивная йога — часть новой меты.", action: (u) => u({ spirit: 5 }) },
            { text: "😡 Это провокация от скуфов-хейтеров.", action: (u) => u({ fans: 10 }) },
            { text: "🤐 Пусть судят по результату на табло.", action: (u) => u({ reputation: 5 }) }
        ]
    },
    {
        question: "Как прокомментируете последнее позорное поражение?",
        answers: [
            { text: "💀 Мяч квадратный, скрипты задушили.", action: (u) => u({ fans: 15 }) },
            { text: "⚽ Мы ждем большой патч первого дня.", action: (u) => u({ spirit: 5 }) },
            { text: "📺 Продаю эксклюзив про судью (AD).", rewarded: true, action: (u) => u({ budget: 300000 }) }
        ]
    }
];

export const chaosEvents: ChaosEvent[] = [
    {
        title: "ОБЗОР ШАВЕРМЫ",
        text: "Тренер решил снять обзор на стадионную шаурму, заставил пробовать всю команду. У всех изжога.",
        choices: [
            { text: "💊 Купить всем Мезим (-150k)", action: (u, s) => u({ budget: s.budget - 150000, fans: s.fans + 10, spirit: s.spirit + 15 }) },
            { text: "🙈 Заставить бегать на поле", action: (u, s) => u({ fans: s.fans - 15, teamStamina: s.teamStamina - 20, boardPressure: s.boardPressure + 5 }) },
            { text: "📺 Интеграция аптеки (AD)", rewarded: true, action: (u, s) => u({ fans: s.fans + 20, budget: s.budget + 200000, spirit: s.spirit + 10 }) }
        ]
    },
    {
        title: "СЕРБСКИЙ ВОЯЖ",
        text: "Мэддисон внезапно устал от футбола и улетел в Сербию пить ракию. Команда играет без тренера.",
        choices: [
            { text: "✈️ Вернуться бизнес-классом (-300k)", action: (u, s) => u({ budget: s.budget - 300000, spirit: s.spirit + 10, reputation: s.reputation + 5 }) },
            { text: "🏃 Пусть играют сами, я отдыхаю", action: (u, s) => u({ teamStamina: s.teamStamina - 15, fans: s.fans - 10, reputation: s.reputation - 15 }) },
            { text: "📺 Подрубить треш-стрим с отдыха", rewarded: true, action: (u, s) => u({ fans: s.fans + 25, reputation: s.reputation - 5, budget: s.budget + 300000 }) }
        ]
    },
    {
        title: "СОВЕТЫ ИЗ ЧАТА",
        text: "Чат на Твиче накидал донатов со своими гениальными тактиками. Пытаться их применить?",
        choices: [
            { text: "📢 Сыграть в 'Двойное ложное 9'", action: (u, s) => u({ fans: s.fans + 15, spirit: s.spirit - 10, teamStamina: s.teamStamina - 10 }) },
            { text: "🙈 Послать чат куда подальше", action: (u, s) => u({ reputation: s.reputation - 10, fans: s.fans - 5 }) },
            { text: "📺 Поставить рулетку на тактику", rewarded: true, action: (u, s) => u({ fans: s.fans + 20, budget: s.budget + 150000, spirit: s.spirit + 5 }) }
        ]
    },
    {
        title: "ЗАБАНЕНЫ НА ТВИЧЕ... ТО ЕСТЬ НА ТВ",
        text: "Клуб забанили на федеральном канале за непристойное поведение маскота.",
        choices: [
            { text: "💸 Купить откупную (-200k)", action: (u, s) => u({ budget: s.budget - 200000, reputation: s.reputation + 10 }) },
            { text: "😂 Перейти транслироваться на ВАСД (закрыт)", action: (u, s) => u({ spirit: s.spirit - 15, fans: s.fans - 15 }) },
            { text: "📺 Извиниться и проплатить казино", rewarded: true, action: (u, s) => u({ budget: s.budget + 400000, reputation: s.reputation - 10 }) }
        ]
    },
    {
        title: "МЕТА СОБРАНИЙ",
        text: "Помощник предлагает проводить лекции по лору Фоллаута вместо тактических занятий.",
        choices: [
            { text: "🧠 Блестящая идея", action: (u, s) => u({ spirit: s.spirit + 15, teamStamina: s.teamStamina + 5, boardPressure: s.boardPressure + 5 }) },
            { text: "❌ У нас тут не киберспорт", action: (u, s) => u({ spirit: s.spirit - 5 }) },
            { text: "📺 Продать видео-курс фанатам", rewarded: true, action: (u, s) => u({ budget: s.budget + 300000, fans: s.fans + 10 }) }
        ]
    }
];
