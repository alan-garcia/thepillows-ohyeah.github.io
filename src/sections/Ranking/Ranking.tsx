import { AnimatedCounter } from '../../components/AnimatedCounter';
import { GaugeChart } from '../../components/GaugeChart';
import { MusicIcon, TrophyIcon } from '../../components/icons';
import { StatCard } from '../../components/StatCard';
import {
  TOTAL_YEAHS,
  firstYeahSong,
  lastYeahSong,
  topYeahSongs,
  yearStats,
} from '../../data/initData';
import type { MilestoneSong } from '../../data/initData';

import './Ranking.css';

interface MilestoneCard extends MilestoneSong {
  titleClassName: string;
}

const MILESTONE_CARDS: readonly MilestoneCard[] = [
  { ...firstYeahSong, titleClassName: 'tp-ranking-first-yeah' },
  { ...lastYeahSong, titleClassName: 'tp-ranking-last-yeah' },
];

const PODIUM_CLASS_NAMES: Record<number, string> = {
  1: 'tp-ranking-first-position',
  2: 'tp-ranking-second-position',
  3: 'tp-ranking-third-position',
};

function podiumClassName(rank: number): string {
  return PODIUM_CLASS_NAMES[rank] ?? '';
}

const Ranking = () => {
  return (
    <section id="tp-ranking-songs" className="section">
      <div className="container">
        <header className="tp-overall__heading">
          <h2 className="tp-overall__title">Yeah ranking songs</h2>
        </header>

        <div className="tp-ranking-yeahs">
          <div id="tp-ranking-total-yeahs" className="stats stats-card-one">
            <StatCard className="stat-card-one">
              <AnimatedCounter
                end={TOTAL_YEAHS}
                duration={4}
                className="tp-ranking-podium-numbers"
              />
              <span className="stat-card__label">Total yeahs</span>
            </StatCard>
          </div>

          <div id="tp-ranking-top3-yeahs" className="stats">
            {topYeahSongs.map(({ rank, yeahs, song, album, year }) => (
              <StatCard
                key={rank}
                className={rank === 1 ? 'stat-card-winner' : undefined}
                icon={<TrophyIcon />}
                accent="orange"
                badge={`Top ${rank} yeahs`}
              >
                <AnimatedCounter
                  end={yeahs}
                  className={`tp-ranking-podium-numbers text-center ${podiumClassName(rank)}`}
                />
                <h3 className="tp-ranking-song-winner">{song}</h3>
                <p className="tp-ranking-song-meta">
                  Album: {album} ({year})
                </p>
              </StatCard>
            ))}
          </div>

          <div id="tp-ranking-first-last-yeah-song" className="stats">
            {MILESTONE_CARDS.map(({ badge, song, album, year, titleClassName }) => (
              <StatCard key={badge} icon={<MusicIcon />} accent="blue" badge={badge}>
                <h3 className={`tp-ranking-song-winner ${titleClassName}`}>{song}</h3>
                <p className="tp-ranking-song-meta">
                  Album: {album} ({year})
                </p>
              </StatCard>
            ))}
          </div>
        </div>
      </div>

      <article id="tp-yeah-overall" className="container">
        <header className="tp-overall__heading">
          <h2 className="tp-overall__title">Yeah overall</h2>
        </header>

        <div className="tp-gauge-grid panel">
          {yearStats.map((stat) => (
            <div className="tp-gauge" key={stat.description}>
              <GaugeChart
                value={stat.value}
                label={stat.label}
                fillColor={stat.fillColor}
                textFooter={stat.description}
              />
            </div>
          ))}
        </div>
      </article>
    </section>
  );
};

export default Ranking;
