import { Link } from "react-router-dom";
import { config, contactPhoneDisplay, contactPhoneHref, whatsappHref } from "../config";

const INSTAGRAM_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FACEBOOK_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z" />
  </svg>
);

const SOCIAL_LABELS = [
  { key: "facebook", icon: FACEBOOK_ICON, label: "Facebook" },
  { key: "instagram", icon: INSTAGRAM_ICON, label: "Instagram" },
  { key: "twitter", icon: "🐦", label: "X" },
  { key: "youtube", icon: "🎬", label: "YouTube" },
];

export default function Footer() {
  const socials = SOCIAL_LABELS.filter((item) => config.socials[item.key]);

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-section">
            <div className="footer-brand">
              COFFEELAND <span>FC</span>
            </div>
            <p>Developing football talent in Chikmagalur since 2010. KSFA affiliated club committed to grassroots excellence.</p>
            {socials.length > 0 && (
              <div className="footer-social-icons">
                {socials.map((item) => (
                  <a
                    key={item.key}
                    href={config.socials[item.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-icon"
                    title={item.label}
                    aria-label={item.label}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="footer-links-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/academy">Academy</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/news">News</Link></li>
              <li><Link to="/sponsors">Sponsors</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-contact-section">
            <h4>Contact</h4>
            <p>📍 District Field &amp; Kalyan Nagar Turf, Chikkamagaluru – 577101</p>
            <p>
              📞 <a href={contactPhoneHref}>{contactPhoneDisplay}</a>
            </p>
            <p>
              💬 <a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            </p>
            <p>🕒 Morning 6:00 AM – 7:30 AM &amp; Evening 5:00 PM – 6:30 PM</p>
            <p>✉️ <a href={`mailto:${config.email}`}>{config.email}</a></p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Coffeeland FC Academy, Chikmagalur. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}