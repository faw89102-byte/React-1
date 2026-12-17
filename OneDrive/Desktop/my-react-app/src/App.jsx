import "./App.css";

function App() {
  return (
    <>
      <header className="Header-body">
        <a href="#" className="logo">
          <span>MY</span>-WEB
        </a>

        <nav className="nav-menu">
          <a href="#" className="nav-item">
            Home
          </a>
          <a href="#" className="nav-item">
            About us
          </a>
          <a href="#" className="nav-item">
            Daftar Isi
          </a>
        </nav>

        <a href="#" className="nav-profile">
          Profile
        </a>
      </header>
      {/* Bagian 1: Profil singkat */}

      <main className="main-body">
        <section className="hero-section">
          <div className="hero-section"></div>

          <h1>Halo, Saya Mirza Fawwaz</h1>

          <p className="hero-desc">
            Saya adalah Mahasiswa S1 Teknik Informatika Universitas Brawijaya
          </p>

          <a href="#proyek" className="hero-btn">
            Jelajahi Karya
          </a>
        </section>

        {/* Bagian 2: Kartu Proyek Portofolio */}
        <section id="proyek" className="projects-section">
          <h2 className="section-title">Proyek Pilihan</h2>

          <div className="projects-grid">
            <article className="project-card">
              <span className="project-tag">Java</span>
              <h3>PatunganKu</h3>
              <p>
                Aplikasi konsol untuk mencatat pengeluaran bersama dan membagi
                tagihan secara otomatis.
              </p>
            </article>

            <article className="project-card">
              <span className="project-tag">Java</span>
              <h3>Dynamic TodoList</h3>
              <p>
                Manajer daftar tugas berbasis terminal yang memanfaatkan
                struktur array dinamis.
              </p>
            </article>

            <article className="project-card">
              <span className="project-tag">Python & Matplotlib</span>
              <h3>Visualisasi Benda Putar</h3>
              <p>
                Pemodelan dan grafik 3D kalkulus untuk menghitung serta
                memvisualisasikan volume benda putar.
              </p>
            </article>
          </div>
        </section>
      </main>

      {/* footer */}
      <footer className="footer">
        <p>© 2026 Mirza Fawwaz Abiyu</p>
      </footer>
    </>
  );
}

export default App;
