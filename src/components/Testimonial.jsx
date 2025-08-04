"use client"

import "./Testimonial.css"

function App() {
  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <div className="header">
          <h1>They talk About Us</h1>
        </div>

        {/* Main Content */}
        <div className="content">
          {/* Left Side - Testimonials */}
          <div className="testimonials">
            <div className="testimonial-card">
              <p>
                As a recent graduate of this English language school, I can confidently say that it has exceeded my
                expectations. The teachers are not only knowledgeable and passionate about teaching but also go above
                and beyond to ensure that each student receives personalized attention.
              </p>
            </div>

            <div className="testimonial-card">
              <p>
                As a satisfied student, I highly recommend this English language school. The teachers are exceptional,
                providing personalized attention and a challenging curriculum focused on practical communication skills.
                The facilities are modern and comfortable, making learning enjoyable.
              </p>
            </div>

            <button className="view-all-btn">View all Reviews</button>
          </div>

          {/* Right Side - Statistics */}
          <div className="statistics">
            <div className="stats-number">200K+</div>
            <div className="stats-label">Reviews</div>
            <div className="stats-description">
              <p>
                The English language school has received overwhelmingly{" "}
                <span className="highlight">positive reviews</span> from its students. Many have praised the school's
                experienced and <span className="highlight">knowledgeable teachers</span>, who are able to cater to the{" "}
                <span className="highlight">individual needs of each student</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
