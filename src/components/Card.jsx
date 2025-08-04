"use client"

import { ArrowRight } from "lucide-react"
import "./Card.css"

function App() {
  return (
    <div className="app">
      <div className="container">
        {/* Prices Header */}
        <div className="prices-header">
          <h1>Prices</h1>
        </div>

        {/* License Section */}
        <div className="section-card license-section">
          <div className="section-content">
            <h2 className="section-heading">
              Get a <span className="highlight">License</span> and become a teacher
            </h2>
            <p className="section-description">
              The cost of obtaining an English teacher license can vary depending on the program and location. Some
              programs may require fees for application, examinations, and materials, while others may offer more
              affordable options.
            </p>
          </div>
          <div className="section-images">
            <img
              src="img1.jpg?height=100&width=100"
              alt="Person studying on laptop"
              className="section-image"
            />
            <img
              src="img2.jpg?height=100&width=100"
              alt="Teacher explaining on whiteboard"
              className="section-image"
            />
            <img
              src="img3.jpg?height=100&width=100"
              alt="Person working on computer"
              className="section-image"
            />
            <img src="img4.jpg?height=100&width=100" alt="Students reading books" className="section-image" />
          </div>
          <button className="arrow-button" aria-label="Learn more about license">
            <ArrowRight size={24} />
          </button>
        </div>

        {/* Exams Section */}
        <div className="section-card exams-section">
          <div className="section-images order-2-mobile">
            <img src="img5.jpg?height=100&width=100" alt="Students collaborating" className="section-image" />
            <img
              src="img6.jpg?height=100&width=100"
              alt="Students learning on computers"
              className="section-image"
            />
            <img src="img7.jpg?height=100&width=100" alt="Students in classroom" className="section-image" />
            <img
              src="img8.jpg?height=100&width=100"
              alt="Student studying on laptop"
              className="section-image"
            />
          </div>
          <div className="section-content order-1-mobile">
            <h2 className="section-heading">
              Learn English and Pass <span className="highlight">international exams</span>
            </h2>
            <p className="section-description">
              The cost of English language courses can vary based on factors such as the course length, level, and
              location. Some courses may offer flexible payment plans or discounts for group enrollments.
            </p>
          </div>
          <button className="arrow-button" aria-label="Learn more about exams">
            <ArrowRight size={24} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
