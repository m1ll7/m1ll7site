// app/building/page.js

export default function BuildingPage() {
  return (
    <div className="shell">
      <header className="page-header">
        <div className="page-title">Paper building</div>
        <div className="page-subtitle">Day / Night</div>
      </header>

     

      {/* DAY GRID */}
      <section className="building-block">
        <div className="building-block-title">Day</div>

        <div className="building-grid building-grid--free">
          {/*<img className="building-feature building-img" src="/building/buildingday01.jpg" alt="Building day main" />*/}

<img className="building-img" src="/building/buildingday01.jpg" alt="Building day 03" />
          <img className="building-img" src="/building/buildingday03.jpg" alt="Building day 03" />
          <img className="building-img" src="/building/buildingday04.jpg" alt="Building day 04" />
          <img className="building-img" src="/building/buildingday09.jpg" alt="Building day 05" />
          <img className="building-img" src="/building/buildingday05.jpg" alt="Building day 06" />
          <img className="building-img" src="/building/buildingday06.jpg" alt="Building day 07" />
          <img className="building-img" src="/building/buildingday07.jpg" alt="Building day 08" />
                    <img className="building-img" src="/building/buildingday08.jpg" alt="Building day 08" />

        </div>
      </section>

      {/* NIGHT GRID */}
      <section className="building-block">
        <div className="building-block-title">Night</div>

        <div className="building-grid building-grid--free">
         {/*} <img className="building-feature building-img" src="/building/buildingnight01.jpg" alt="Building night main" /> */}

          <img className="building-img" src="/building/buildingnight01.jpg" alt="Building night 02" />
          <img className="building-img" src="/building/buildingnight04.jpg" alt="Building night 02" />
          <img className="building-img" src="/building/buildingnight05.jpg" alt="Building night 03" />
          <img className="building-img" src="/building/buildingnight09.jpg" alt="Building night 04" />
          <img className="building-img" src="/building/buildingnight06.jpg" alt="Building night 05" />
          <img className="building-img" src="/building/buildingnight07.jpg" alt="Building night 06" />
          <img className="building-img" src="/building/buildingnight08.jpg" alt="Building night 07" />
          <img className="building-img" src="/building/buildingnight03.jpg" alt="Building night 08" />
        </div>
      </section>
    </div>
  );
}
