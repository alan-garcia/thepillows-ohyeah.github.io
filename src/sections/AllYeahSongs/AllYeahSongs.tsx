import ThePillowsSongsTable from '../../components/ThePillowsSongsTable';

import './AllYeahSongs.css';

const AllYeahSongs = () => {
  return (
    <section id="tp-all-yeah-songs-container" className="section">
      <div className="tp-all-yeah-songs container">
        <header className="section-heading">
          <h2 className="section-title text-center">the pillows all 'yeah' songs</h2>
        </header>

        <div className="tp-songs-panel panel">
          <ThePillowsSongsTable />
        </div>
      </div>
    </section>
  );
};

export default AllYeahSongs;
