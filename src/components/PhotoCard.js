import React from 'react';
import { Card } from 'react-bootstrap';

function PhotoCard({ photo, onClick }) {
  return (
    <Card 
      style={{ cursor: 'pointer' }} 
      onClick={() => onClick(photo)}
    >
      <Card.Img variant="top" src={photo.download_url} alt={photo.author} />
      <Card.Body>
        <Card.Title>Автор: {photo.author}</Card.Title>
      </Card.Body>
    </Card>
  );
}

export default PhotoCard;



