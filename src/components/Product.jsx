import React from "react";
import "./Product.css";

export default function OurContent() {
  return (
    <div className="our-content">
      {/* Heading */}
      <div className="heading">
        <h2>Our Content</h2>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <button className="filter-button">
          Popular <span className="icon">↓</span>
        </button>
        <div className="filter-title">
          Podcasts
          <div className="dots">
            <span className="dot active"></span>
            <span className="dot"></span>
          </div>
        </div>
        <button className="filter-button">
          <span className="icon">→</span> Popular
        </button>
      </div>

      {/* Main Content */}
      <div className="main-card">
        <div className="left-section">
          <h3>
            Get Started your day with us <br />
            <span className="highlight">01</span> Podcasts on any topic
          </h3>
          <p>
            The school’s <span className="link">mission</span> is to empower students with the
            language skills they need for personal and <span className="link">professional success</span>.
          </p>

          <div className="cards">
            <div className="card">
              <img src="music.jpg?text=Podcast+Imge" alt="Podcast" />
              <h4>Habit of Speaking</h4>
              <p>
                The habitual use of descriptive language while speaking is commonly referred to as
                “descriptive speech.” This communication...
              </p>
              <button className="card-button">Go to Podcast</button>
            </div>

            <div className="card purple">
              <h4>Start your day <br /> With us</h4>
              <div className="author">
                <img src="man.jpg" alt="Author" />
                <span>Author - Neil Olson<br /><b>Run in English</b></span>
              </div>
              <div className="audio-bar"></div>
              <p>
                Running and talking simultaneously can be challenging, but with practice, it’s possible
                to do both effectively. Here are some tips…
              </p>
              <button className="card-button">Go to Podcast</button>
            </div>
          </div>
        </div>

        <div className="right-section">
          <div className="highlight-card">
            <h4>
              The Lighthouse <span className="black">Conversation</span>
            </h4>
            <p>
              The group approached the <span className="link">lighthouse</span>, marveling at its beauty
              and history. As they climbed the winding staircase,
              <span className="link"> they couldn’t help</span> but feel a sense of awe and reverence.
            </p>
            <button className="read-more">Read More →</button>
          </div>

          <div className="highlight-card flex">
            <p>
              Our podcasts can inspire you not only to <span className="link">speak English</span> every
              day but <span className="link">also to think</span> in it.
            </p>
            <button className="icon-button">🎧</button>
          </div>
        </div>
      </div>
    </div>
  );
}
