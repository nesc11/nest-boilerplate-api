# NestJS API Boilerplate 🚀

This is a production-ready boilerplate designed for building robust, scalable, and secure REST APIs using NestJS (v11) and JavaScript/TypeScript. It integrates industry best practices for modular architecture, security, validation, and automated documentation.

## ✨ Key Features

- Secure by Default 🛡️: Global JWT authentication implemented via Passport.js. All endpoints are automatically protected unless explicitly marked with the custom @Public() decorator.
- RBAC (Role-Based Access Control) 👥: Built-in role management enforced by a global RolesGuard working alongside the custom @Roles(...) decorator.
- Dynamic Environment Validation ⚙️: Powered by Joi to automatically validate, clean, and parse environment variables (process.env). It converts strings into actual numeric types at runtime, eliminating the need for verbose configuration files.
- Centralized Exception Handling 🩺: Robust infrastructure prepared to catch database and infrastructure errors (e.g., mail service failures), channeling them cleanly through NestJS global exception filters.
- Integrated Swagger Documentation 📝: Unified custom decorators (ApiProfileDocs, etc.) to keep your controllers clean while generating a fully interactive Swagger UI detailing 200 OK, 401 Unauthorized, and 403 Forbidden HTTP responses.

---

## 🛠️ Prerequisites

Make sure you have the following installed on your local machine:

- Node.js (Version 18 or higher recommended)
- PostgreSQL (Or any database supported by your TypeORM configuration)
- A Node package manager (npm or yarn)

---

## 🚀 Getting Started (Installation Guide)

Follow these simple steps to get your local development environment up and running after cloning this repository:

### 1. Clone the Repository and Rename the Folder

If you are using this boilerplate as the foundation for a new app, clone it and name your destination folder accordingly:

```bash
git clone https://github.com/nesc11/nest-boilerplate-api.git my-new-api
cd my-new-api
```

### 2. Wipe Git History (Optional but Recommended)

If you want to unbind this project from the boilerplate repository and start your own clean Git history, run these commands in your terminal:

```bash
rm -rf .git
git init
```

### 3. Install Dependencies

Run your package manager to download all necessary NestJS, Passport, Joi, and TypeORM core modules:

```bash
npm install
```

### 4. Setup Environment Variables

The repository includes a structured .env.example file. Duplicate it to create your actual .env configuration:

```bash
cp .env.example .env
```

Open the newly created .env file and fill in the blank credentials corresponding to your local setup (Database credentials, JWT Secret, SMTP Mail settings, etc.).

### 5. Spin Up the Database (Docker)

Before starting the application, you need to launch the PostgreSQL database container. Ensure your Docker Desktop application is running, then execute:

```bash
docker compose up -d
```

This will download the PostgreSQL image (if you don't have it) and start the database service in the background.

### 6. Run the Application in Development Mode

Start the local NestJS server with hot-reload support enabled:

```bash
npm run start:dev
```

By default, the server will spin up on http://localhost:3000 (or whichever port you specified in your .env file).

---

## 📖 Accessing API Documentation (Swagger)

Once the local server is running, you can explore and interact with the API endpoints by navigating to:

http://localhost:3000/api/docs

(If you modified the port in your .env, make sure to update the URL above). From this dashboard, you can authorize requests by supplying your JWT token into the Bearer Auth header and preview detailed error schemas for 401 and 403 responses.

---

## 📁 Reusable Code Patterns

When scaling this project, keep in mind that route protection is enabled globally:

- Public Routes: Use the @Public() decorator on top of controller methods to bypass JWT validation (e.g., for login or register endpoints).
- Role-Protected Routes: Use the @Roles(Role.ADMIN) decorator to restrict endpoint access. The system will automatically interrupt requests and respond with a 403 Forbidden error if the authenticated user lacks the required privileges.
