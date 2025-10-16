import React, { useState } from 'react';
import styles from '../Services/Services.module.css';
import { toast, Toaster } from 'react-hot-toast'; // استيراد toast و Toaster

// استيراد الصور
import deliveryImage from '../Images/service-1.jpg';
import coffeeBeansImage from '../Images/service-2.jpg';
import latteArtImage from '../Images/service-3.jpg';
import tableBookingImage from '../Images/service-4.jpg';
import Menu  from '../Menu/Menu';

const Services = () => {
  const [email, setEmail] = useState(''); // لتخزين البريد المدخل

  const handleSignup = () => {
    if (email.trim() === '') {
      toast.error('Please enter your email!'); // رسالة خطأ لو فاضي
    } else {
      toast.success('Thank you for signing up!'); // رسالة نجاح
      setEmail(''); // مسح الحقل بعد التسجيل
    }
  };

  return (
    <>
      {/* Toaster بيظهر كل التوست */}
      <Toaster position="top-center" reverseOrder={false} />

      <div className={styles.servicesContainer}>
        <p className={styles.ourServicesHeading}>OUR SERVICES</p>
        <h2 className={styles.mainHeading}>Fresh & Organic Beans</h2>

        <div className={styles.gridContainer}>
          {/* ... الخدمات كما هي بدون تغيير */}
          <div className={styles.serviceItem}>
            <img src={deliveryImage} alt="Fastest Door Delivery" className={styles.serviceImage} />
            <div className={styles.serviceContent}>
              <div className={styles.iconAndTitle}>
                <span className={styles.icon}><i className="fas fa-truck"></i></span>
                <h3 className={styles.serviceTitle}>Fastest Door Delivery</h3>
              </div>
              <p className={styles.serviceDescription}>
                Sit lorem ipsum et diam elit est, dolor sed sed duo. Cuberg sea et, lorem dolor
                sed est sit invidunt, dolore tempor diam ipsum takima erat tempor
              </p>
            </div>
          </div>
          <div className={styles.serviceItem}>
            <img src={coffeeBeansImage} alt="Fresh Coffee Beans" className={styles.serviceImage} />
            <div className={styles.serviceContent}>
              <div className={styles.iconAndTitle}>
                <span className={styles.icon}><i className="fas fa-mug-hot"></i></span>
                <h3 className={styles.serviceTitle}>Fresh Coffee Beans</h3>
              </div>
              <p className={styles.serviceDescription}>
                Sit lorem ipsum et diam elit est, dolor sed sed duo. Cuberg sea et, lorem dolor
                sed est sit invidunt, dolore tempor diam ipsum takima erat tempor
              </p>
            </div>
          </div>
          <div className={styles.serviceItem}>
            <img src={latteArtImage} alt="Best Quality Coffee" className={styles.serviceImage} />
            <div className={styles.serviceContent}>
              <div className={styles.iconAndTitle}>
                <span className={styles.icon}><i className="fas fa-coffee"></i></span>
                <h3 className={styles.serviceTitle}>Best Quality Coffee</h3>
              </div>
              <p className={styles.serviceDescription}>
                Sit lorem ipsum et diam elit est, dolor sed sed duo. Cuberg sea et, lorem dolor
                sed est sit invidunt, dolore tempor diam ipsum takima erat tempor
              </p>
            </div>
          </div>
          <div className={styles.serviceItem}>
            <img src={tableBookingImage} alt="Online Table Booking" className={styles.serviceImage} />
            <div className={styles.serviceContent}>
              <div className={styles.iconAndTitle}>
                <span className={styles.icon}><i className="fas fa-calendar-alt"></i></span>
                <h3 className={styles.serviceTitle}>Online Table Booking</h3>
              </div>
              <p className={styles.serviceDescription}>
                Sit lorem ipsum et diam elit est, dolor sed sed duo. Cuberg sea et, lorem dolor
                sed est sit invidunt, dolore tempor diam ipsum takima erat tempor
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sunday Special Offer */}
      <div className={styles.offerBannerContainer}>
        <div className={styles.offerContent}>
          <p className={styles.discountPercentage}>50% OFF</p>
          <h2 className={styles.specialOfferHeading}>Sunday Special Offer</h2>
          <p className={styles.offerValidity}>Only for Sunday from 1st Jan to 30th Jan 2045</p>
          <div className={styles.emailSignup}>
            <input
              type="email"
              placeholder="Your Email"
              className={styles.emailInput}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className={styles.signupButton} onClick={handleSignup}>
              Sign Up
            </button>
          </div>
        </div>
      </div>

       {/* سكشن الخدمات */}
      <section id="menu">
        <Menu />
      </section>
    </>
  );
};

export default Services;
