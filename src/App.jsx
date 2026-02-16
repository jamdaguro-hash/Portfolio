import { useState } from "react";
import Beams from "./components/Beams.jsx";
import "./App.css";
import profile from "./profile.png";

function App() {
  const [page, setPage] = useState(1);

  const renderContent = () => {
    switch (page) {
      case 1:
        return (
          <>
            <section className="section">
              <h2>About Me</h2>
              <p>
                I am a Bachelor of Science in Information Technology student
                with a strong interest in software and web development.
                I continuously expand my skills in various programming
                languages and development stacks while striving for
                professional growth.
              </p>
            </section>

            <section className="section">
              <h2>Career Objectives</h2>
              <ul>
                <li>Support organizational goals using my technical skills.</li>
                <li>Continuously expand expertise and grow professionally.</li>
                <li>Develop versatility across programming languages and frameworks.</li>
              </ul>
            </section>
          </>
        );

      case 2:
        return (
          <section className="section">
            <h2>Projects</h2>
            <div className="projects">
              <div className="card">
                <h3>Dory Delivery Poster</h3>
                <p>
                  A poster created by interns during their assessment in graphic design.
                </p>
                <a
                  href="https://www.canva.com/design/DAHAI3qNax8/-A74Jd9MaqQeM7uRhmXgIw/edit?utm_content=DAHAI3qNax8&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link"
                >
                  Click Here to Access
                </a>
              </div>

              <div className="card">
                <h3>Basic CRUD & Calculator (PHP/XAMPP)</h3>
                <p>Part of Dory IT Development assessment.</p>
                <a
                  href="http://localhost/Calculator/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link"
                >
                  Click Here to Access Calculator
                </a>
                <a
                  href="http://localhost/CRUD/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link"
                >
                  Click Here to Access CRUD
                </a>
              </div>
            </div>
          </section>
        );

      case 3:
        return (
          <section className="section contact">
            <h2>Contact</h2>
            <p>Email: jamdaguro@gmail.com</p>
            <p>Contact Number: 0936 674 2484</p>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* MAIN CONTENT */}
      <div className="container">
        {/* HERO */}
        <header className="hero">
          <div className="hero-beams">
            <Beams
              beamNumber={100}
              beamWidth={2}
              beamHeight={15}
              lightColor="#b06418"
              speed={2}
              noiseIntensity={3}
              scale={0.2}
              rotation={30}
            />
          </div>

          <div className="hero-content">
            <div className="text">
              <h1>Jamelyn V. Daguro</h1>
              <p className="subtitle">
                BS Information Technology Student | Student Leader
              </p>
            </div>

            <div className="image">
              <img src={profile} alt="Jamelyn Daguro" />
            </div>
          </div>
        </header>
        {/* Dynamic Content */}
        {renderContent()}

        {/* Footer Pagination */}
        <footer className="footer">

          <div className="pagination">
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                className={page === num ? "active" : ""}
                onClick={() => setPage(num)}
              >
                {num}
              </button>
            ))}
          </div>

          <p>© 2026 Jamelyn V. Daguro. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
