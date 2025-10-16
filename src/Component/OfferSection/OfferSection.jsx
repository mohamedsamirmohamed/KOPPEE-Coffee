import React, { useState } from 'react'; // استيراد useState
import styles from '../OfferSection/OfferSection.module.css';
import coffeeBeansBackground from '../Images/ppppp.jpg';
import toast, { Toaster } from 'react-hot-toast';
import Testimonial from '../Testimonial/Testimonial';

export default function OfferSection() {
  // حالة لتخزين قيم الحقول
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    person: '1', // قيمة افتراضية لعدد الأشخاص
  });

  // دالة لتحديث حالة الحقول عند التغيير
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // التحقق من صحة البيانات
    if (!formData.name.trim()) { // .trim() لإزالة المسافات البيضاء
      toast.error('Please enter your name.');
      return; // توقف التنفيذ إذا كان الاسم فارغًا
    }
    if (!formData.email.trim()) {
      toast.error('Please enter your email.');
      return;
    }
    // يمكن إضافة تحقق بسيط للبريد الإلكتروني هنا
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        toast.error('Please enter a valid email address.');
        return;
    }
    if (!formData.date) {
      toast.error('Please select a date.');
      return;
    }
    if (!formData.time) {
      toast.error('Please select a time.');
      return;
    }
    if (parseInt(formData.person) < 1) { // التأكد أن عدد الأشخاص لا يقل عن 1
      toast.error('Number of persons must be at least 1.');
      return;
    }

    // إذا كانت جميع البيانات صالحة
    console.log('Booking Data:', formData); // يمكنك إرسال formData إلى API هنا

    toast.success('Your table has been booked successfully!');
    
    // اختياري: إعادة تعيين النموذج بعد الإرسال الناجح
    setFormData({
      name: '',
      email: '',
      date: '',
      time: '',
      person: '1',
    });
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.waveBackground}>
          {/* Offer Section */}
          <div
            className={styles.offerSection}
            style={{ backgroundImage: `url(${coffeeBeansBackground})` }}
          >
            <div className={styles.overlay}>
              <h2 className={styles.discount}>30% OFF</h2>
              <p className={styles.reservationText}>For Online Reservation</p>
              <p className={styles.description}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
              </p>
              <ul className={styles.featuresList}>
                <li>Lorem ipsum dolor sit amet</li>
                <li>Lorem ipsum dolor sit amet</li>
                <li>Lorem ipsum dolor sit amet</li>
              </ul>
            </div>
          </div>

          {/* Booking Form Section */}
          <div className={styles.bookingFormContainer}>
            <h3 className={styles.formTitle}>Book Your Table</h3>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <input
                  type="text"
                  placeholder="Name"
                  className={styles.input}
                  name="name" // إضافة خاصية name
                  value={formData.name} // ربط القيمة بحالة React
                  onChange={handleChange} // ربط دالة التغيير
                />
              </div>
              <div className={styles.formGroup}>
                <input
                  type="email"
                  placeholder="Email"
                  className={styles.input}
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.formGroup}>
                <input
                  type="date"
                  placeholder="Date"
                  className={styles.input}
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.formGroup}>
                <input
                  type="time"
                  placeholder="Time"
                  className={styles.input}
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.formGroup}>
                <input
                  type="number"
                  placeholder="Person"
                  className={styles.input}
                  name="person"
                  min="1"
                  value={formData.person}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className={styles.bookNowButton}>
                Book Now
              </button>
            </form>
          </div>
        </div>
      </div>
      <Toaster />

        
            <section id="testimonial">
              <Testimonial />
            </section>
    </>
  );
}