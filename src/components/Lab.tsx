import { useState } from 'react';
import { useI18n } from '../core/i18n';
import { IconBike, IconRun, IconSkate } from './Icons';

type ProfileId = 'bike' | 'run' | 'skate';

interface Profile {
  id: ProfileId;
  ftp: number;          // Вт на пороге
  thrPaceSec: number;   // сек/км на пороге (бег)
  hrRest: number;
  hrMax: number;
  base: number;         // базовый лактат, ммоль/л
  k: number;            // крутизна кривой
  p0: number;           // точка начала экспоненты
}

const PROFILES: Profile[] = [
  { id: 'bike', ftp: 270, thrPaceSec: 0, hrRest: 46, hrMax: 188, base: 1.0, k: 3.2, p0: 0.6 },
  { id: 'run', ftp: 0, thrPaceSec: 270, hrRest: 48, hrMax: 192, base: 1.0, k: 3.2, p0: 0.6 },
  { id: 'skate', ftp: 230, thrPaceSec: 0, hrRest: 44, hrMax: 194, base: 1.1, k: 3.0, p0: 0.62 },
];

const lactate = (p: Profile, x: number) => {
  const rise = 3 / Math.exp(p.k * (1 - p.p0));
  return p.base + rise * Math.exp(p.k * (x - p.p0));
};
const zoneOf = (pct: number) => (pct < 60 ? 1 : pct < 75 ? 2 : pct < 90 ? 3 : pct < 102 ? 4 : 5);
const ZONE_VAR = ['', 'var(--info)', 'var(--blue)', 'var(--amber)', 'var(--red)', 'var(--magenta)'];
const fmtPace = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`;

/* Геометрия графика */
const W = 640, H = 300, PL = 46, PR = 18, PT = 20, PB = 36;
const xOf = (pct: number) => PL + ((pct - 40) / 80) * (W - PL - PR);
const yOf = (l: number) => H - PB - (Math.min(l, 14) / 14) * (H - PT - PB);

/**
 * Интерактивная лактатная лаборатория: слайдер интенсивности (% от ПАНО),
 * три профиля дисциплин, живые значения лактата/ЧСС/зоны/RPE и анимированный график.
 */
export default function Lab() {
  const { t } = useI18n();
  const [pid, setPid] = useState<ProfileId>('bike');
  const [pct, setPct] = useState(85);

  const p = PROFILES.find((x) => x.id === pid) ?? PROFILES[0];
  const x = pct / 100;
  const lac = lactate(p, x);
  const hr = Math.min(p.hrMax, Math.round(p.hrRest + (p.hrMax - p.hrRest) * (0.15 + 0.75 * x)));
  const zone = zoneOf(pct);
  // RPE по Боргу (6–20): ~8 на 40% ПАНО, ~18 на 100%, выше — до 20.
  const rpe = Math.min(20, Math.max(6, Math.round(8 + (x - 0.4) * 16.7)));
  // Время до истощения: якорь 60′ на ПАНО и ~12′ на 120% (экспоненциальный спад).
  const tteMin = 60 * Math.exp(-8 * (x - 1));
  const tte = x <= 0.9 ? '∞' : `${Math.max(3, Math.round(tteMin))}′`;

  const load =
    p.id === 'run'
      ? `${fmtPace(p.thrPaceSec * Math.pow(1 / x, 0.9))} ${t('lab.pace')}`
      : `${Math.round((p.ftp * pct) / 100)} ${t('lab.watts')}`;

  const curve = Array.from({ length: 41 }, (_, i) => {
    const pc = 40 + i * 2;
    return `${xOf(pc).toFixed(1)},${yOf(lactate(p, pc / 100)).toFixed(1)}`;
  }).join(' ');

  const bands: Array<[number, number, string]> = [
    [40, 60, 'var(--info)'],
    [60, 75, 'var(--blue)'],
    [75, 90, 'var(--amber)'],
    [90, 102, 'var(--red)'],
    [102, 120, 'var(--magenta)'],
  ];

  const tabs: Array<{ id: ProfileId; icon: React.ReactNode; label: string }> = [
    { id: 'bike', icon: <IconBike size={16} />, label: t('lab.bike') },
    { id: 'run', icon: <IconRun size={16} />, label: t('lab.run') },
    { id: 'skate', icon: <IconSkate size={16} />, label: t('lab.skate') },
  ];

  return (
    <div className="lab">
      <div className="lab-top">
        <div className="lab-tabs" role="tablist" aria-label={t('lab.title')}>
          {tabs.map((tab) => (
            <button key={tab.id} role="tab" aria-selected={pid === tab.id} className={`lab-tab ${pid === tab.id ? 'active' : ''}`} onClick={() => setPid(tab.id)}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
        <div className="lab-pct">
          {pct}<span>%</span>
          <em>{t('lab.pct')}</em>
        </div>
      </div>

      <div className="lab-slider-row">
        <label className="mono" htmlFor="lab-intensity">{t('lab.intensity')}</label>
        <input
          id="lab-intensity"
          className="range"
          type="range"
          min={40}
          max={120}
          step={1}
          value={pct}
          onChange={(e) => setPct(Number(e.target.value))}
          aria-valuetext={`${pct}% ${t('lab.pct')}`}
        />
      </div>

      <div className="lab-grid">
        <div className="lab-chart">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('lab.title')}>
            <defs>
              <linearGradient id="lacArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--lime)" stopOpacity="0.35" />
                <stop offset="1" stopColor="var(--lime)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {bands.map(([a, b, c]) => (
              <rect key={a} x={xOf(a)} y={PT} width={xOf(b) - xOf(a)} height={H - PT - PB} fill={c} fillOpacity="0.055" />
            ))}

            {[0, 4, 8, 12].map((l) => (
              <g key={l}>
                <line x1={PL} y1={yOf(l)} x2={W - PR} y2={yOf(l)} stroke="var(--line)" strokeWidth="1" />
                <text x={PL - 8} y={yOf(l) + 4} textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fill="var(--ink-faint)">{l}</text>
              </g>
            ))}
            {[40, 60, 80, 100, 120].map((pc) => (
              <text key={pc} x={xOf(pc)} y={H - 12} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--ink-faint)">{pc}%</text>
            ))}

            {/* Порог 4 ммоль/л */}
            <line x1={PL} y1={yOf(4)} x2={W - PR} y2={yOf(4)} stroke="var(--amber)" strokeDasharray="5 6" strokeWidth="1.4" strokeOpacity="0.8" />
            <text x={W - PR} y={yOf(4) - 7} textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fill="var(--amber)">{t('lab.threshold')}</text>

            <polygon points={`${PL},${H - PB} ${curve} ${xOf(120)},${H - PB}`} fill="url(#lacArea)" />
            <polyline points={curve} fill="none" stroke="var(--lime)" strokeWidth="2.6" strokeLinecap="round" />

            {/* Текущая точка */}
            <g style={{ transform: `translate(${xOf(pct)}px, ${yOf(lac)}px)`, transition: 'transform 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
              <circle r="13" fill="var(--cyan)" fillOpacity="0.16" />
              <circle r="6" fill="var(--bg2)" stroke="var(--cyan)" strokeWidth="2.5" />
            </g>
          </svg>
        </div>

        <div className="lab-readouts">
          <div className="lab-readout" style={{ ['--lr' as string]: 'var(--cyan)' }}>
            <span className="lr-label">{t('lab.load')}</span>
            <span className="lr-value">{load}</span>
          </div>
          <div className="lab-readout" style={{ ['--lr' as string]: 'var(--lime)' }}>
            <span className="lr-label">{t('lab.lac')}</span>
            <span className="lr-value">{lac.toFixed(1)}<span className="lr-unit">{t('hero.lacUnit')}</span></span>
          </div>
          <div className="lab-readout" style={{ ['--lr' as string]: 'var(--red)' }}>
            <span className="lr-label">{t('lab.hr')}</span>
            <span className="lr-value">{hr}<span className="lr-unit">{t('hero.hrUnit')}</span></span>
          </div>
          <div className="lab-readout" style={{ ['--lr' as string]: ZONE_VAR[zone] }}>
            <span className="lr-label">{t('lab.rpe')}</span>
            <span className="lr-value">{rpe}<span className="lr-unit">/ 20</span></span>
          </div>
          <div className="lab-readout" style={{ ['--lr' as string]: ZONE_VAR[zone] }}>
            <span className="lr-label">{t('lab.tte')}</span>
            <span className="lr-value">{tte}</span>
          </div>
          <div className="lab-readout lab-zone" style={{ ['--lr' as string]: ZONE_VAR[zone] }}>
            <span className="lr-label">{t('lab.zone')}</span>
            <span className="lr-value">Z{zone} · {t(`lab.z${zone}`)}</span>
          </div>
        </div>
      </div>

      <p className="lab-note">{t('lab.note')}</p>
    </div>
  );
}