import "./Hero.css"

export default function EnglishPlatformPage() {
  return (
    <div className="english-platform-container">
      <div className="top-section">
        <div className="banner-orange">
          <h1 className="banner-text">Improve your English level</h1>
        </div>
        <div className="stats-text">
          We have published more than <span className="highlight">650 episodes</span> of educational materials, every
          day more than <span className="highlight">1.2k teachers</span> work on our materials
        </div>
      </div>

      <div className="middle-section">
        <div className="blog-card">
          <div className="blog-image-container">
            <img src="Mobail.jpg?height=100&width=100" alt="Blog articles on phone" className="blog-image" />
          </div>
          <div className="blog-content">
            <h3 className="blog-title">Blog</h3>
            <p className="blog-description">More than 500 articles on educational topics</p>
            <button className="view-all-button">
              View All <span className="arrow">→</span>
            </button>
          </div>
        </div>
        <div className="banner-red">
          <h1 className="banner-text">Train with Native speakers</h1>
        </div>
      </div>

      <div className="bottom-section">
        <div className="banner-blue">
          <h1 className="banner-text">Get a license and teach</h1>
        </div>
        <button className="lets-go-button">
          Let's Go <span className="arrow">→</span>
        </button>
      </div>

      <div className="description-section">
        <p className="main-description">
          Experience top-notch English language education with passionate teachers, interactive lessons, and modern
          facilities at our school. Empower your English skills for personal and professional success.
        </p>
        <div className="email-signup">
          <input type="email" placeholder="Your Email" className="email-input" />
          <button className="get-started-button">Get Started</button>
        </div>
      </div>
    </div>
  )
}
