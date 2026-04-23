# Photo Gallery App

A responsive photo gallery application built with React, inspired by Unsplash. The project demonstrates fetching data from external APIs and managing a clean, multi-section user interface.

## Features

- **Dynamic Photo Gallery**: Fetches and displays images via an external API.
- **Client-side Navigation**: Seamless switching between Home, About, and Login sections without page reloads.
- **User Experience**: Includes a custom Preloader for smooth data transition and a responsive navigation bar.
- **Responsive Design**: Built with React-Bootstrap to ensure compatibility across all device sizes.

## Deployment

- **Multi-stage Docker Build**: Uses Node.js for building and a lightweight Nginx image for serving, significantly reducing the final image size.
- **Security**: Based on a non-privileged Nginx image to run the container without root access.
- **Docker Compose**: Ready-to-use orchestration for quick and consistent local deployment.

## Project Structure

- `components/`: Modular React components (NavBar, Gallery, LoginForm, etc.).
- `App.js`: The main entry point managing routing and application state.
- `App.css` & `index.css`: Custom styling and layout definitions.

## Technologies

- **Frontend**: React.js
- **Styling**: React-Bootstrap, CSS
- **Infrastructure**: Docker, Docker Compose, Nginx
- **Data**: Picsum API

## Building and running the application

### Build and run a container 
`docker compose up --build`

### Stop and remove containers
`docker compose down`

Application will be available at http://localhost:8080.


## Academic Context

This project was completed as part of the "Frontend Development" course at Kyiv-Mohyla Academy.
