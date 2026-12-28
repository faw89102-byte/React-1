import "./App.css";
import Main_jsx from "./Input_isi/Main_isi";

function App() {
  return (
    <>
      <div className="header-body">
        <a href="#" className="hero-logo">
          My<span className="hero-span">-Web</span>
        </a>
        <div className="hero-option">
          <a href="#" className="hero-a">
            About me
          </a>
          <a href="#" className="hero-a">
            Hola
          </a>
          <a href="#" className="hero-a">
            About me
          </a>
        </div>

        <div className="hero-profile">
          <a href="#" className="profile">
            Profile
          </a>
        </div>
      </div>
      <div className="main-body">
        <p className="P-hero">
          {/* Fungsi isi biodata*/}
          <Main_jsx></Main_jsx>
        </p>

        <button type="submit" className="hero-button">
          Lihat Karya
        </button>
      </div>
    </>
  );
}
export default App;
