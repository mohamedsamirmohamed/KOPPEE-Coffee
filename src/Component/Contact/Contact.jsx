import React from 'react';
import styles from './Contact.module.css'; // Assuming your CSS is in Contact.module.css
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet'; // Import Leaflet to fix default icon issue

// Fix for default marker icon not showing up in Leaflet with Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});


export default function Contact() {
  return (
    <section className={styles.contactSection}>
      <p className={styles.subHeading}>CONTACT US</p> {/* Changed to a class for styling */}
      <h2 className={styles.mainHeading}>Feel Free To Contact</h2> {/* Changed to a class for styling */}
      
      {/* Top row for Address, Phone, Email */}
      <div className={styles.topContactInfoRow}>
        <div className={styles.infoItem}>
          <LocationOnIcon className={styles.icon} />
          <p className={styles.infoTitle}>Address</p>
          <p className={styles.infoDetail}>123 Street, New York, USA</p>
        </div>
        <div className={styles.infoItem}>
          <PhoneIcon className={styles.icon} />
          <p className={styles.infoTitle}>Phone</p>
          <p className={styles.infoDetail}>+012 345 6789</p>
        </div>
        <div className={styles.infoItem}>
          <EmailIcon className={styles.icon} />
          <p className={styles.infoTitle}>Email</p>
          <p className={styles.infoDetail}>info@example.com</p>
        </div>
      </div>

      {/* Map and Form in a new container for horizontal layout */}
      <div className={styles.mapFormContainer}>
        {/* Map Container */}
        <div className={styles.mapContainer}>
          <MapContainer center={[40.7128, -74.0060]} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={[40.7128, -74.0060]}>
              <Popup>
                Our Office Location in New York
              </Popup>
            </Marker>
          </MapContainer>
        </div>

        {/* Contact Form */}
        <div className={styles.contactForm}>
          <div className={styles.formGroup}>
            <input type="text" placeholder="Your Name" className={styles.inputField} />
          </div>
          <div className={styles.formGroup}>
            <input type="email" placeholder="Your Email" className={styles.inputField} />
          </div>
          <div className={styles.formGroup}>
            <input type="text" placeholder="Subject" className={styles.inputField} />
          </div>
          <div className={styles.formGroup}>
            <textarea placeholder="Message" className={styles.textareaField}></textarea>
          </div>
          <button type="submit" className={styles.submitButton}>Send Message</button>
        </div>
      </div>
    </section>
  );
}