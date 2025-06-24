// Preloader.js
import Spinner from 'react-bootstrap/Spinner';

function Preloader() {
  const preloaderStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  };

  return (
    <div style={preloaderStyle}>
      <Spinner animation="border" variant="primary" />
    </div>
  );
}

export default Preloader;
