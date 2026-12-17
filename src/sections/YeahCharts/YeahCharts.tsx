import {
  YeahsPerDecadeBarChart,
  YeahsPerLabelCompanyBarChart,
  YeahsPerYearBarChart,
} from '../../components/Charts';

import './YeahCharts.css';

const YeahCharts = () => {
  return (
    <section id="tp-yeah-charts" className="section section--surface">
      <div className="container">
        <header className="tp-overall__heading">
          <h2 className="tp-overall__title text-center">Yeahs charts</h2>
        </header>

        <div className="tp-chart-stack">
          <article className="tp-chart-panel panel" id="tp-yeahs-per-year-container">
            <header className="tp-chart-panel__header">
              <h3 className="text-center">Number of 'yeahs' per year</h3>
            </header>
            <YeahsPerYearBarChart height={680} colorBar="#ffbc09" />
          </article>

          <div className="tp-chart-row">
            <article className="tp-chart-panel panel" id="tp-yeahs-per-decade-container">
              <header className="tp-chart-panel__header">
                <h3 className="text-center">Number of 'yeahs' per decade</h3>
              </header>
              <YeahsPerDecadeBarChart height={480} colorBar="#ffbc09" />
            </article>

            <article
              className="tp-chart-panel panel"
              id="tp-yeahs-per-label-company-container"
            >
              <header className="tp-chart-panel__header">
                <h3 className="text-center">Number of 'yeahs' per label company</h3>
              </header>
              <YeahsPerLabelCompanyBarChart height={480} />
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YeahCharts;
