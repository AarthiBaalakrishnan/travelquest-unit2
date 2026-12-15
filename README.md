# TravelQuest

## Project Description

TravelQuest is a full-stack travel exploration application that helps users discover cities and famous destinations, test their travel knowledge, and organize places they would like to visit.

Users can explore destinations, search and filter places, take travel quizzes, view their quiz results, and create a personal bucket list. The application uses React for the frontend, Java Spring Boot for the backend, and MySQL for database storage.

## Features

- Explore cities and discover famous destinations.
- View place information and categories.
- Search and filter available places.
- Take travel quizzes and view quiz results.
- Add destinations to a personal bucket list.
- View saved bucket-list items.
- Update bucket-list items by marking places as visited.
- Delete items from the bucket list.
- Navigate between the Home, Explore, Quiz, Results, Bucket List, and About pages.

## Technologies Used

### Frontend
- React
- JavaScript
- Vite
- HTML
- CSS
- React Router

### Backend
- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate

### Database
- MySQL
- MySQL Connector/J

### Development and Testing Tools
- Visual Studio Code
- IntelliJ IDEA
- Git and GitHub
- Postman
- MySQL Workbench
- Maven
- JUnit

## Project Structure

```text
travelquest-unit2/
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── App.jsx
│   └── ...
├── travelquest/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/example/travelquest/
│   │       │   ├── controllers/
│   │       │   ├── models/
│   │       │   ├── repositories/
│   │       │   └── TravelquestApplication.java
│   │       └── resources/
│   └── pom.xml
├── travelquest-sql.sql
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following tools before running the application:

- Node.js and npm
- Java Development Kit (JDK) 21
- MySQL Server
- MySQL Workbench
- Git

### 1. Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/AarthiBaalakrishnan/travelquest-unit2.git
cd travelquest-unit2
```

### 2. Set Up the MySQL Database

1. Start your MySQL server.
2. Open MySQL Workbench.
3. Create a database named `travelquest_db`.
4. If needed, open and execute the `travelquest-sql.sql` script to initialize the database.

### 3. Configure the Backend Database Connection

The Spring Boot application uses the following environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

For Windows PowerShell, set these variables before starting the backend. Replace the example username and password with your own MySQL credentials.

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/travelquest_db"
$env:DB_USERNAME="your_mysql_username"
$env:DB_PASSWORD="your_mysql_password"
```

### 4. Start the Spring Boot Backend

Open a terminal in the backend folder:

```powershell
cd travelquest
.\mvnw.cmd spring-boot:run
```

The backend normally runs at:

`http://localhost:8080`

Keep this terminal running.

### 5. Install and Start the Frontend

Open a second terminal in the project root folder.

If you are already inside the `travelquest` folder, return to the project root first:

```powershell
cd ..
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser. It is normally:

`http://localhost:5173`

Keep both the frontend and backend running while using the application.

## API Endpoints

The Spring Boot backend provides REST API functionality for places and bucket-list items.

Main API resources:

- `/api/places`
- `/api/bucketlist`

The API supports retrieving, creating, updating, and deleting records through the appropriate HTTP methods.

## Wireframes

The wireframes illustrate the planned layout and user experience of TravelQuest.

![TravelQuest Wireframes](img.png)

[View the TravelQuest Wireframes in Miro](https://miro.com/app/board/uXjVHzMUUig=/)

## Entity Relationship Diagram

The Entity Relationship Diagram (ERD) illustrates the database entities, their attributes, and the relationships between them.

![TravelQuest Entity Relationship Diagram](img_1.png)

[View the TravelQuest ERD](https://dbdiagram.io/d/Travel-Quest-ERD-6b05fae36514799802f8fa42)

## Testing

The project was tested using several approaches:

- **Frontend build:** Ran `npm run build` to verify that the React application builds successfully.
- **Backend testing:** Ran the Maven test command to verify that the Spring Boot application context loads successfully.
- **API testing:** Used Postman to test the places and bucket-list API endpoints.
- **Manual testing:** Tested the application's pages and user interactions in the browser.
- **Bucket-list CRUD testing:** Tested creating, retrieving, updating, and deleting bucket-list items through the API.

The Spring Boot context-loading test completed successfully. API operations were also tested separately using Postman.

## Future Improvements

Potential future enhancements include:

- Adding user authentication and personalized accounts.
- Allowing users to save individual travel preferences.
- Expanding the collection of cities and destinations.
- Adding more quiz categories and questions.
- Providing more detailed destination information and images.

## Author

Developed as a full-stack application project for LaunchCode Unit 2.

## GitHub Repository

[View the TravelQuest GitHub Repository](https://github.com/AarthiBaalakrishnan/travelquest-unit2)
