// app/pillows/page.js

export default function PillowsPage() {
  return (
    <div className="shell">
      <header className="page-header">
        <div className="page-title">Pillows</div>
        <div className="page-subtitle">Collection</div>
      </header>

      {/* Pillow 01 */}
      <section className="pillow-block">
        <div className="pillow-block-title">Pillow 01</div>

        <div className="pillow-grid">
          <img className="pillow-feature" src="/pillows/p1.01.jpg" alt="Pillow 01 main" />

          <img className="pillow-thumb" src="/pillows/p1.08.jpg" alt="Pillow 01 detail 02" />
          <img className="pillow-thumb" src="/pillows/p1.03.jpg" alt="Pillow 01 detail 03" />
          <img className="pillow-thumb" src="/pillows/p1.04.jpg" alt="Pillow 01 detail 04" />
          <img className="pillow-thumb" src="/pillows/p1.05.jpg" alt="Pillow 01 detail 05" />
          <img className="pillow-thumb" src="/pillows/p1.06.jpg" alt="Pillow 01 detail 04" />
        </div>
      </section>

      {/* Pillow 02 */}
      <section className="pillow-block">
        <div className="pillow-block-title">Pillow 02</div>

        <div className="pillow-grid">
          <img className="pillow-feature" src="/pillows/p2.01.jpg" alt="Pillow 02 main" />

          <img className="pillow-thumb" src="/pillows/p2.02.jpg" alt="Pillow 02 detail 02" />
          <img className="pillow-thumb" src="/pillows/p2.03.jpg" alt="Pillow 02 detail 03" />
          <img className="pillow-thumb" src="/pillows/p2.04.jpg" alt="Pillow 02 detail 04" />
          <img className="pillow-thumb" src="/pillows/p2.05.jpg" alt="Pillow 02 detail 05" />
        </div>
      </section>

      {/* Pillow 03 */}
      <section className="pillow-block">
        <div className="pillow-block-title">Pillow 03</div>

        <div className="pillow-grid">
          <img className="pillow-feature" src="/pillows/p3.01.jpg" alt="Pillow 03 main" />

          <img className="pillow-thumb" src="/pillows/p3.02.jpg" alt="Pillow 03 detail 02" />
          <img className="pillow-thumb" src="/pillows/p3.03.jpg" alt="Pillow 03 detail 03" />
          <img className="pillow-thumb" src="/pillows/p3.04.jpg" alt="Pillow 03 detail 04" />
          <img className="pillow-thumb" src="/pillows/p3.05.jpg" alt="Pillow 03 detail 05" />
          <img className="pillow-thumb" src="/pillows/p3.06.jpg" alt="Pillow 03 detail 05" />

        </div>
      </section>

      {/* Pillow 04 */}
      <section className="pillow-block">
        <div className="pillow-block-title">Pillow 04</div>

        <div className="pillow-grid">
          <img className="pillow-feature" src="/pillows/p4.01.jpg" alt="Pillow 04 main" />

          <img className="pillow-thumb" src="/pillows/p4.02.jpg" alt="Pillow 04 detail 02" />
          <img className="pillow-thumb" src="/pillows/p4.03.jpg" alt="Pillow 04 detail 03" />
          <img className="pillow-thumb" src="/pillows/p4.04.jpg" alt="Pillow 04 detail 04" />
          <img className="pillow-thumb" src="/pillows/p4.05.jpg" alt="Pillow 04 detail 05" />

        </div>
      </section>
    </div>
  );
}
