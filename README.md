# Budget Planner — Full-Stack Personal Finance Tracker

A containerized full-stack web application for tracking incomes, expenses, and real-time account balances, built with **Java 21 (Spring Boot 3)**, **Angular 17+**, **PostgreSQL**, **Docker Compose**, and **Microsoft Azure**.

---

## Architecture & Tech Stack

- **Backend:** Java 21, Spring Boot 3, Spring Data JPA, Jakarta Bean Validation, SpringDoc OpenAPI (Swagger UI)
- **Frontend:** Angular 17+ (Standalone Components), RxJS (`HttpClient`, `Observable`, `Subject` reactive state updates), Nginx
- **Database:** PostgreSQL 15 (local Docker container for development; Azure Database for PostgreSQL Flexible Server in production)
- **Containerization:** Multi-stage Docker builds orchestrated via Docker Compose (**4 containers**: `frontend`, `backend`, `db`, and automated `db-backup`)
- **Cloud Deployment:** Azure Container Registry (ACR), Azure App Service, and Azure Database for PostgreSQL

---

## Key Features

- **Transaction Management:** Create, update, delete, and filter income and expense entries via a RESTful API (`/api/transactions`).
- **Real-Time Balance Aggregation:** Calculates total income, total expenses, and net balance using Java Streams (`filter`, `map`, `reduce`) and `BigDecimal` precision.
- **Defense-in-Depth Validation:** Combines frontend form constraints with backend DTO validation (`Java Records` + `@Valid` + `BindingResult`) and centralized HTTP error handling (`400`, `404`, `500`).
- **Automated Database Backups:** Includes a dedicated 4th Docker container (`db-backup`) in `docker-compose.yml` for scheduled PostgreSQL dumps (`pg_dump`) to a persistent backup volume.
- **Environment-Aware Configuration:** Dynamically switches API endpoints (`environment.ts` / `environment.development.ts`) and backend CORS rules (`CORS_ALLOWED_ORIGINS`) between local Docker development and Azure production.

---

## REST API Endpoints

Interactive API documentation is available at `/swagger-ui.html` when the backend is running:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/transactions` | Retrieve all recorded transactions |
| `GET` | `/api/transactions/summary` | Retrieve aggregated total income, total expense, and net balance |
| `GET` | `/api/transactions/incomes` | Retrieve all income entries |
| `POST` | `/api/transactions/incomes` | Create a new income entry |
| `GET` | `/api/transactions/expenses` | Retrieve all expense entries |
| `POST` | `/api/transactions/expenses` | Create a new expense entry |
| `PUT` | `/api/transactions/{id}` | Update an existing transaction by ID |
| `DELETE` | `/api/transactions/{id}` | Delete a transaction by ID |

---

## Running Locally with Docker Compose

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd <repository-folder>
   ```

2. **Configure environment variables:**
   Ensure your `.env` or `docker-compose.yml` defines the database credentials and `CORS_ALLOWED_ORIGINS` matching your local frontend host/port.

3. **Build and start all four containers (`frontend`, `backend`, `db`, `db-backup`):**
   ```bash
   docker compose up --build -d
   ```

4. **Access the application:**
   - **Frontend UI:** `http://localhost:<frontend-port>` *(as mapped in `docker-compose.yml`)*
   - **Backend Swagger UI:** `http://localhost:8080/swagger-ui.html`

---

## Cloud Deployment (Microsoft Azure)

In production, the application runs as decoupled containers on **Microsoft Azure**:
- **Container Images:** Built and pushed to **Azure Container Registry (ACR)**.
- **Compute:** Hosted on **Azure App Service** (separate containers for the Spring Boot API and Angular/Nginx frontend) configured with environment variables for database connectivity and CORS.
- **Database:** Connected to a managed **Azure Database for PostgreSQL (Flexible Server)** instance.
