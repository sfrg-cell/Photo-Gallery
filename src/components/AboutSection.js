import Container from 'react-bootstrap/Container';

function AboutSection() {
  return (
    <section id="about" className="py-5 bg-light">
      <Container>
        <h2 className="mb-4 text-center">Про сайт</h2>
        <p>
          Цей сайт створено як фотогалерею, подібну до Unsplash. Він дозволяє
          переглядати зображення, отримані через API, а також здійснювати фільтрацію
          за категоріями або ключовими словами.
        </p>
        <p>
          Реалізовано за допомогою бібліотеки <strong>React</strong> та
          стилізовано з використанням <strong>React-Bootstrap</strong>.
          Вебсайт підтримує асинхронне завантаження фотографій, логін користувачів
          та модальне вікно з детальним переглядом фото.
        </p>
        <p>
          Розроблено в рамках навчального проєкту для закріплення знань із
          Frontend-розробки.
        </p>
      </Container>
    </section>
  );
}

export default AboutSection;
