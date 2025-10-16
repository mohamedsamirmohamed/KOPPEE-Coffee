import image1 from '../Images/about.png';
import styles from '../About/About.module.css';
import CheckIcon from '@mui/icons-material/Check';
import Services from '../Services/Services';

export default function About() {
  return (
    <>
      <section className={styles.aboutSection}>
        <div className={styles.aboutHeader}>
          <p className={styles.aboutSubheading}>ABOUT US</p>
          <h2 className={styles.aboutHeading}>Serving Since 1950</h2>
        </div>

        <div className={styles.aboutContent}>
          {/* Our Story */}
          <div className={styles.storyColumn}>
            <h3 className={styles.columnTitle}>Our Story</h3>
            <p className={styles.columnText}>
              Eos kast eos dolor vero vero, lorem stet diam rebum. ipsum amet sed vero dolor sea
            </p>
            <p className={styles.columnText}>
              Takimata sed vero vero no sit sed, justo clita duo no duo amet et, nonumy kasd sed
              dolor eos diam lorem eirmod. Amet sit amet amet no. Est nonumy sed labore eirmod sit
              magna. Erat et erat justo sit ut. Labor diam sed ipsum et eirmod
            </p>
            <button className={styles.learnMoreButton}>Learn More</button>
          </div>

          {/* الصورة */}
          <div className={styles.imageColumn}>
            <img src={image1} alt="Coffee Splash" className={styles.coffeeSplash} />
          </div>

          {/* Our Vision */}
          <div className={styles.visionColumn}>
            <h3 className={styles.columnTitle}>Our Vision</h3>
            <p className={styles.columnText}>
              Invidunt lorem justo sanctus clita. Erat, lorem labore ea, justo dolor lorem ipsum ut
              sed eos, ipsum et dolor kasd sit ea juso. Erat justo sed sed diam. Ea et erat ut sed
              diam sea ipsum est dolor
            </p>
            <ul className={styles.visionFeatures}>
              <li className={styles.featureItem}>
                <CheckIcon className={styles.checkIcon} /> Lorem ipsum dolor sit amet
              </li>
              <li className={styles.featureItem}>
                <CheckIcon className={styles.checkIcon} /> Lorem ipsum dolor sit amet
              </li>
              <li className={styles.featureItem}>
                <CheckIcon className={styles.checkIcon} /> Lorem ipsum dolor sit amet
              </li>
            </ul>
            <button className={styles.readMoreButton}>Learn More</button>
          </div>
        </div>
      </section>

      {/* سكشن الخدمات */}
      <section id="service">
        <Services />
      </section>
    </>
  );
}
