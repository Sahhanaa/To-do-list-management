# Todo App (Spring Boot + PostgreSQL + JWT + Fetch API frontend)

## Stack
- Spring Boot 3.3, Spring Web, Spring Data JPA, Spring Security
- PostgreSQL (data stored in DB)
- Lombok
- JWT auth (jjwt)
- Plain HTML/CSS/JS frontend using `fetch()` (no build step, served as static files)

## 1. Setup PostgreSQL
```sql
CREATE DATABASE todoapp;
```
Update credentials in `src/main/resources/application.properties` if different from
`postgres` / `postgres`.

## 2. Open in VS Code
- Install the "Extension Pack for Java" and "Spring Boot Extension Pack".
- Open the `todo-app` folder.
- Let Maven download dependencies (or run `mvn clean install` in the terminal).

## 3. Run
```bash
mvn spring-boot:run
```
App starts on **http://localhost:8080**

## 4. Use the app
Open **http://localhost:8080** in the browser — that loads `index.html` (Login screen).
- Sign Up → creates a user (stored in `users` table, password BCrypt-hashed)
- Login → returns a JWT, stored in `localStorage`, sent as `Authorization: Bearer <token>`
  on every API call from `js/api.js`
- Dashboard → `GET /api/users` (all users + task counts)
- My Tasks → `GET /api/tasks` (only the logged-in user's tasks)
- Add Task → `POST /api/tasks`
- View Task → `GET /api/tasks/{id}`, Edit → `PUT /api/tasks/{id}`, Delete → `DELETE /api/tasks/{id}`
- Reset Password → `POST /api/auth/reset-password`
- Logout → clears local storage token

## API summary
| Method | Endpoint                  | Auth | Description             |
|--------|----------------------------|------|--------------------------|
| POST   | /api/auth/signup           | No   | Register new user       |
| POST   | /api/auth/login             | No   | Login, returns JWT      |
| POST   | /api/auth/reset-password    | No   | Reset password by email |
| GET    | /api/tasks                  | Yes  | List my tasks           |
| GET    | /api/tasks/{id}              | Yes  | Get one task             |
| POST   | /api/tasks                   | Yes  | Create task              |
| PUT    | /api/tasks/{id}               | Yes  | Update task              |
| DELETE | /api/tasks/{id}                | Yes  | Delete task             |
| GET    | /api/users                   | Yes  | All users + task counts |

## Notes / things to harden before production
- `app.jwt.secret` in `application.properties` should come from an environment
  variable, not be committed to source control.
- Reset Password here directly accepts a new password by email (matches the
  wireframe, which has no OTP/email-link step). In production you'd normally
  email a one-time reset link/token instead.
- `spring.jpa.hibernate.ddl-auto=update` is convenient for development;
  use proper migrations (Flyway/Liquibase) for production.
