import React, { useState } from 'react';
import styles from './Navbar.module.css';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // أسماء السكاشن وأماكنها في الصفحة
  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Service', id: 'service' },
    { name: 'Menu', id: 'menu' },
    { name: 'OfferSection', id: 'offerSection' },
    { name: 'Testimonial', id: 'testimonial' },
    { name: 'Contact', id: 'contact' },
    
  ];

  // دالة التمرير إلى السكشن المطلوب
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false); // يقفل القائمة في الموبايل بعد الضغط
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* الشعار */}
        <div className={styles.logo}>KOPPEE</div>

        {/* زر القائمة (موبايل) */}
        <div className={styles.menuIcon} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <CloseIcon fontSize="large" /> : <MenuIcon fontSize="large" />}
        </div>

        {/* روابط النافبار */}
        <div className={styles.navLinks}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={styles.navItem}
              onClick={() => scrollToSection(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* القائمة الجانبية (موبايل) */}
        <div className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>
          <div className={styles.sidebarCloseButton} onClick={() => setIsOpen(false)}>
            <CloseIcon fontSize="large" />
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={styles.sidebarItem}
              onClick={() => scrollToSection(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* تظليل عند الفتح */}
        {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)}></div>}
      </div>
    </nav>
  );
}
