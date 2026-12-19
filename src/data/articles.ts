import type { Localized } from '../core/i18n';

export type Category = 'method' | 'skating' | 'triathlon' | 'strength';

export interface ArticleBlock {
  kind: 'p' | 'h2' | 'ul' | 'quote';
  ru: string | string[];
  en: string | string[];
}

export interface Article {
  slug: string;
  category: Category;
  date: string; // ISO
  readMin: number;
  tags: Localized<string[]>;
  title: Localized<string>;
  excerpt: Localized<string>;
  blocks: ArticleBlock[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'sprint-500-anatomy',
    category: 'skating',
    date: '2026-12-14',
    readMin: 7,
    tags: { ru: ['500 м', 'спринт', 'алактатная мощность'], en: ['500 m', 'sprint', 'alactic power'] },
    title: { ru: 'Спринт 500 м: анатомия 38 секунд', en: 'The 500 m sprint: anatomy of 38 seconds' },
    excerpt: {
      ru: 'Самая короткая дистанция коньков — почти чистая мощность. Разбираем старт, первые 100 метров и единственный вираж, который решает всё.',
      en: 'The shortest race in speed skating is almost pure power. Breaking down the start, the first 100 metres and the single corner that decides everything.',
    },
    blocks: [
      {
        kind: 'p',
        ru: 'Пятьсот метров длятся около 38 секунд — меньше времени, чем нужно, чтобы «поймать» кислород. Дистанцию почти целиком обеспечивают алактатная и лактатная системы: креатинфосфат горит первые 8–10 секунд, дальше подключается гликолиз. Поэтому тренировка спринтера — это тренировка мощности и её удержания, а не «выносливости в целом».',
        en: 'Five hundred metres last around 38 seconds — less time than it takes for oxygen to “catch up”. The race is almost entirely served by the alactic and lactate systems: creatine phosphate burns for the first 8–10 seconds, then glycolysis takes over. Sprint training is therefore about power and power maintenance — not “general endurance”.',
      },
      { kind: 'h2', ru: 'Старт: первые 100 метров решают', en: 'The start: the first 100 m decide' },
      {
        kind: 'p',
        ru: 'Разницу в 0.2 с на выходе из первого виража почти невозможно отыграть. Работа начинается с реакции и первых трёх шагов: короткие, мощные, с давлением лезвия в лёд, а не «частота ради частоты». Низкая посадка и вектор силы назад-вниз — то, что мы ставим месяцами и проверяем по сектору 100 м.',
        en: 'A 0.2 s gap at the exit of the first corner is almost impossible to claw back. The work starts with reaction and the first three steps: short, powerful, with blade pressure into the ice — not “cadence for the sake of cadence”. A low position and a down-and-back force vector is what we build for months and verify by the 100 m split.',
      },
      {
        kind: 'ul',
        ru: [
          'Сила старта: присед, трастовые движения и плиометрика с контролем скорости — энкодер не даёт тяжёлым весам «замедлить» атлета.',
          'Первые шаги отрабатываются отдельными сериями с полным восстановлением: это алактатная работа, усталость здесь враг.',
          'Каждый старт на тренировке замеряется: сектор 100 м — главный индикатор формы спринтера.',
        ],
        en: [
          'Start strength: squats, trap-bar work and plyometrics with velocity control — the encoder stops heavy weights from slowing the athlete down.',
          'First steps are trained in separate sets with full recovery: this is alactic work, fatigue is the enemy here.',
          'Every start is timed: the 100 m split is the sprinter’s key readiness indicator.',
        ],
      },
      { kind: 'h2', ru: 'Вираж и вторая половина', en: 'The corner and the second half' },
      {
        kind: 'p',
        ru: 'На 500 м один вираж на разгоне и один «боевой». Проигрыш чаще всего случается на выходе из второго: атлет «встаёт» из позы, теряет длину толчка и несёт скорость по инерции, а не создаёт её. Мы разбираем вираж по кадрам и секторам, а в сезоне держим 1–2 качественные сессии скорости в неделю — не больше, а лучше.',
        en: 'Over 500 m there is one acceleration corner and one “race” corner. Time is mostly lost at the exit of the second one: the athlete rises out of the position, loses push length and carries speed by inertia instead of producing it. We break the corner down frame by frame and by splits, and keep just 1–2 quality speed sessions a week in season — not more, better.',
      },
      { kind: 'quote', ru: '500 метров выигрываются на выходе из последнего виража.', en: 'The 500 is won at the exit of the final corner.' },
    ],
  },
  {
    slug: 'vbt-velocity-based',
    category: 'strength',
    date: '2026-12-02',
    readMin: 10,
    tags: { ru: ['VBT', 'энкодер', 'авторегуляция'], en: ['VBT', 'encoder', 'autoregulation'] },
    title: { ru: 'VBT: скорость штанги как автопилот нагрузки', en: 'VBT: bar speed as load autopilot' },
    excerpt: {
      ru: 'Процент от максимума не знает, как спортсмен спал. Скорость штанги знает. Как энкодер превращает силовую тренировку в управляемый процесс.',
      en: 'Percentage of your max doesn’t know how the athlete slept. Bar velocity does. How an encoder turns strength training into a controlled process.',
    },
    blocks: [
      {
        kind: 'p',
        ru: 'Классическое назначение нагрузки — проценты от 1ПМ. Проблема: 1ПМ — снимок прошлого месяца, а готовность спортсмена меняется каждый день. Энкодер измеряет то, что происходит прямо сейчас, — скорость каждого повторения. Штанга летит быстрее плана при том же весе — атлет готов больше, чем думал. Медленнее — нагрузка уже выше, чем нужно.',
        en: 'Classic load prescription is percentage of 1RM. The problem: 1RM is a snapshot from last month, while readiness changes daily. The encoder measures what is happening right now — the velocity of every rep. If the bar flies faster than planned at the same weight, the athlete is readier than expected. Slower — the load is already heavier than intended.',
      },
      { kind: 'h2', ru: 'Зоны скорости', en: 'Velocity zones' },
      {
        kind: 'ul',
        ru: [
          '0.3–0.5 м/с — максимальная сила: тяжёлые веса, длинный отдых.',
          '0.5–0.75 м/с — сила-скорость: основа трансфера в спринтерские виды.',
          '0.75–1.0 м/с — скоростно-силовая работа и баллистика.',
          '1.0+ м/с — стартовая скорость и реактивная сила.',
        ],
        en: [
          '0.3–0.5 m/s — maximal strength: heavy weights, long rest.',
          '0.5–0.75 m/s — strength-speed: the core of transfer to sprint events.',
          '0.75–1.0 m/s — speed-strength work and ballistics.',
          '1.0+ m/s — starting speed and reactive strength.',
        ],
      },
      { kind: 'h2', ru: 'Профиль нагрузка–скорость', en: 'The load–velocity profile' },
      {
        kind: 'p',
        ru: 'Тестируем 3–5 точек (например, присед при 60/70/80/90% ожидаемого максимума), строим прямую «вес — скорость» и получаем индивидуальный профиль. По нему оцениваем 1ПМ без проходки и видим прогресс по сдвигу линии: та же скорость при большем весе — сила выросла. У спринтеров дополнительно следим за скоростью при соревновательных углах.',
        en: 'We test 3–5 points (e.g. squat at 60/70/80/90% of the expected max), build the load–velocity line and get an individual profile. It estimates 1RM without a max-out and shows progress as the line shifts: same velocity at a heavier weight means strength has grown. For sprinters we also watch velocity at race-specific joint angles.',
      },
      { kind: 'h2', ru: 'Авторегуляция: стоп-сигнал по потере скорости', en: 'Autoregulation: a stop signal on velocity loss' },
      {
        kind: 'p',
        ru: 'Правило простое: серия заканчивается, когда скорость падает на 20% от лучшей в подходе (для чистой силы — на 10–15%). Это объективный конец работы: два повторения «через не могу» у одного атлета в разные дни — разная физиологическая цена. Так тяжёлые дни остаются тяжёлыми, но не становятся разрушительными.',
        en: 'The rule is simple: the set ends when velocity drops by 20% from the best rep of the set (10–15% for pure strength work). That is an objective end of work: two grinding reps by the same athlete on different days carry a different physiological price. Hard days stay hard without becoming destructive.',
      },
      { kind: 'quote', ru: 'Скорость штанги не врёт. Она просто не умеет.', en: 'Bar velocity doesn’t lie. It simply cannot.' },
    ],
  },
  {
    slug: 'skating-lactate-1000',
    category: 'skating',
    date: '2026-11-18',
    readMin: 8,
    tags: { ru: ['1000 м', 'лактат', 'толерантность'], en: ['1000 m', 'lactate', 'tolerance'] },
    title: { ru: '1000 м: как тренировать лактатную толерантность', en: 'The 1000 m: training lactate tolerance' },
    excerpt: {
      ru: 'Тысяча метров — 70–75 секунд, за которые лактат успевает вырасти до 14–18 ммоль/л. Как научить спортсмена думать, когда горит всё.',
      en: 'A thousand metres — 70–75 seconds during which lactate reaches 14–18 mmol/L. How to teach an athlete to think while everything burns.',
    },
    blocks: [
      {
        kind: 'p',
        ru: 'На 1000 м спортсмен пересекает финиш с закислением, в разы превышающим пороговое. Побеждает не тот, у кого «меньше лактата», а тот, кто умеет работать на высоком уровне закисления и не ломает технику. Толерантность — навык: её тренируют дозированно и контролируют по замерам крови.',
        en: 'Over 1000 m the athlete crosses the line with acidity far beyond threshold. The winner is not whoever has “less lactate”, but whoever can work at high acidity without breaking technique. Tolerance is a skill: it is trained in doses and controlled with blood measurements.',
      },
      { kind: 'h2', ru: 'Модель подготовки', en: 'The preparation model' },
      {
        kind: 'ul',
        ru: [
          'База: аэробная работа и МПК-сессии строят «потолок», от которого отталкивается спринт.',
          'Специальные интервалы: 3–4 отрезка по 300–400 м около соревновательной скорости, отдых 4–6 минут — полный, чтобы качество не падало.',
          'Контроль: лактат через 3–5 минут после отрезка; целевой коридор и его динамика по сезону важнее абсолютных цифр.',
        ],
        en: [
          'Base: aerobic work and VO₂max sessions build the ceiling the sprint pushes against.',
          'Specific intervals: 3–4 reps of 300–400 m around race pace with 4–6 minutes rest — full recovery so quality doesn’t decay.',
          'Control: lactate 3–5 minutes after each rep; the target corridor and its season-long dynamics matter more than absolute numbers.',
        ],
      },
      { kind: 'h2', ru: 'Техника под закислением', en: 'Technique under acidity' },
      {
        kind: 'p',
        ru: 'Главный маркер усталости на последней смене — укорочение толчка и «встающая» посадка. Поэтому в конце тяжёлых отрезков мы не просто терпим: спортсмен выполняет конкретную задачу — длина толчка, ритм, линия. Мозг учится управлять телом в химическом стрессе, и на финише это работает автоматически.',
        en: 'The main fatigue marker on the final lap is a shortening push and a rising position. So at the end of hard reps we don’t just “survive”: the athlete executes a specific task — push length, rhythm, line. The brain learns to drive the body through chemical stress, and at the finish it happens automatically.',
      },
      { kind: 'quote', ru: 'Толерантность — это не привычка страдать. Это навык управлять скоростью, когда страдать хочется.', en: 'Tolerance isn’t getting used to suffering. It’s the skill of controlling speed when suffering is all there is.' },
      {
        kind: 'p',
        ru: 'Важно: лактатная работа — самая дорогая по восстановлению. В мезоцикле она занимает 1–2 сессии, не больше; остальное время спортсмен строит аэробную базу и скорость. Иначе толерантность превращается в перетренированность.',
        en: 'Important: lactate work is the most expensive in recovery terms. In a mesocycle it takes 1–2 sessions, no more; the rest of the time the athlete builds aerobic base and speed. Otherwise tolerance turns into overtraining.',
      },
    ],
  },
  {
    slug: 'triathlon-8020',
    category: 'triathlon',
    date: '2026-11-03',
    readMin: 8,
    tags: { ru: ['80/20', 'поляризация', '1/8 Ironstar'], en: ['80/20', 'polarisation', '1/8 Ironstar'] },
    title: { ru: 'Правило 80/20: поляризация на пути к 1/8 Ironstar', en: 'The 80/20 rule: polarisation toward a 1/8 Ironstar' },
    excerpt: {
      ru: 'Почему любители застревают в «серой зоне» и как распределение 80% лёгко / 20% тяжело разгоняет и бег, и вело.',
      en: 'Why age-groupers stall in the “grey zone” and how an 80% easy / 20% hard split makes both run and bike faster.',
    },
    blocks: [
      {
        kind: 'p',
        ru: 'Исследования Стейлера и практика элитных выносливостей сходятся: примерно 80% времени — низкоинтенсивная работа, 20% — высокая. Любитель почти всегда делает наоборот: его «лёгкие» дни слишком быстрые, а тяжёлые — недостаточно. Средняя зона накапливает усталость, но не даёт ни ударного стимула, ни адаптаций экономичности.',
        en: 'Seiler’s research and elite endurance practice agree: roughly 80% of time at low intensity, 20% at high intensity. Age-groupers almost always do the opposite: their “easy” days are too fast, their hard days not hard enough. The middle zone accumulates fatigue but delivers neither the high-end stimulus nor economy gains.',
      },
      { kind: 'h2', ru: 'Как это выглядит на практике', en: 'What it looks like in practice' },
      {
        kind: 'ul',
        ru: [
          'Лёгкие дни — действительно лёгкие: разговорный темп, пульс ниже аэробного порога, без «догнать группу».',
          'Тяжёлые дни — одно задание: например, 4×4 минуты на уровне МПК на велосипеде или темповые отрезки в беге.',
          'Один длинный низкоинтенсивный блок в неделю на каждом виде — фундамент ударного объёма.',
        ],
        en: [
          'Easy days are genuinely easy: conversational pace, heart rate below the aerobic threshold, no “chasing the group”.',
          'Hard days carry one task: e.g. 4×4 min at VO₂max on the bike or tempo intervals on the run.',
          'One long low-intensity block per week per discipline — the foundation of the high-end work.',
        ],
      },
      { kind: 'h2', ru: 'Специфика 1/8', en: 'The 1/8 specifics' },
      {
        kind: 'p',
        ru: 'Гонка длится чуть больше часа — это работа выше порога, значит готовить нужно порог и МПК, а не марафонскую экономичность любой ценой. За 12–16 недель: 2–3 вело, 3 бега и 2 плавания в неделю, из них тяжёлых — максимум 2–3 сессии суммарно. Остальное — объём на низком пульсе и техника. Подводка: минус 30–40% объёма с сохранением интенсивности за неделю до старта.',
        en: 'The race lasts just over an hour — work above threshold — so the training focus is threshold and VO₂max, not marathon economy at any cost. Over 12–16 weeks: 2–3 bike, 3 run and 2 swim sessions weekly, of which at most 2–3 are hard in total. The rest is low-heart-rate volume and technique. Taper: 30–40% volume reduction with intensity kept, one week out.',
      },
      { kind: 'quote', ru: 'Медленные дни делают возможными быстрые. Быстрые дни делают их нужными.', en: 'Easy days make the fast days possible. Fast days make them matter.' },
    ],
  },
  {
    slug: 'brick-run-after-bike',
    category: 'triathlon',
    date: '2026-10-20',
    readMin: 7,
    tags: { ru: ['brick', 'транзит', 'нейромышечный контроль'], en: ['brick', 'transition', 'neuromuscular control'] },
    title: { ru: 'Бег после велосипеда: цена перехода', en: 'Running off the bike: the cost of transition' },
    excerpt: {
      ru: 'Первые два километра после вело — самые дорогие в гонке. Что происходит с телом и как научить его переключаться быстрее.',
      en: 'The first two kilometres off the bike are the most expensive of the race. What happens inside the body and how to teach it to switch faster.',
    },
    blocks: [
      {
        kind: 'p',
        ru: 'После вело бег «деревянный» не из-за усталости как таковой, а из-за смены паттерна: велосипед — концентрическая работа с фиксированной посадкой, бег — ударная работа с полной амплитудой. Мозгу и мышцам нужно 5–15 минут, чтобы перестроить рекрутинг. Это и есть цена перехода, и её можно уменьшить тренировкой.',
        en: 'The “wooden” run after the bike isn’t fatigue as such — it’s a pattern switch: cycling is concentric work in a fixed position, running is impact work through full range. Brain and muscles need 5–15 minutes to rewire recruitment. That is the transition cost, and it is trainable.',
      },
      { kind: 'h2', ru: 'Что помогает внутри гонки', en: 'What helps inside the race' },
      {
        kind: 'ul',
        ru: [
          'Каденс 90+ в последние 10–15 минут вело: ноги учатся частоте до того, как начнётся бег.',
          'Первый километр бега — на 5–10 секунд/км медленнее целевого темпа, дальше темп «подъедет» сам.',
          'На выходе из транзита: короткий частый шаг, а не попытки сразу включить длинный беговой шаг.',
        ],
        en: [
          'Cadence 90+ in the final 10–15 minutes on the bike: legs learn frequency before the run starts.',
          'First kilometre 5–10 s/km slower than target pace; the pace “arrives” by itself after that.',
          'Out of transition: short quick strides, not forcing a long running stride immediately.',
        ],
      },
      { kind: 'h2', ru: 'Brick-сессии', en: 'Brick sessions' },
      {
        kind: 'p',
        ru: 'Раз в 1–2 недели — связка «вело + бег» без полного восстановления между ними. Классика для 1/8: 40–50 минут вело с включёнными интервалами, затем 10–15 минут бега в соревновательном темпе. Задача — не «убить ноги», а дать нервной системе репетицию переключения. Беговая часть длиннее 20 минут в подводке уже не нужна.',
        en: 'Every 1–2 weeks — a bike-to-run combination with no full recovery between them. A classic for the 1/8: 40–50 min on the bike with intervals included, then 10–15 min of running at race pace. The goal is not to “trash the legs” but to give the nervous system a rehearsal of the switch. Beyond a 20-minute run leg, bricks add little in the taper.',
      },
      { kind: 'quote', ru: 'Транзит — это не только зона между плаванием и вело. Транзит — каждые первые два километра бега.', en: 'Transition isn’t only the zone between swim and bike. Transition is the first two kilometres of every run leg.' },
    ],
  },
  {
    slug: 'pmc-ctl-atl-tsb',
    category: 'method',
    date: '2026-09-15',
    readMin: 8,
    tags: { ru: ['TrainingPeaks', 'PMC', 'подводка'], en: ['TrainingPeaks', 'PMC', 'taper'] },
    title: { ru: 'CTL, ATL, TSB: как читать кривую готовности', en: 'CTL, ATL, TSB: reading the performance curve' },
    excerpt: {
      ru: 'Модель Баннистера внутри TrainingPeaks: форма, усталость и готовность на одном графике. Как пользоваться и где ошибаются чаще всего.',
      en: 'The Banister model inside TrainingPeaks: fitness, fatigue and form on one chart. How to use it and where people most often go wrong.',
    },
    blocks: [
      {
        kind: 'p',
        ru: 'Каждая тренировка получает стоимость (для циклических видов — через TSS: длительность × интенсивность относительно порога). Из этих стоимостей модель Баннистера строит три кривые: хроническую нагрузку (форма), острую (усталость) и их разницу — готовность. Это не «правда о теле», но самый честный журнал того, что ты в него положил.',
        en: 'Every session gets a cost (for endurance sports via TSS: duration × intensity relative to threshold). From these costs the Banister model builds three curves: chronic load (fitness), acute load (fatigue) and their difference — form. It is not “the truth about the body”, but the most honest ledger of what you put into it.',
      },
      { kind: 'h2', ru: 'Три кривые', en: 'The three curves' },
      {
        kind: 'ul',
        ru: [
          'CTL (форма) — экспоненциальное среднее за ~42 дня. Растёт медленно, отражает тренированность.',
          'ATL (усталость) — среднее за ~7 дней. Реагирует на каждую тренировку.',
          'TSB (готовность) = CTL − ATL. Стартовать лучше на слегка положительном значении.',
        ],
        en: [
          'CTL (fitness) — an exponential average over ~42 days. Rises slowly, reflects training status.',
          'ATL (fatigue) — a ~7-day average. Reacts to every session.',
          'TSB (form) = CTL − ATL. Racing is better with a slightly positive value.',
        ],
      },
      { kind: 'h2', ru: 'Подводка: частые ошибки', en: 'Tapering: common mistakes' },
      {
        kind: 'p',
        ru: 'Ошибка №1 — «догнать форму» в последнюю неделю: CTL почти не растёт, а ATL взлетает. Ошибка №2 — полный отдых: форма падает вместе с усталостью, и спортсмен приезжает на старт «пустым». Рабочая схема: за 7–10 дней объём минус 30–40%, интенсивность сохраняется короткими включениями, TSB к дню старта — примерно +10…+25.',
        en: 'Mistake №1 — “cramming fitness” in the last week: CTL barely moves while ATL spikes. Mistake №2 — total rest: fitness drops with fatigue and the athlete arrives “empty”. A working pattern: over the final 7–10 days cut volume by 30–40%, keep intensity with short efforts, and land TSB around +10 to +25 on race day.',
      },
      { kind: 'quote', ru: 'PMC не заменяет ощущения. Он проверяет, не врём ли мы себе об этих ощущениях.', en: 'The PMC doesn’t replace how you feel. It checks whether you’re lying to yourself about how you feel.' },
    ],
  },
  {
    slug: 'periodization-blocks',
    category: 'method',
    date: '2026-10-06',
    readMin: 9,
    tags: { ru: ['периодизация', 'планирование', 'блоки'], en: ['periodisation', 'planning', 'blocks'] },
    title: { ru: 'Периодизация без догм: от линейной модели к блокам', en: 'Periodisation without dogma: from linear to blocks' },
    excerpt: {
      ru: 'Почему классическая линейная периодизация честна для новичков и всё чаще подводит опытных — и как блочная модель решает проблему параллельных качеств.',
      en: 'Why classic linear periodisation is honest for beginners yet increasingly fails experienced athletes — and how block models solve the parallel-qualities problem.',
    },
    blocks: [
      {
        kind: 'p',
        ru: 'Периодизация — это управление утомлением и формой во времени, а не раскрашенный календарь. Любая схема отвечает на один вопрос: как к дню старта выйти на пике, а не рядом с ним. Ответ зависит от стажа спортсмена: то, что работает в первый год, ломается в пятый.',
        en: 'Periodisation is fatigue and form management across time, not a coloured-in calendar. Every scheme answers one question: how to arrive at the peak on race day, not near it. The answer depends on training age: what works in year one breaks down in year five.',
      },
      { kind: 'h2', ru: 'Линейная модель: где она честна', en: 'The linear model: where it is honest' },
      {
        kind: 'ul',
        ru: [
          'Новичок адаптируется почти к любому стимулу — последовательность «объём → интенсивность → подводка» работает сама по себе.',
          'Одно соревновательное качество за мезоцикл снижает риск конфликтов нагрузки.',
          'Простота контроля: меньше переменных — меньше ошибок планирования.',
        ],
        en: [
          'Beginners adapt to almost any stimulus — the volume → intensity → taper sequence works on its own.',
          'One competitive quality per mesocycle reduces load-conflict risk.',
          'Control is simple: fewer variables, fewer planning mistakes.',
        ],
      },
      { kind: 'h2', ru: 'Блоки: концентрат плюс поддержка', en: 'Blocks: concentrate plus support' },
      {
        kind: 'p',
        ru: 'Опытному атлету редкий стимул не даёт адаптации, а работа «всего понемногу» размывает эффект. Блочная модель отвечает концентрированной нагрузкой на одно ведущее качество (2–3 недели) и поддерживающей дозой остальных: одна силовая сессия сохраняет силу месяцами, одно скоростное включение в неделю — скорость. После блока — разгрузка и контрольный тест.',
        en: 'An experienced athlete gets no adaptation from rare stimuli, and “a bit of everything” dilutes the effect. Block models answer with a concentrated load on one leading quality (2–3 weeks) and a maintenance dose of the rest: one strength session holds strength for months, one weekly speed touch keeps speed. After the block — recovery and a control test.',
      },
      { kind: 'quote', ru: 'План — это гипотеза. Тренировка — эксперимент. Данные — рецензия.', en: 'The plan is a hypothesis. The session is the experiment. Data is the peer review.' },
      {
        kind: 'p',
        ru: 'Рабочая деталь: конец каждого блока мы закрываем тестом той же системы, которую грузили. Если кривая сдвинулась — блок сработал и можно строить следующий. Если нет — меняем не спортсмена, а блок.',
        en: 'A working detail: we close each block with a test of the very system that was loaded. If the curve moved — the block worked and the next one can be built. If not — we change the block, not the athlete.',
      },
    ],
  },
  {
    slug: 'squat-for-sprinters',
    category: 'strength',
    date: '2026-08-28',
    readMin: 8,
    tags: { ru: ['присед', 'перенос силы', 'спринт'], en: ['squat', 'strength transfer', 'sprint'] },
    title: { ru: 'Присед для спринтера: сила, которая превращается в скорость', en: 'The squat for sprinters: strength that becomes speed' },
    excerpt: {
      ru: '1.8–2.2 собственного веса в приседе — ориентир спринтера. Что делать ниже этого уровня, что — после, и как перенести силу на лёд.',
      en: '1.8–2.2× bodyweight in the squat is a sprinter’s benchmark. What to do below that level, what to do after — and how to transfer strength to the ice.',
    },
    blocks: [
      {
        kind: 'p',
        ru: 'В коньках сила ценна не сама по себе, а как способность направить импульс в лёд за 0.2–0.3 секунды контакта. Поэтому спринтеру важны не только максимальные килограммы на штанге, но и скорость их приложения — rate of force development. Присед остаётся базой, но строится под перенос.',
        en: 'In skating, strength matters only as the ability to deliver impulse into the ice within a 0.2–0.3 s contact. So for a sprinter it’s not just the kilos on the bar that count, but how fast they are applied — the rate of force development. The squat remains the base, but it is built for transfer.',
      },
      { kind: 'h2', ru: 'Сколько силы достаточно', en: 'How much strength is enough' },
      {
        kind: 'p',
        ru: 'Ориентир для конькобежного спринта — присед порядка 1.8–2.2 собственного веса. Ниже — силе есть куда расти; выше — отдача уменьшается, а восстановление дорожает. Дальше выигрывает не больший максимум, а более быстрое его использование: тяжёлые тройки уступают место скоростно-силовым сериям и прыжковой работе.',
        en: 'A benchmark for skating sprints is a squat around 1.8–2.2× bodyweight. Below that, strength has room to grow; above it, returns shrink and recovery gets expensive. Beyond that point, the win comes not from a bigger max but from using it faster: heavy triples give way to speed-strength sets and jump work.',
      },
      {
        kind: 'ul',
        ru: [
          'Один развивающий день в неделю: тяжёлый присед 3–5×3–5, контроль скорости энкодером.',
          'Один тонизирующий день: 60–70% в высокой скорости, прыжки, баллистика.',
          'Контрастные пары (тяжёлый присед + прыжок) — в подготовительном периоде; ближе к стартам их доля падает.',
        ],
        en: [
          'One development day a week: heavy squat 3–5×3–5, velocity controlled by encoder.',
          'One toning day: 60–70% moved at high velocity, jumps, ballistics.',
          'Contrast pairs (heavy squat + jump) live in the preparation period; their share drops closer to competition.',
        ],
      },
      { kind: 'h2', ru: 'Перенос на лёд', en: 'Transfer to the ice' },
      {
        kind: 'p',
        ru: 'Сила без переноса остаётся залом. Поэтому после силовых блоков мы возвращаем объём специальных имитационных упражнений и спринтов на льду: нервная система должна научиться применять новую силу в соревновательном движении. Правило простое: силовой блок заканчивается там, где начинается качество скорости.',
        en: 'Strength without transfer stays in the gym. That’s why after strength blocks we bring back special imitation drills and on-ice sprints: the nervous system must learn to apply the new strength in the competitive movement. The rule is simple: the strength block ends where speed quality begins.',
      },
      { kind: 'quote', ru: 'Максимум на штанге — это потенциал. Скорость на льду — реализованный потенциал.', en: 'A barbell max is potential. Speed on the ice is realised potential.' },
    ],
  },
];