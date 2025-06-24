import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import PhotoCard from './PhotoCard';
import PhotoModal from './PhotoModal';
import SearchBar from './SearchBar';

function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [allPhotos, setAllPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = () => {
    setIsLoading(true);
    fetch(`https://picsum.photos/v2/list?page=${page}&limit=12`)
      .then((res) => res.json())
      .then((data) => {
        const newPhotos = [...allPhotos, ...data];
        setAllPhotos(newPhotos);
        setPage((prev) => prev + 1);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setPhotos(allPhotos);
    } else {
      const filtered = allPhotos.filter((photo) =>
        photo.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setPhotos(filtered);
    }
  }, [searchTerm, allPhotos]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  const handlePhotoClick = (photo) => {
    setSelectedPhoto(photo);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPhoto(null);
  };

  return (
    <Container className="mt-4">
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onClearSearch={handleClearSearch}
        resultsCount={photos.length}
      />

      <Row>
        {photos.map((photo) => (
          <Col key={photo.id} sm={6} md={4} lg={3} className="mb-4">
            <PhotoCard 
              photo={photo} 
              onClick={handlePhotoClick}
            />
          </Col>
        ))}
      </Row>

      {photos.length === 0 && !isLoading && !searchTerm && (
        <div className="text-center">
          <p>Немає фото для відображення</p>
        </div>
      )}

      <div className="text-center mb-4">
        <Button variant="dark" onClick={loadPhotos} disabled={isLoading}>
          {isLoading ? 'Завантаження...' : 'Завантажити ще'}
        </Button>
      </div>

      <PhotoModal
        photo={selectedPhoto}
        show={showModal}
        onClose={handleCloseModal}
      />
    </Container>
  );
}

export default Gallery;

