import React from 'react';
import '../styles/ContactInfo.css';

const ContactInfo = ({ isDark }) => {
  return (
    <div className={`contact-info-wrapper ${isDark ? 'dark' : 'light'}`}>
      {/* Contact details intentionally removed (footer contains contact info) */}
    </div>
  );
};
 
export default ContactInfo;

