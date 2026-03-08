# Full Stack Authentication & RBAC System

This project is a basic full-stack authentication system built using a Spring Boot backend and a React frontend. The goal of the project is to allow users to register, login, and access content based on their role (USER or ADMIN).

## Backend

The backend is built using Spring Boot and includes the following features:

- User registration API
- Login API with JWT authentication
- Role-based access control (USER / ADMIN)
- Spring Security configuration
- JWT filter and utility classes
- Database interaction using Spring Data JPA

## Frontend

The frontend is created using React.

Currently implemented:
- Basic project structure
- Initial UI setup

Due to ongoing university exams, the frontend integration and some additional features are still in progress.

## Technologies Used

Backend:
- Java 17
- Spring Boot
- Spring Security
- JWT
- Spring Data JPA
- Maven

Frontend:
- React
- JavaScript

## How to Run the Project

### Run Backend

Go to the backend folder:

cd auth-system
cd auth-system
Run the application:

.\mvnw.cmd spring-boot:run



### Run Frontend

Go to the frontend folder:

cd auth-frontend

Install dependencies:

npm install

Start the frontend:

npm start
