import React, { useEffect, useState } from 'react';
import NavBar from './components/NavBar';
import LoginForm from './components/LoginForm';
import Gallery from './components/Gallery';
import AboutSection from './components/AboutSection';
import PhotoModal from './components/PhotoModal';
import Preloader from './components/Preloader';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <div className="App">
      <NavBar
        onHomeClick={() => setCurrentPage('home')}
        onAboutClick={() => setCurrentPage('about')}
        onLoginClick={() => setCurrentPage('login')}
      />

      {currentPage === 'home' && (
        <>
          <Gallery />
          <PhotoModal />
        </>
      )}

      {currentPage === 'about' && <AboutSection />}
      {currentPage === 'login' && <LoginForm />}
    </div>
  );
}

export default App;




