"use client"

import { Instagram, Facebook, Linkedin, MessageCircle } from "lucide-react"
import "./Footer.css"

function App() {
  return (
    <div className="app">
      <div className="container">
        {/* Call to Action Section */}
        <div className="cta-section">
          <h1 className="cta-heading">
            Open the door to a <span className="highlight">new world</span> by learning English
          </h1>
          <button className="get-started-btn">Get Started</button>
        </div>

        {/* Footer Section */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-columns">
              {/* Support Column */}
              <div className="footer-column">
                <h3 className="footer-heading">Support</h3>
                <ul className="footer-links">
                  <li>
                    <a href="#" className="footer-link">
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link">
                      Chat
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link">
                      Report a Bug
                    </a>
                  </li>
                </ul>
              </div>

              {/* Product Column */}
              <div className="footer-column">
                <h3 className="footer-heading">Product</h3>
                <ul className="footer-links">
                  <li>
                    <a href="#" className="footer-link">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link">
                      Work
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link">
                      Career
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link">
                      Money
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link">
                      Benefits
                    </a>
                  </li>
                </ul>
              </div>

              {/* Get in Touch Column */}
              <div className="footer-column">
                <h3 className="footer-heading">Get in Touch</h3>
                <ul className="footer-links">
                  <li>
                    <a href="#" className="footer-link">
                      Contact
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link">
                      Sales
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link">
                      Prices
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
              <div className="copyright">
                <span>© Copyrighting | All Rights Reserved</span>
              </div>

              <div className="social-icons">
                <a href="#" className="social-link" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="#" className="social-link" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className="social-link" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="social-link" aria-label="Messages">
                  <MessageCircle size={20} />
                </a>
              </div>

              <div className="legal-links">
                <a href="#" className="legal-link">
                  Terms of Use
                </a>
                <span className="separator">|</span>
                <a href="#" className="legal-link">
                  Privacy
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
