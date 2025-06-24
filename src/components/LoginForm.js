import React from 'react';
import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      setError('Будь ласка, заповніть всі поля');
      return;
    }

    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setError('Введіть правильний email');
      return;
    }

    if (cleanPassword.length < 6) {
      setError('Пароль повинен бути мінімум 6 символів');
      return;
    }

    if (cleanEmail.length > 50) {
      setError('Email занадто довгий');
      return;
    }

    if (cleanPassword.length > 50) {
      setError('Пароль занадто довгий');
      return;
    }

    setError('');
    console.log('Успішна авторизація:', { email: cleanEmail });
    alert('Успішний вхід!');
  };

  return (
    <Form onSubmit={handleSubmit} className="p-4 shadow-sm rounded bg-light" style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h3 className="text-center mb-4">Вхід до галереї</h3>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form.Group className="mb-3">
        <Form.Label>Email *</Form.Label>
        <Form.Control
          type="email"
          placeholder="Введіть email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          maxLength="50"
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Пароль *</Form.Label>
        <Form.Control
          type="password"
          placeholder="Мінімум 6 символів"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          maxLength="50"
        />
      </Form.Group>

      <Button variant="dark" type="submit" className="w-100">
        Увійти
      </Button>

      <div className="text-center mt-2">
        <small>* - обов'язкові поля</small>
      </div>
    </Form>
  );
}

export default LoginForm;
