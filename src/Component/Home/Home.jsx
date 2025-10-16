import React, { useState, useEffect } from 'react';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import image1 from '../Images/carousel-1.jpg';
import image2 from '../Images/carousel-2.jpg';
import image3 from '../Images/service-2.jpg';
import styles from '../Home/Home.module.css';
import Navbar from '../Navbar/Navbar';
import About from '../About/About';

const slides = [
  { title: 'We Have Been Serving', mainText: 'COFFEE', subtitle: '* SINCE 1950 *', image: image1 },
  { title: 'Premium Quality', mainText: 'BEANS', subtitle: '* FRESH ROASTED *', image: image2 },
  { title: 'Experience The Best', mainText: 'TASTE', subtitle: '* EVERY DAY *', image: image3 },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const interval = setInterval(() => nextSlide(), 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* سكشن الهوم */}
      <section id="home" className="relative w-full h-screen overflow-hidden">
        <Navbar />

        {slides.map((slide, index) => (
          <div
            key={index}
            className={`${styles.carouselBackground} ${index === currentSlide ? styles.active : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          ></div>
        ))}

        <div className={styles.darkOverlay}></div>

        <div className={styles.content}>
          <div className={styles.animateFadeIn}>
            <div className={styles.title}>{slides[currentSlide].title}</div>
            <div className={styles.mainText}>
              {slides[currentSlide].mainText.split(' ').map((word, index) => (
                <div key={index}>{word}</div>
              ))}
            </div>
            <div className={styles.subtitle}>{slides[currentSlide].subtitle}</div>
          </div>

          <button onClick={prevSlide} className={`${styles.navButton} ${styles.left}`}>
            <ArrowBackIos fontSize="large" />
          </button>
          <button onClick={nextSlide} className={`${styles.navButton} ${styles.right}`}>
            <ArrowForwardIos fontSize="large" />
          </button>
        </div>
      </section>

      {/* موجة تحت السلايدر */}
      <div className={styles.bottomWave}></div>

      {/* سكشن About */}
      <section id="about">
        <About />
      </section>
    </>
  );
}
