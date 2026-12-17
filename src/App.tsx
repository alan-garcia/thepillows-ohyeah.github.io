import { DisqusComments } from './components/DisqusComments';
import AllYeahSongs from './sections/AllYeahSongs/AllYeahSongs';
import Compilation from './sections/Compilation/Compilation';
import Disbanded from './sections/Disbanded/Disbanded';
import Footer from './sections/Footer/Footer';
import Header from './sections/Header/Header';
import Ranking from './sections/Ranking/Ranking';
import YeahCharts from './sections/YeahCharts/YeahCharts';

import './App.css';

function App() {
  return (
    <>
      <Header />

      <main id="main-content" className="container-full">
        <Disbanded />
        <Compilation />
        <Ranking />
        <YeahCharts />
        <AllYeahSongs />

        <section id="tp-comments" className="section section--surface">
          <div className="container comments">
            <header className="tp-overall__heading">
              <h2 className="tp-overall__title">Join the conversation</h2>
            </header>

            <DisqusComments />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
