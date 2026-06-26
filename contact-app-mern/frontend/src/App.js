import React, { useState } from 'react';
import './styles/index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';
import Footer from './components/Footer';
import About from './components/About';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    // Save theme preference
    localStorage.setItem('theme', !isDark ? 'dark' : 'light');
  };

  // Load saved theme preference
  React.useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
    }
  }, []);

  return (
    <Router>
      <div className={`App ${isDark ? 'dark-mode' : 'light-mode'}`}>
        <Header isDark={isDark} toggleTheme={toggleTheme} />
        <Routes>
          <Route path="/" element={(
            <>
              <Hero isDark={isDark} />
              <main>
                <section className="contact-section" id="contact">
                  <div className="container">
                    <div className="contact-wrapper">
                      <ContactForm isDark={isDark} />
                      <ContactInfo isDark={isDark} />
                    </div>
                  </div>
                </section>
              </main>
            </>
          )} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer isDark={isDark} />
      </div>
    </Router>
  );
}

export default App;
