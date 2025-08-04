import React from "react"
import "./Topic.css"

const topics = [
  { id: "01", title: "Entrepreneurship", podcasts: 126, active: false },
  { id: "02", title: "Wellness", podcasts: 24, active: true },
  { id: "03", title: "Food & Beverage", podcasts: 65, active: false },
  { id: "04", title: "Sustainability", podcasts: 75, active: false },
]

const FavoriteTopics = () => {
  return (
    <section className="topics-section">
      <div className="topics-header">
        <h2>Our favorite Topics</h2>
      </div>

      <div className="topics-list">
        {topics.map((topic) => (
          <div className={`topic-row ${topic.active ? "active" : ""}`} key={topic.id}>
            <div className="topic-id">{topic.id}</div>
            <div className="topic-title">{topic.title}</div>
            <div className="topic-meta">
              <span>{topic.podcasts} Podcasts</span>
              <div className="dots">
                <span className="dot dot1"></span>
                <span className="dot dot2"></span>
              </div>
            </div>
            {/* {topic.active && (
              <img
                src="yoga.jpg" // make sure this file is in public folder
                alt="Wellness Topic"
                className="topic-image"
              />
            )} */}
          </div>
        ))}
      </div>
    </section>
  )
}

export default FavoriteTopics
