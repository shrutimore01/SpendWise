# 💰 SpendWise – Personal Expense Tracker

SpendWise is a full-stack personal finance management application designed to help users track their expenses, manage income, set budgets and monitor their financial activities.

Built using Java Spring Boot, React.js and MySQL, the application provides secure authentication and separate financial records for every registered user.

## 🚀 Features

### 🔐 Authentication & Security
- User registration and login.
- JWT-based authentication.
- Secure password encryption using BCrypt.
- Multi-user data isolation.
- Users can access and manage only their own records.

### 💸 Expense Management
- Add, view, update and delete expenses.
- Organize expenses by category.
- Track expenses by date.

### 💵 Income Management
- Add and manage income records.
- Categorize income sources.
- View income history.

### 🎯 Budget Management
- Create monthly budgets.
- Set category-wise budget limits.
- Update and delete budgets.
- Track monthly budget information.

### 📊 Dashboard & Analytics
- View financial summaries.
- Monitor income and expenses.
- Analyze financial activities.

### 📅 Monthly History
- View previous monthly records.
- Filter financial information by month and year.
- Review historical expenses, income and budgets.

## 🛠️ Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios

**Backend**
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- Maven
- REST APIs

**Database**
- MySQL

**Development Tools**
- IntelliJ IDEA
- Visual Studio Code
- MySQL Workbench
- Git
- GitHub
- Postman

## 🏗️ Project Architecture

The application follows a layered architecture.

- Controller Layer – Handles HTTP requests and API endpoints.
- Service Layer – Contains business logic.
- Repository Layer – Handles database operations.
- Entity Layer – Defines database entities.
- Security Layer – Handles JWT authentication and authorization.
- Frontend Layer – Provides the user interface using React.js.

## 📂 Project Structure

```text
SpendWise/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/shruti/SpendWise/
│       │       ├── config/
│       │       ├── controller/
│       │       ├── dto/
│       │       ├── entity/
│       │       ├── repository/
│       │       └── service/
│       │
│       └── resources/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── public/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SpendWise
```

### 2. Configure MySQL

- Create a MySQL database named `spendwise`.
- Configure your database connection in `application.properties`.
- Add your database username and password.

### 3. Configure Backend

Run the Spring Boot application using IntelliJ IDEA or Maven.

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 4. Configure Frontend

Navigate to the frontend directory.

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🔒 Security

SpendWise uses JWT authentication to secure API endpoints.

Each financial record is associated with its registered user. Backend authorization ensures users cannot access, update or delete another user's financial records.

## 🎯 Project Objective

The main objective of SpendWise is to provide a simple and secure platform for managing personal finances, tracking spending habits and maintaining monthly budgets.

## 👩‍💻 Developed By

**Shruti More**

Full Stack Java Developer

Technologies: Java | Spring Boot | React.js | MySQL

---

⭐ If you find this project useful, consider giving it a star!
