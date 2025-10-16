import React from 'react';
import styles from './Menu.module.css'; // استيراد ملف CSS كوحدة

import blackCoffeeHot from '../Images/menu-1.jpg'; // استبدل بمسار الصورة الصحيح
import chocolateCoffeeHot from '../Images/menu-1.jpg'; // استبدل بمسار الصورة الصحيح
import coffeeMilkHot from '../Images/menu-2.jpg'; // استبدل بمسار الصورة الصحيح

import blackCoffeeCold from '../Images/menu-2.jpg'; // استبدل بمسار الصورة الصحيح
import chocolateCoffeeCold from '../Images/menu-3.jpg'; // استبدل بمسار الصورة الصحيح
import coffeeMilkCold from '../Images/menu-3.jpg'; // استبدل بمسار الصورة الصحيح
import OfferSection from '../OfferSection/OfferSection';


const MenuItem = ({ price, image, name, description }) => (
    <div className={styles.menuItem}>
        <div className={styles.itemImageContainer}>
            <img src={image} alt={name} className={styles.itemImage} />
            <span className={styles.priceTag}>${price}</span>
        </div>
        <div className={styles.itemDetails}>
            <h3 className={styles.itemName}>{name}</h3>
            <p className={styles.itemDescription}>{description}</p>
        </div>
    </div>
);

const Menu = () => {
    const hotCoffeeItems = [
        { price: 5, image: blackCoffeeHot, name: 'Black Coffee', description: 'Sit lorem ipsum et diam elitr est dolor sed duo guberg sea et et lorem dolor' },
        { price: 7, image: chocolateCoffeeHot, name: 'Chocolate Coffee', description: 'Sit lorem ipsum et diam elitr est dolor sed duo guberg sea et et lorem dolor' },
        { price: 9, image: coffeeMilkHot, name: 'Coffee With Milk', description: 'Sit lorem ipsum et diam elitr est dolor sed duo guberg sea et et lorem dolor' },
    ];

    const coldCoffeeItems = [
        { price: 5, image: blackCoffeeCold, name: 'Black Coffee', description: 'Sit lorem ipsum et diam elitr est dolor sed duo guberg sea et et lorem dolor' },
        { price: 7, image: chocolateCoffeeCold, name: 'Chocolate Coffee', description: 'Sit lorem ipsum et diam elitr est dolor sed duo guberg sea et et lorem dolor' },
        { price: 9, image: coffeeMilkCold, name: 'Coffee With Milk', description: 'Sit lorem ipsum et diam elitr est dolor sed duo guberg sea et et lorem dolor' },
    ];

    return <>
     <div className={styles.menuContainer}>
            <div className={styles.header}>
                <p className={styles.subHeading}>MENU & PRICING</p>
                <h1 className={styles.mainHeading}>Competitive Pricing</h1>
            </div>

            <div className={styles.menuContent}>
                <div className={styles.coffeeSection}>
                    <h2 className={styles.sectionTitle}>Hot Coffee</h2>
                    {hotCoffeeItems.map((item, index) => (
                        <MenuItem key={index} {...item} />
                    ))}
                </div>

                <div className={styles.verticalDivider}></div> {/* الخط الفاصل الرأسي */}

                <div className={styles.coffeeSection}>
                    <h2 className={styles.sectionTitle}>Cold Coffee</h2>
                    {coldCoffeeItems.map((item, index) => (
                        <MenuItem key={index} {...item} />
                    ))}
                </div>
            </div>
        </div>
      {/* سكشن الخدمات */}
      <section id="offerSection">
        <OfferSection />
      </section>
    
    </>
};

export default Menu;