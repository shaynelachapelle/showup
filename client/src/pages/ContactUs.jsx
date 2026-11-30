// Author: Rachel Ha
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import { useGoBack } from "../helper-functions/navigation";
import styles from "../css/ContactUs.module.css";

export default function ContactUs() {
  // Reached from the landing page (logged out) or the footer (logged in)
  const { user } = useAuth();
  const homePath = user ? "/home" : "/";
  const goBack = useGoBack(homePath);

  return (
    <div className={styles.pageContainer}>
      <div className={styles.contentWrapper}>
        {/* Back to the previous page */}
        <div className={styles.topBar}>
          <Link
            to={homePath}
            className={styles.backLink}
            onClick={(e) => {
              e.preventDefault();
              goBack();
            }}
          >
            ← Back
          </Link>
        </div>

        {/* Page Header */}
        <header className={styles.headerCard}>
          <span className={styles.badge}>Showup Support</span>
          <h1 className={styles.title}>Contact Us</h1>
          <p className={styles.subtitle}>
            Have a question about your student account, setting up an
            organization page, or using Showup? Reach out to our team below.
          </p>
        </header>

        {/* Contact Info Cards */}
        <div className={styles.cardsGrid}>
          <div className={styles.infoCard}>
            <div className={styles.iconCircle}>✉</div>
            <h2 className={styles.cardTitle}>
              Account &amp; Technical Support
            </h2>
            <p className={styles.cardText}>
              Need help logging in with your McGill email, reporting a bug, or
              flagging a post?
            </p>
            <a
              href="mailto:shayne.lachapelle@mail.mcgill.ca"
              className={styles.contactLink}
            >
              shayne.lachapelle@mail.mcgill.ca
            </a>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.iconCircle}>🏛</div>
            <h2 className={styles.cardTitle}>Organization Support</h2>
            <p className={styles.cardText}>
              Questions about managing your organization page, verifying an
              official campus group, or hosting events?
            </p>
            <a
              href="mailto:rachel.ha@mail.mcgill.ca"
              className={styles.contactLink}
            >
              rachel.ha@mail.mcgill.ca
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
