import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast'; // استدعاء مكتبة react-hot-toast
import styles from '../Footer/Footer.module.css';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSignUp = () => {
    if (!email) {
      toast.error('Please enter your email'); // رسالة خطأ لو الايميل فاضي
      return;
    }

    toast.success(`Signed up successfully with ${email}`); // رسالة نجاح
    setEmail('');
  };

  return (
    <footer className={styles.footer}>
      <Toaster /> {/* ضع هذا في أي مكان داخل return */}
      <div className={styles.container}>
        <div className={styles.column}>
          <h3 className={styles.heading}>GET IN TOUCH</h3>
          <div className={styles.contactItem}>
            <LocationOnIcon className={styles.icon} />
            <p>123 Street, New York, USA</p>
          </div>
          <div className={styles.contactItem}>
            <PhoneIcon className={styles.icon} />
            <p>+012 345 67890</p>
          </div>
          <div className={styles.contactItem}>
            <EmailIcon className={styles.icon} />
            <p>info@example.com</p>
          </div>
        </div>

        <div className={styles.column}>
          <h3 className={styles.heading}>FOLLOW US</h3>
          <p className={styles.description}>
            Amet elitr vero magna sed ipsum sit kasd sea elitr lorem rebum
          </p>
          <div className={styles.socialLinks}>
            <Link to="/twitter" className={styles.socialIcon}><TwitterIcon /></Link>
            <Link to="/facebook" className={styles.socialIcon}><FacebookIcon /></Link>
            <Link to="/linkedin" className={styles.socialIcon}><LinkedInIcon /></Link>
            <Link to="/instagram" className={styles.socialIcon}><InstagramIcon /></Link>
          </div>
        </div>

        <div className={styles.column}>
          <h3 className={styles.heading}>OPEN HOURS</h3>
          <div className={styles.hours}>
            <p>
              <strong>MONDAY - FRIDAY</strong> <br />
              8:00 AM - 8:00 PM
            </p>
            <p>
              <strong>SATURDAY - SUNDAY</strong> <br />
              2:00 PM - 8:00 PM
            </p>
          </div>
        </div>

        <div className={styles.column}>
          <h3 className={styles.heading}>NEWSLETTER</h3>
          <p className={styles.description}>
            Amet elitr vero magna sed ipsum sit kasd sea elitr lorem rebum
          </p>
          <div className={styles.newsletter}>
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.emailInput}
            />
            <button onClick={handleSignUp} className={styles.signUpBtn}>
              Sign Up
            </button>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          Copyright © <span className={styles.highlight}>Domain</span>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
