import type { Localized } from '../core/i18n';

export type Discipline = 'skating' | 'triathlon' | 'strength';

export interface AthleteStat {
  label: Localized<string>;
  value: string;
}

export interface Athlete {
  id: string;
  number: string;
  hue: number;
  discipline: Discipline;
  name: Localized<string>;
  title: Localized<string>;
  achievement: Localized<string>;
  distances: string[];
  stats: AthleteStat[];
  story: Localized<string[]>;
  /** Необязательно: файл в public/photos/... — тогда карточка покажет фото вместо арта. */
  photo?: string;
}

export const ATHLETES: Athlete[] = [
  {
    id: 'anna',
    number: '01',
    hue: 195,
    discipline: 'skating',
    name: { ru: 'Анна В.', en: 'Anna V.' },
    title: { ru: 'Рекордсменка России и области', en: 'National & regional record holder' },
    achievement: { ru: 'Рекорд России на дистанции 500 м', en: 'Russian record over 500 m' },
    distances: ['500 м', '1000 м'],
    stats: [
      { label: { ru: '500 м', en: '500 m' }, value: '38.94' },
      { label: { ru: '1000 м', en: '1000 m' }, value: '1:18.2' },
      { label: { ru: 'Присед', en: 'Squat' }, value: '140 кг' },
    ],
    story: {
      ru: [
        'Анна пришла с хорошей общефизической базой, но «плавающим» виражом: на скорости посадка разваливалась, и треть дистанции проезжалась на инерции. Первую половину сезона мы почти не трогали скорость — ставили технику и строили аэробную базу по ступенчатым лактатным тестам.',
        'Силовую работу перевели на энкодер: тяжёлый присед с контролем скорости и прыжковые серии дали то, чего не хватало старту — мощность без потери частоты. Сектор первых 100 метров за зиму улучшился на 0.4 секунды.',
        'Рекорд сложился из мелочей: стабильная посадка, точный первый шаг и выход из виража без «вставания». Рекорд России и области на 500 м — не потолок, а подтверждение, что методика работает: сейчас строим тысячу.',
      ],
      en: [
        'Anna arrived with a solid physical base but a corner that “floated”: at speed her position collapsed and a third of the race was ridden on inertia. For the first half of the season we barely touched speed — we rebuilt technique and built the aerobic base off lactate ramp tests.',
        'Strength work moved to the encoder: heavy squats with velocity control plus jump series delivered exactly what the start lacked — power without losing frequency. The first-100-m split improved by 0.4 s over the winter.',
        'The record was built from small things: a stable position, a precise first step and a corner exit without rising up. The national and regional record over 500 m is not a ceiling but proof the method works: now we are building the 1000.',
      ],
    },
  },
  {
    id: 'maxim',
    number: '02',
    hue: 218,
    discipline: 'skating',
    name: { ru: 'Максим О.', en: 'Maxim O.' },
    title: { ru: 'Призёр чемпионата мира среди юниоров', en: 'Junior World Championships medallist' },
    achievement: { ru: 'Медаль чемпионата мира среди юниоров', en: 'Junior World Championships medal' },
    distances: ['500 м', '1000 м'],
    stats: [
      { label: { ru: '500 м', en: '500 m' }, value: '36.9' },
      { label: { ru: 'Старт 100 м', en: 'First 100 m' }, value: '9.8 с' },
      { label: { ru: 'Пиковая мощность', en: 'Peak power' }, value: '1740 Вт' },
    ],
    story: {
      ru: [
        'Максим всегда был мощным: лучший старт в группе, лучшая пиковая мощность. Но на пьедесталах он оказывался не всегда — вторую половину дистанции «съедал» вираж, на котором терялась длина толчка. Мы разобрали его по кадрам и по секторам: проблема была не в силе, а в её применении на дуге.',
        'Сезон строился вокруг алактатных серий с полным восстановлением и силовой работы с правилом потери скорости 15%. Никаких «работ через усталость» в скоростной день: качество — единственный критерий.',
        'К чемпионату мира подошли на пике: личный рекорд на 500 м и медаль. Главная деталь того старта — лучший выход из виража в его карьере, то самое место, где раньше терялись секунды.',
      ],
      en: [
        'Maxim was always powerful: the best start in the group, the best peak power. But podiums were inconsistent — the second half of the race was “eaten” by a corner where push length disappeared. We broke it down frame by frame and by splits: the problem was not strength but its application on the curve.',
        'The season was built around alactic series with full recovery and strength work with a 15% velocity-loss rule. No “training through fatigue” on speed days: quality was the only criterion.',
        'He peaked for the World Championships: a personal best over 500 m and a medal. The detail of that race — the best corner exit of his career, the very place where seconds used to leak.',
      ],
    },
  },
  {
    id: 'sofia',
    number: '03',
    hue: 305,
    discipline: 'skating',
    name: { ru: 'София Л.', en: 'Sofia L.' },
    title: { ru: 'Призёр Кубка мира среди юниоров', en: 'Junior World Cup medallist' },
    achievement: { ru: 'Медаль этапа Кубка мира среди юниоров', en: 'Junior World Cup stage medal' },
    distances: ['1000 м', '1500 м'],
    stats: [
      { label: { ru: '1000 м', en: '1000 m' }, value: '1:19.5' },
      { label: { ru: '1500 м', en: '1500 m' }, value: '2:06.4' },
      { label: { ru: 'Лактат на пороге', en: 'Threshold lactate' }, value: '4.0 ммоль/л' },
    ],
    story: {
      ru: [
        'София — дистанция «средней боли»: тысяча и полторы. Её слабым местом был третий круг: темп падал, и вместе с ним падало место. Мы построили сезон вокруг поляризации — много спокойной работы и дозированные лактатные серии с обязательным замером крови после каждой.',
        'Ключевой сдвиг — негативные сплиты в контрольных прокатах: вторая половина дистанции стала быстрее первой. Для этого пришлось научиться держать длину толчка на фоне закисления — отдельный навык, который тренируется, как техника.',
        'Медаль Кубка мира — результат стабильности: за сезон София ни разу не провалила вторую половину дистанции. Цифры лактата на пороге, которые мы отслеживали с октября, сдвинулись ровно туда, куда планировали.',
      ],
      en: [
        'Sofia races the “medium pain” distances: 1000 and 1500. Her weak point was the third lap — pace dropped, and so did her position. We built the season around polarisation: plenty of calm work and dosed lactate series with mandatory blood measurement after each.',
        'The key shift was negative splits in control runs: the second half of the race became faster than the first. That required learning to hold push length under acidity — a separate skill, trained like technique.',
        'The World Cup medal was the result of consistency: Sofia never once lost the second half of a race all season. Her threshold lactate numbers, tracked since October, moved exactly where planned.',
      ],
    },
  },
  {
    id: 'viktoria',
    number: '04',
    hue: 42,
    discipline: 'skating',
    name: { ru: 'Виктория М.', en: 'Viktoria M.' },
    title: { ru: 'Чемпионка России среди юниоров — 3000 м', en: 'Russian junior champion — 3000 m' },
    achievement: { ru: 'Золото юниорского чемпионата на 3000 м', en: 'Junior national gold over 3000 m' },
    distances: ['1500 м', '3000 м'],
    stats: [
      { label: { ru: '3000 м', en: '3000 m' }, value: '4:21.6' },
      { label: { ru: 'Круг 400 м', en: '400 m lap' }, value: '35.0 с' },
      { label: { ru: 'МПК (оценка)', en: 'VO₂max (est.)' }, value: '58 мл/кг/мин' },
    ],
    story: {
      ru: [
        'Три тысячи метров у юниоров выигрывает не самая быстрая, а самая ровная. Виктория пришла с хорошей скоростью, но без аэробного фундамента: после второго километра круги «сыпались» по секунде. Мы начали с базы — объём на низком пульсе и контроль по лактату, чтобы каждая спокойная тренировка была действительно спокойной.',
        'Когда фундамент лёг, добавили две острые сессии в неделю: МПК-интервалы на льду и темповые блоки. Экономичность стала главным проектом: меньше движений впустую — больше метров на тот же пульс.',
        'Чемпионский забег был исполнен по плану: ровные круги по 35 секунд и финишное ускорение, на которое остались силы. Это победа методики: ровный темп тренируется так же, как скорость.',
      ],
      en: [
        'The junior 3000 is won not by the fastest but by the most even. Viktoria arrived with good speed but no aerobic foundation: after two kilometres her laps were crumbling by a second. We started with base work — low-heart-rate volume with lactate control so every easy session stayed genuinely easy.',
        'Once the foundation settled in, we added two sharp sessions a week: VO₂max intervals on ice and tempo blocks. Economy became the main project: fewer wasted movements, more metres at the same heart rate.',
        'The championship race was executed to plan: even 35-second laps and a final acceleration with something left in the tank. That is a methodology win: even pacing is trainable just like speed.',
      ],
    },
  },
  {
    id: 'artem',
    number: '05',
    hue: 95,
    discipline: 'skating',
    name: { ru: 'Артём С.', en: 'Artem S.' },
    title: { ru: 'Победитель первенства России', en: 'Russian junior national winner' },
    achievement: { ru: 'Победа на первенстве России после травмы', en: 'National win after injury' },
    distances: ['500 м'],
    stats: [
      { label: { ru: '500 м', en: '500 m' }, value: '37.4' },
      { label: { ru: 'Присед @0.75 м/с', en: 'Squat @0.75 m/s' }, value: '160 кг' },
      { label: { ru: 'Возвращение', en: 'Comeback' }, value: '9 месяцев' },
    ],
    story: {
      ru: [
        'Артём потерял сезон из-за травмы колена. Возвращение спринтера после травмы — двойная задача: вернуть силу, не потеряв качество движения, и не «догнать» потерянное за месяц. Мы сознательно выбрали медленный путь.',
        'Силовая строилась на VBT: от лёгких весов в высокой скорости к тяжёлым — только когда профиль нагрузка–скорость показал, что колено держит нагрузку. Никаких проходок на максимум до полного восстановления: 1ПМ оценивали по линии, а не по риску.',
        'Через девять месяцев после травмы Артём выиграл первенство России. Главный урок той истории: авторегуляция — это не про «сегодня можно меньше», это про то, чтобы завтра было возможно больше.',
      ],
      en: [
        'Artem lost a season to a knee injury. Bringing a sprinter back is a double task: rebuild strength without losing movement quality, and resist the urge to “catch up” in a month. We deliberately chose the slow road.',
        'Strength work ran on VBT: from light weights at high velocity to heavy ones — only when the load–velocity profile showed the knee could carry the load. No max-outs until full recovery: 1RM was estimated from the line, not from risk.',
        'Nine months after the injury, Artem won the national championships. The lesson of that story: autoregulation isn’t about “less today”, it’s about making “more” possible tomorrow.',
      ],
    },
  },
  {
    id: 'denis',
    number: '06',
    hue: 330,
    discipline: 'triathlon',
    name: { ru: 'Денис К.', en: 'Denis K.' },
    title: { ru: 'Из коньков — в триатлон', en: 'From speed skating to triathlon' },
    achievement: { ru: 'Первый сезон в триатлоне: подиумы региональных стартов', en: 'First triathlon season: regional podiums' },
    distances: ['1/8 Ironstar', 'Sprint'],
    stats: [
      { label: { ru: '1/8 Ironstar', en: '1/8 Ironstar' }, value: '1:21:40' },
      { label: { ru: 'Вело 40 км', en: 'Bike 40 km' }, value: '1:04:20' },
      { label: { ru: 'FTP', en: 'FTP' }, value: '265 Вт' },
    ],
    story: {
      ru: [
        'Денис много лет выступал в коньках и решил перенести свою мощность в триатлон. Перенос оказался не автоматическим: велосипед «поехал» быстро, а вот бег после конькобежной биомеханики потребовал перестройки шага с нуля.',
        'Мы использовали то, что уже было измерено: конькобежные тесты мощности дали стартовую точку для FTP, от неё построили зоны на велосипеде. Бег начали с поляризации и коротких связок «вело + бег», чтобы переход после транзита перестал стоить минуту темпа.',
        'Первый сезон принёс 1:21 на 1/8 и подиумы региональных стартов. Следующая цель — 1:15. Хороший пример того, как данные из одного вида спорта сокращают путь в другом.',
      ],
      en: [
        'Denis raced skating for years and decided to carry his power into triathlon. The transfer wasn’t automatic: the bike went fast right away, but running after skating biomechanics required rebuilding the stride from scratch.',
        'We used what was already measured: skating power tests gave the starting point for FTP, and the bike zones were built from there. The run started with polarisation and short bike-to-run bricks, so the transition stopped costing a minute of pace.',
        'The first season brought a 1:21 at the 1/8 and regional podiums. Next goal — 1:15. A good example of data from one sport shortening the road in another.',
      ],
    },
  },
];