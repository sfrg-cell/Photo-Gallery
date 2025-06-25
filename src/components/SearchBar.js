import React from 'react';
import { Row, Col, Form, Button, Alert } from 'react-bootstrap';

function SearchBar({ searchTerm, onSearchChange, onClearSearch, resultsCount }) {
  return (
    <React.Fragment>
      <Row className="mb-4">
        <Col md={10}>
          <Form.Control
            type="text"
            placeholder="Пошук по автору..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </Col>
        <Col md={2}>
          <Button 
            variant="outline-secondary" 
            onClick={onClearSearch}
            disabled={!searchTerm}
          >
            Очистити
          </Button>
        </Col>
      </Row>

      {searchTerm && (
        <Alert variant="info" className="mb-4">
          Знайдено {resultsCount} фото за запитом "{searchTerm}"
          {resultsCount === 0 && (
            <div>
              <br />
              <small>Спробуйте завантажити більше фото або змінити запит</small>
            </div>
          )}
        </Alert>
      )}
    </React.Fragment>
  );
}

export default SearchBar;