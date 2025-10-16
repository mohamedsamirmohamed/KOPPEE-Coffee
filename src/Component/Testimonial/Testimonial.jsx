import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import Avatar from '@mui/material/Avatar';
import styles from '../Testimonial/Testimonial.module.css'; 
import Contact from '../Contact/Contact';

const Testimonial = () => {
  const testimonials = [
    {
      id: 1,
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      name: 'John Doe',
      profession: 'Profession',
      text: 'Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr eirmod clita lorem. Dolor tempor ipsum sanct clita',
    },
    {
      id: 2,
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      name: 'Jane Smith',
      profession: 'Profession',
      text: 'Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr eirmod clita lorem. Dolor tempor ipsum sanct clita',
    },
    {
      id: 3,
      image: 'https://randomuser.me/api/portraits/men/55.jpg',
      name: 'Michael Brown',
      profession: 'Profession',
      text: 'Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr eirmod clita lorem. Dolor tempor ipsum sanct clita',
    },
    {
      id: 4,
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      name: 'Sarah Wilson',
      profession: 'Profession',
      text: 'Another testimonial here to show the carousel working with more items.',
    },
     {
      id:5,
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      name: 'Sarah Wilson',
      profession: 'Profession',
      text: 'Another testimonial here to show the carousel working with more items.',
    },
     {
      id: 6,
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      name: 'Sarah Wilson',
      profession: 'Profession',
      text: 'Another testimonial here to show the carousel working with more items.',
    },
     {
      id: 7,
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      name: 'Sarah Wilson',
      profession: 'Profession',
      text: 'Another testimonial here to show the carousel working with more items.',
    },
  ];

  return (
    <><section className={styles.testimonialSection}>
          <div className={styles.container}>
              <div className={styles.header}>
                  <div className={styles.divider}></div>
                  <h4 className={styles.subHeading}>TESTIMONIAL</h4>
                  <h2 className={styles.mainHeading}>Our Clients Say</h2>
              </div>

              <Swiper
                  slidesPerView={1}
                  spaceBetween={30}
                  pagination={{
                      clickable: true,
                      bulletClass: styles.bullet,
                      bulletActiveClass: styles.bulletActive
                  }}
                  breakpoints={{
                      768: { slidesPerView: 2 },
                      992: { slidesPerView: 3 },
                  }}
                  modules={[Pagination]}
                  className={`${styles.mySwiper} testimonial-swiper`}
              >
                  {testimonials.map((testimonial) => (
                      <SwiperSlide key={testimonial.id}>
                          <div className={styles.testimonialCard}>
                              <div className={styles.clientInfo}>
                                  <Avatar
                                      src={testimonial.image}
                                      alt={testimonial.name}
                                      sx={{
                                          width: 70,
                                          height: 70,
                                          border: '2px solid #dda77f'
                                      }} />
                                  <div className={styles.clientDetails}>
                                      <h5 className={styles.clientName}>{testimonial.name}</h5>
                                      <p className={styles.clientProfession}>{testimonial.profession}</p>
                                  </div>
                              </div>
                              <p className={styles.testimonialText}>{testimonial.text}</p>
                          </div>
                      </SwiperSlide>
                  ))}
              </Swiper>
          </div>
      </section><section id="contact">
              <Contact />
          </section></>
  );
};

export default Testimonial;