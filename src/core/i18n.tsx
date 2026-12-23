import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export type Lang = 'ru' | 'en';
export interface Localized<T> { ru: T; en: T }
type Dict = Record<string, string>;

const ru: Dict = {
  'nav.home': 'Главная',
  'nav.about': 'О тренере',
  'nav.athletes': 'Спортсмены',
  'nav.blog': 'Sport Science',
  'nav.contact': 'Контакты',
  'nav.cta': 'Начать',

  'lang.aria': 'Язык сайта',
  'theme.toLight': 'Включить светлую тему',
  'theme.toDark': 'Включить тёмную тему',
  'menu.aria.open': 'Открыть меню',
  'menu.aria.close': 'Закрыть меню',
  'backtop.aria': 'Наверх',

  'toast.linkCopied': 'Ссылка скопирована',
  'toast.mailOpened': 'Почтовый клиент открыт — письмо готово к отправке',

  'hero.kicker': 'SPORT SCIENCE · COACHING · С 2008',
  'hero.t1': 'Тренирую скорость.',
  'hero.t2': 'Строю выносливость.',
  'hero.lead':
    'Тренер высшей категории. 30 лет в спорте, 18 лет тренерской практики: конькобежный спринт, триатлон, силовая подготовка. Методика, физиология и данные — от лактата и энкодера до TrainingPeaks.',
  'hero.cta1': 'Обсудить сотрудничество',
  'hero.cta2': 'Читать Sport Science',
  'hero.scroll': 'Скролл',
  'hero.live': 'LIVE',
  'hero.hr': 'ЧСС',
  'hero.hrUnit': 'уд/мин',
  'hero.lac': 'Лактат',
  'hero.lacUnit': 'ммоль/л',
  'hero.pwr': 'Мощность',
  'hero.pwrUnit': 'Вт',
  'hero.spd': 'Скорость',
  'hero.spdUnit': 'м/с',

  'stats.badge': 'Высшая тренерская категория',
  'stat1.l': 'лет в спорте',
  'stat2.l': 'лет тренерской практики',
  'stat3.l': 'титульных спортсменов',
  'stat4.l': 'метров — дистанция юниорской чемпионки',

  'services.kicker': 'Направления',
  'services.title': 'Направления работы',
  'services.lead':
    'Четыре направления, один принцип: каждая тренировка должна объясняться физиологией и подтверждаться цифрами.',
  's1.t': 'Конькобежный спорт',
  's1.d': 'Спринт 100–1000 м: старт, разгон, вираж и пик формы к главному старту.',
  's1.b1': 'Алактатная и лактатная мощность',
  's1.b2': 'Техника старта и разгона',
  's1.b3': 'Подготовка к пиковым стартам',
  's1.b4': 'Контроль по секторам и скорости круга',
  's2.t': 'Триатлон и циклические виды',
  's2.d': 'Плавание, велосипед, бег: пороговые модели, поляризация 80/20 и точное питание на дистанции.',
  's2.b1': 'Спринт и 1/8 Ironstar',
  's2.b2': 'Пороговые и VO₂max-сессии',
  's2.b3': 'Brick-тренировки',
  's2.b4': 'Питание и гидратация',
  's3.t': 'Силовая подготовка',
  's3.d': 'Сила, которая превращается в скорость: профили нагрузка–скорость, авторегуляция и точный перенос в спорт.',
  's3.b1': 'VBT-контроль каждого повтора',
  's3.b2': 'Профиль нагрузка–скорость',
  's3.b3': 'Максимальная сила → мощность',
  's3.b4': 'Профилактика травм',
  's4.t': 'Лаборатория и аналитика',
  's4.d': 'Ступенчатые тесты, анализы крови в динамике и спортивный софт — чтобы тренировать не ощущения, а системы.',
  's4.b1': 'Лактатные ступенчатые тесты',
  's4.b2': 'Интерпретация анализов крови',
  's4.b3': 'TrainingPeaks · GoldenCheetah',
  's4.b4': 'PMC: CTL · ATL · TSB',

  'lab.kicker': 'Живая лаборатория',
  'lab.title': 'Лактатная лаборатория',
  'lab.lead':
    'Смоделируй нагрузку: двигай интенсивность и смотри, как реагируют лактат, пульс и зоны. Три профиля — велосипед, бег, коньки.',
  'lab.bike': 'Вело',
  'lab.run': 'Бег',
  'lab.skate': 'Коньки',
  'lab.intensity': 'Интенсивность',
  'lab.load': 'Нагрузка',
  'lab.watts': 'Вт',
  'lab.pace': 'мин/км',
  'lab.lac': 'Лактат',
  'lab.hr': 'ЧСС',
  'lab.zone': 'Зона',
  'lab.rpe': 'RPE',
  'lab.tte': 'До истощения',
  'lab.z1': 'Восстановление',
  'lab.z2': 'Аэробная',
  'lab.z3': 'Темповая',
  'lab.z4': 'Порог',
  'lab.z5': 'МПК',
  'lab.pct': '% от порога',
  'lab.axisX': 'интенсивность, % от ПАНО',
  'lab.axisY': 'лактат, ммоль/л',
  'lab.threshold': 'ПАНО ≈ 4.0 ммоль/л',
  'lab.marker': 'текущая точка',
  'lab.note': 'Модель оценочная: точные зоны определяются только индивидуальным тестированием.',

  'method.kicker': 'Метод',
  'method.title': 'Как строится процесс',
  'm1.t': 'Диагностика',
  'm1.d': 'Тесты, анализы, история нагрузок. Понять, где спортсмен сейчас, прежде чем вести его куда-то.',
  'm2.t': 'План',
  'm2.d': 'Периодизация под календарь стартов: объём, интенсивность и восстановление по фазам.',
  'm3.t': 'Контроль',
  'm3.d': 'Пульс, лактат, скорость штанги, PMC в TrainingPeaks — каждая тренировка оставляет данные.',
  'm4.t': 'Коррекция',
  'm4.d': 'Данные решают: план меняется по факту готовности, а не по традиции.',

  'team.kicker': 'Команда',
  'team.title': 'Спортсмены, которые дошли до пьедестала',
  'team.all': 'Все истории',
  'news.kicker': 'Блог',
  'news.title': 'Свежее в Sport Science',
  'news.all': 'Все статьи',

  'quote.text': 'Наука объясняет, почему тренировка работает. Цифры доказывают, что она сработала.',
  'quote.author': 'kulikoVcoach',

  'contact.kicker': 'Контакты',
  'contact.title': 'Обсудим твой сезон',
  'contact.lead':
    'Расскажи о себе, виде спорта и цели — предложу формат: разовая консультация, аудит данных или полное ведение.',
  'form.name': 'Имя',
  'form.namePh': 'Как к тебе обращаться?',
  'form.sport': 'Вид спорта',
  'form.opt.skating': 'Конькобежный спорт',
  'form.opt.tri': 'Триатлон',
  'form.opt.strength': 'Силовая подготовка',
  'form.opt.other': 'Другое',
  'form.goal': 'Цель',
  'form.goalPh': 'Например: выйти на 280 Вт на пороге к маю…',
  'form.send': 'Отправить заявку',
  'form.hint': 'Отвечаю лично, обычно в течение 24 часов.',
  'contact.or': 'или напиши напрямую',

  'footer.tag': 'Скорость. Выносливость. Наука.',
  'footer.site': 'Разделы',
  'footer.cats': 'Категории блога',
  'footer.contacts': 'Контакты',
  'footer.rights': 'Все права защищены.',
  'footer.made': 'Сделано на данных, пульсе и кофеине.',

  'about.kicker': 'О тренере',
  'about.title': 'Тренер высшей категории',
  'about.p1':
    'Я в спорте 30 лет. Начинал с конькобежного спорта — там, где цена ошибки измеряется сотыми секунды, а результат куётся на грани алактатной мощности.',
  'about.p2':
    'С 2008 года тренирую: подготовил призёров и победителей первенств и чемпионатов России, рекордсменку России и области, призёра чемпионата мира и Кубка мира среди юниоров, чемпионку среди юниоров на дистанции 3000 метров. Сегодня сам выхожу на старт триатлонных гонок — и проверяю методику на себе.',
  'about.p3':
    'Мой инструментарий — физиология и данные: ступенчатые лактатные тесты, энкодер для скорости штанги, интерпретация анализов крови, аналитика в TrainingPeaks и GoldenCheetah. Не строчки в резюме, а рабочие инструменты каждой недели.',
  'about.cta': 'Задать вопрос',
  'about.journey': 'Путь',
  'tl1.t': 'Первый лёд',
  'tl1.d': 'Начало пути в конькобежном спорте: характер, техника и первые отыгранные секунды.',
  'tl2.t': 'Начало тренерской практики',
  'tl2.d': 'Первые группы, первая методика, первые секунды спортсменов.',
  'tl3.t': 'Высшая категория',
  'tl3.d': 'Уровень подтверждён официально: высшая тренерская категория.',
  'tl4.t': 'Юниоры мирового уровня',
  'tl4.d': 'Пьедесталы чемпионата мира и Кубка мира среди юниоров, рекорды России и области.',
  'tl5.t': 'Сегодня',
  'tl5.d': 'Триатлон, спортивная наука и блог: методика, проверенная на себе и на цифрах.',

  'ach.kicker': 'Результаты',
  'ach.title': 'Подготовлено за годы работы',
  'ach1': 'Призёры и победители первенств и чемпионатов России',
  'ach2': 'Рекордсменка России и области',
  'ach3': 'Призёр чемпионата мира среди юниоров',
  'ach4': 'Призёр Кубка мира среди юниоров',
  'ach5': 'Чемпионка среди юниоров на дистанции 3000 м',

  'tools.kicker': 'Инструменты',
  'tools.title': 'Лаборатория в работе',
  'tools.lead':
    'Оборудование и софт — не украшение, а источник решений: каждый тест отвечает на конкретный вопрос плана.',
  't1.t': 'Лактатный анализ',
  't1.d': 'Ступенчатые тесты и кривые лактата: точные зоны и ПАНО вместо формул из интернета.',
  't2.t': 'Энкодер · VBT',
  't2.d': 'Скорость каждого повтора штанги, профиль нагрузка–скорость и авторегуляция без проходок на максимум.',
  't3.t': 'Анализы крови',
  't3.d': 'Ферритин, гемоглобин, КФК, гормоны — интерпретация в динамике, а не разовые «нормы».',
  't4.t': 'TrainingPeaks · GoldenCheetah',
  't4.d': 'PMC, кривая мощности, CP и W′: форма, свежесть и готовность к стартовому дню.',

  'pr.kicker': 'Принципы',
  'pr.title': 'Принципы',
  'pr1.t': 'Данные вместо догм',
  'pr1.d': 'План меняется, когда меняются цифры готовности.',
  'pr2.t': 'Индивидуализация',
  'pr2.d': 'Один и тот же тест даёт разным людям разные ответы.',
  'pr3.t': 'Долгосрочное развитие',
  'pr3.d': 'Пьедесталы строятся годами, а не одной ударной неделей.',
  'pr4.t': 'Здоровье — первый актив',
  'pr4.d': 'Ни одна медаль не стоит перегруженного сердца.',

  'athletes.kicker': 'Команда',
  'athletes.title': 'Истории спортсменов',
  'athletes.lead': 'Работа со спортсменами — от диагностики до пьедестала.',
  'athletes.note': 'Имена части спортсменов изменены по этическим соображениям — результаты реальны.',
  'athletes.filter.all': 'Все',
  'athlete.read': 'Читать историю',
  'athlete.close': 'Закрыть',
  'athlete.next': 'Следующая история',
  'athlete.records': 'Ключевые показатели',

  'blog.kicker': 'Блог',
  'blog.title': 'Sport Science',
  'blog.lead': 'Методика, физиология и практика тренировок: без мифов, с цифрами.',
  'blog.all': 'Все',
  'blog.search': 'Поиск по статьям…',
  'blog.sort.new': 'Сначала новые',
  'blog.sort.old': 'Сначала старые',
  'blog.sort.read': 'По времени чтения',
  'blog.results': 'Найдено',
  'blog.min': 'мин',
  'blog.empty.title': 'Ничего не нашлось',
  'blog.empty.text': 'Попробуй изменить запрос или сбросить фильтры.',
  'blog.reset': 'Сбросить фильтры',

  'cat.method': 'Методика',
  'cat.skating': 'Конькобежный спорт',
  'cat.triathlon': 'Триатлон',
  'cat.strength': 'Силовые',

  'article.back': 'Все статьи',
  'article.next': 'Следующая',
  'article.prev': 'Предыдущая',
  'article.related': 'Ещё по теме',
  'article.copy': 'Скопировать ссылку',
  'article.tg': 'Поделиться в Telegram',
  'article.tags': 'Теги',
  'article.notFound': 'Статья не найдена',
  'article.notFoundText': 'Возможно, ссылка устарела.',

  'nf.title': '404 — ты вне зон',
  'nf.text': 'Такой страницы нет. Вернись в тренировочную зону.',
  'nf.home': 'На главную',
};

const en: Dict = {
  'nav.home': 'Home',
  'nav.about': 'Coach',
  'nav.athletes': 'Athletes',
  'nav.blog': 'Sport Science',
  'nav.contact': 'Contact',
  'nav.cta': 'Start',

  'lang.aria': 'Site language',
  'theme.toLight': 'Switch to light theme',
  'theme.toDark': 'Switch to dark theme',
  'menu.aria.open': 'Open menu',
  'menu.aria.close': 'Close menu',
  'backtop.aria': 'Back to top',

  'toast.linkCopied': 'Link copied',
  'toast.mailOpened': 'Mail client opened — your message is ready to send',

  'hero.kicker': 'SPORT SCIENCE · COACHING · SINCE 2008',
  'hero.t1': 'I coach speed.',
  'hero.t2': 'I engineer endurance.',
  'hero.lead':
    'Elite-category coach. 30 years in sport, 18 years of coaching: speed skating sprints, triathlon, strength & conditioning. Methodology, physiology and data — from lactate and encoder to TrainingPeaks.',
  'hero.cta1': 'Start coaching',
  'hero.cta2': 'Read Sport Science',
  'hero.scroll': 'Scroll',
  'hero.live': 'LIVE',
  'hero.hr': 'HR',
  'hero.hrUnit': 'bpm',
  'hero.lac': 'Lactate',
  'hero.lacUnit': 'mmol/L',
  'hero.pwr': 'Power',
  'hero.pwrUnit': 'W',
  'hero.spd': 'Speed',
  'hero.spdUnit': 'm/s',

  'stats.badge': 'Elite coaching category',
  'stat1.l': 'years in sport',
  'stat2.l': 'years of coaching practice',
  'stat3.l': 'title-winning athletes',
  'stat4.l': 'metres — the junior champion’s distance',

  'services.kicker': 'Disciplines',
  'services.title': 'What I coach',
  'services.lead':
    'Four disciplines, one principle: every session must be explained by physiology and proven by numbers.',
  's1.t': 'Speed skating',
  's1.d': 'Sprints 100–1000 m: start, acceleration, cornering and peaking for the race that matters.',
  's1.b1': 'Alactic & lactate power',
  's1.b2': 'Start & acceleration technique',
  's1.b3': 'Peaking for key competitions',
  's1.b4': 'Split & lap-speed control',
  's2.t': 'Triathlon & endurance',
  's2.d': 'Swim, bike, run: threshold models, 80/20 polarisation and precise race fueling.',
  's2.b1': 'Sprint & 1/8 Ironstar',
  's2.b2': 'Threshold & VO₂max sessions',
  's2.b3': 'Brick sessions',
  's2.b4': 'Fueling & hydration',
  's3.t': 'Strength & conditioning',
  's3.d': 'Strength that turns into speed: load–velocity profiling, autoregulation and precise transfer to sport.',
  's3.b1': 'VBT control of every rep',
  's3.b2': 'Load–velocity profile',
  's3.b3': 'Max strength → power',
  's3.b4': 'Injury prevention',
  's4.t': 'Lab & analytics',
  's4.d': 'Ramp tests, blood panels in dynamics and sport software — so we train systems, not feelings.',
  's4.b1': 'Lactate ramp tests',
  's4.b2': 'Blood panel interpretation',
  's4.b3': 'TrainingPeaks · GoldenCheetah',
  's4.b4': 'PMC: CTL · ATL · TSB',

  'lab.kicker': 'Live lab',
  'lab.title': 'The lactate lab',
  'lab.lead':
    'Model the load: drag the intensity and watch lactate, heart rate and zones respond. Three profiles — bike, run, skate.',
  'lab.bike': 'Bike',
  'lab.run': 'Run',
  'lab.skate': 'Skate',
  'lab.intensity': 'Intensity',
  'lab.load': 'Load',
  'lab.watts': 'W',
  'lab.pace': 'min/km',
  'lab.lac': 'Lactate',
  'lab.hr': 'HR',
  'lab.zone': 'Zone',
  'lab.rpe': 'RPE',
  'lab.tte': 'To exhaustion',
  'lab.z1': 'Recovery',
  'lab.z2': 'Aerobic',
  'lab.z3': 'Tempo',
  'lab.z4': 'Threshold',
  'lab.z5': 'VO₂max',
  'lab.pct': '% of threshold',
  'lab.axisX': 'intensity, % of threshold',
  'lab.axisY': 'lactate, mmol/L',
  'lab.threshold': 'OBLA ≈ 4.0 mmol/L',
  'lab.marker': 'current point',
  'lab.note': 'The model is an estimate: precise zones come only from individual testing.',

  'method.kicker': 'Method',
  'method.title': 'How the process works',
  'm1.t': 'Diagnostics',
  'm1.d': 'Tests, blood work, training history. Understand where the athlete is before leading them anywhere.',
  'm2.t': 'The plan',
  'm2.d': 'Periodisation built around the race calendar: volume, intensity and recovery, phase by phase.',
  'm3.t': 'Control',
  'm3.d': 'Heart rate, lactate, bar speed, PMC in TrainingPeaks — every session leaves data.',
  'm4.t': 'Adjustment',
  'm4.d': 'Data decides: the plan follows readiness, not tradition.',

  'team.kicker': 'The squad',
  'team.title': 'Athletes who reached the podium',
  'team.all': 'All stories',
  'news.kicker': 'Blog',
  'news.title': 'Latest in Sport Science',
  'news.all': 'All articles',

  'quote.text': 'Science explains why a session works. Data proves that it did.',
  'quote.author': 'kulikoVcoach',

  'contact.kicker': 'Contact',
  'contact.title': 'Let’s plan your season',
  'contact.lead':
    'Tell me about yourself, your sport and your goal — I’ll suggest a format: one-off consultation, data audit or full coaching.',
  'form.name': 'Name',
  'form.namePh': 'How should I address you?',
  'form.sport': 'Sport',
  'form.opt.skating': 'Speed skating',
  'form.opt.tri': 'Triathlon',
  'form.opt.strength': 'Strength training',
  'form.opt.other': 'Other',
  'form.goal': 'Goal',
  'form.goalPh': 'E.g. reach 280 W at threshold by May…',
  'form.send': 'Send request',
  'form.hint': 'I reply personally, usually within 24 hours.',
  'contact.or': 'or reach out directly',

  'footer.tag': 'Speed. Endurance. Science.',
  'footer.site': 'Site',
  'footer.cats': 'Blog categories',
  'footer.contacts': 'Contact',
  'footer.rights': 'All rights reserved.',
  'footer.made': 'Built on data, heartbeats and caffeine.',

  'about.kicker': 'About',
  'about.title': 'Elite category coach',
  'about.p1':
    'I have been in sport for 30 years. I started in speed skating — where mistakes cost hundredths of a second and results are forged at the edge of alactic power.',
  'about.p2':
    'I have been coaching since 2008: Russian championship winners and medallists, a national and regional record holder, a junior World Championships and World Cup medallist, and a junior champion over 3000 metres. Today I race triathlons myself — and test every method on my own body.',
  'about.p3':
    'My toolkit is physiology and data: lactate ramp tests, a bar-speed encoder, blood panel interpretation, analytics in TrainingPeaks and GoldenCheetah. Not résumé lines — my weekly working tools.',
  'about.cta': 'Ask a question',
  'about.journey': 'The journey',
  'tl1.t': 'First ice',
  'tl1.d': 'The start in speed skating: character, technique and the first seconds shaved off.',
  'tl2.t': 'Coaching begins',
  'tl2.d': 'First groups, first methodology, first seconds gained by athletes.',
  'tl3.t': 'Elite category',
  'tl3.d': 'The level officially confirmed: the highest coaching category.',
  'tl4.t': 'World-level juniors',
  'tl4.d': 'Junior World Championships and World Cup podiums, national and regional records.',
  'tl5.t': 'Today',
  'tl5.d': 'Triathlon, sport science and the blog: methodology tested on myself and on numbers.',

  'ach.kicker': 'Results',
  'ach.title': 'Athletes prepared over the years',
  'ach1': 'Russian championship winners and medallists',
  'ach2': 'National and regional record holder',
  'ach3': 'Junior World Championships medallist',
  'ach4': 'Junior World Cup medallist',
  'ach5': 'Junior champion over 3000 m',

  'tools.kicker': 'Toolkit',
  'tools.title': 'The lab at work',
  'tools.lead':
    'Equipment and software are not decoration — they answer specific questions of the plan.',
  't1.t': 'Lactate analysis',
  't1.d': 'Ramp tests and lactate curves: precise zones and thresholds instead of internet formulas.',
  't2.t': 'Encoder · VBT',
  't2.d': 'Bar speed of every rep, load–velocity profiling and autoregulation without max-outs.',
  't3.t': 'Blood panels',
  't3.d': 'Ferritin, haemoglobin, CK, hormones — interpreted in dynamics, not one-off “norms”.',
  't4.t': 'TrainingPeaks · GoldenCheetah',
  't4.d': 'PMC, power curve, CP and W′: fitness, freshness and race-day readiness.',

  'pr.kicker': 'Principles',
  'pr.title': 'Principles',
  'pr1.t': 'Data over dogma',
  'pr1.d': 'The plan changes when readiness numbers change.',
  'pr2.t': 'Individualisation',
  'pr2.d': 'The same test gives different people different answers.',
  'pr3.t': 'Long-term development',
  'pr3.d': 'Podiums are built over years, not one heroic week.',
  'pr4.t': 'Health is the first asset',
  'pr4.d': 'No medal is worth an overloaded heart.',

  'athletes.kicker': 'The squad',
  'athletes.title': 'Athlete stories',
  'athletes.lead': 'Working with athletes — from diagnostics to the podium.',
  'athletes.note': 'Some names are changed for ethical reasons — the results are real.',
  'athletes.filter.all': 'All',
  'athlete.read': 'Read the story',
  'athlete.close': 'Close',
  'athlete.next': 'Next story',
  'athlete.records': 'Key metrics',

  'blog.kicker': 'Blog',
  'blog.title': 'Sport Science',
  'blog.lead': 'Training methodology, physiology and practice: no myths, with numbers.',
  'blog.all': 'All',
  'blog.search': 'Search articles…',
  'blog.sort.new': 'Newest first',
  'blog.sort.old': 'Oldest first',
  'blog.sort.read': 'By read time',
  'blog.results': 'Found',
  'blog.min': 'min',
  'blog.empty.title': 'Nothing found',
  'blog.empty.text': 'Try a different query or reset the filters.',
  'blog.reset': 'Reset filters',

  'cat.method': 'Methodology',
  'cat.skating': 'Speed skating',
  'cat.triathlon': 'Triathlon',
  'cat.strength': 'Strength',

  'article.back': 'All articles',
  'article.next': 'Next',
  'article.prev': 'Previous',
  'article.related': 'More on this topic',
  'article.copy': 'Copy link',
  'article.tg': 'Share on Telegram',
  'article.tags': 'Tags',
  'article.notFound': 'Article not found',
  'article.notFoundText': 'The link may be outdated.',

  'nf.title': '404 — outside the zones',
  'nf.text': 'No such page. Return to the training zone.',
  'nf.home': 'Back home',
};

interface I18nValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (key: string) => string;
  L: <T>(v: Localized<T>) => T;
}

const I18nContext = createContext<I18nValue>({
  lang: 'ru',
  setLang: () => {},
  toggleLang: () => {},
  t: (k) => k,
  L: (v) => v.ru,
});

export const useI18n = () => useContext(I18nContext);

function initialLang(): Lang {
  try {
    const l = localStorage.getItem('kc-lang');
    if (l === 'en' || l === 'ru') return l;
  } catch {
    /* ignore */
  }
  return 'ru';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('kc-lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggleLang = useCallback(() => setLangState((p) => (p === 'ru' ? 'en' : 'ru')), []);
  const t = useCallback((key: string) => (lang === 'ru' ? ru[key] : en[key]) ?? key, [lang]);
  const L = useCallback(<T,>(v: Localized<T>) => (lang === 'ru' ? v.ru : v.en), [lang]);

  const value = useMemo(() => ({ lang, setLang, toggleLang, t, L }), [lang, setLang, toggleLang, t, L]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Устанавливает заголовок вкладки вида «Название · kulikoVcoach». */
export function usePageTitle(title?: string) {
  useEffect(() => {
    const base = 'kulikoVcoach';
    document.title = title ? `${title} · ${base}` : `${base} — спортивный тренер | Sport Science`;
  }, [title]);
}