import { Container, Card, Row, Col } from 'react-bootstrap';

function AboutSection() {
  return (
    <section id="about" className="py-5">
      <Container>
        <h2 className="mb-5 text-center text-dark fw-bold">Про сайт</h2>
        <Row className="g-4">
          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Фотогалерея</Card.Title>
                <Card.Text>
                  Цей сайт створено як фотогалерею, подібну до Unsplash. Він дозволяє
                  переглядати зображення, отримані через API, а також фільтрувати їх.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Технології</Card.Title>
                <Card.Text>
                  Реалізовано за допомогою <strong>React</strong> та <strong>React-Bootstrap</strong>. 
                  Підтримується асинхронне завантаження фото і модальні вікна.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Навчальний проєкт</Card.Title>
                <Card.Text>
                  Розроблено в рамках навчального проєкту для закріплення знань з Frontend-розробки.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default AboutSection;

