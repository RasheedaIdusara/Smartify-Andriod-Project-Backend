# Smartify – REST API & Web Admin Panel

![Java](https://img.shields.io/badge/Java-17-ED8B00?logo=openjdk&logoColor=white)
![Jersey](https://img.shields.io/badge/Jersey-3.1.10-2563EB)
![Tomcat](https://img.shields.io/badge/Tomcat-11.0.12-F8DC75?logo=apachetomcat&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase_Admin-9.2.0-FFCA28?logo=firebase&logoColor=black)
![Maven](https://img.shields.io/badge/Maven-Build-C71A36?logo=apachemaven&logoColor=white)

The Smartify backend is the companion administration service for the native Android Smartify M-commerce application. It provides a Jersey REST API backed by Cloud Firestore and serves an HTML, Tailwind CSS and JavaScript administration frontend through embedded Apache Tomcat.

Developed for **Handheld Device Programming II (HHDP II)** as an academic software engineering project. The Android application accesses Firebase directly; this backend is used by the web admin panel rather than acting as a gateway for all Android operations.

> **Educational prototype — local demo only.** The current admin authentication is a hardcoded credential check with HTTP sessions. Management endpoints do not enforce sufficient server-side authorization. Do not expose the running server to the public internet or connect it to production/customer data.

## Web admin preview

![Product management](docs/images/admin-products.png)

## Features

- Admin login, session status and logout endpoints (demo implementation).
- Product listing, creation, editing and deletion.
- Category creation/listing and brand creation/listing by category.
- User listing and user status updates.
- Shared product and user records with the Android application through Firestore.
- Web UI using HTML, Tailwind CSS and JavaScript Fetch API.

Order management, payments and customer support are handled in the Android application and are not exposed as endpoints in this backend.

## Technology stack

| Component | Technology |
| --- | --- |
| Language | Java 17 |
| REST framework | Jersey / Jakarta REST 3.1.10 |
| JSON serialization | Jersey Jackson 3.1.10 |
| Server | Embedded Apache Tomcat 11.0.12 |
| Database access | Firebase Admin SDK 9.2.0 / Cloud Firestore |
| Build | Maven, WAR packaging |
| Model helpers | Lombok 1.18.30 |
| Web frontend | HTML, Tailwind CSS CDN, JavaScript |

## Architecture

```mermaid
flowchart LR
    W[Web admin UI] -->|Fetch /api| R[Jersey REST controllers]
    R --> F[Firebase Admin SDK]
    F --> D[(Cloud Firestore)]
    A[Android app] --> D
    A --> AU[Firebase Authentication]
```

## Project structure

```text
smartify-backend/
├── pom.xml
└── src/main/
    ├── java/lk/smartify/
    │   ├── Main.java           # Embedded server entry point
    │   ├── config/             # Jersey configuration and CORS filter
    │   ├── controller/         # REST endpoints
    │   ├── model/              # Data models
    │   └── util/FirebaseUtil.java
    ├── resources/              # Local Firebase configuration (not committed)
    └── webapp/admin/           # HTML, CSS and JavaScript admin pages
```

## REST API reference

Base URL: `http://localhost:8080/api`

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/test` | API health check |
| POST | `/admin/index` | Demo admin login |
| GET | `/admin/check-session` | Check session status |
| POST | `/admin/logout` | Invalidate session |
| GET | `/categories` | List categories |
| POST | `/categories` | Add category |
| GET | `/brands?categoryId={categoryId}` | List brands by category |
| POST | `/brands` | Add brand |
| GET | `/products` | List products |
| POST | `/products` | Add product |
| PUT | `/products/{id}` | Update product |
| DELETE | `/products/{id}` | Delete product |
| GET | `/users` | List users |
| PUT | `/users/{id}/status` | Update user status |

## Getting started (local development only)

### Requirements

- JDK 17, Maven and IntelliJ IDEA or another Java IDE.
- A separate development Firebase project with Cloud Firestore enabled and synthetic test data.

### Configuration and run

1. Open the backend directory containing `pom.xml` and import it as a Maven project.
2. The current `FirebaseUtil` reads `firebase-key.json` from the classpath. For a local-only demo, place your own development service account file in `src/main/resources/firebase-key.json` and ensure it is ignored by Git. Never reuse the key supplied in the original project archive; revoke it. Prefer changing the implementation to Application Default Credentials or an external credential path before distribution.
3. Replace the hardcoded admin credentials with a secure implementation before sharing or hosting a running instance.
4. Run `lk.smartify.Main` in the IDE with the backend project root as the working directory. Alternatively, use Maven:

```bash
mvn compile exec:java -Dexec.mainClass=lk.smartify.Main
```

5. Open `http://localhost:8080/api/test` to check the REST route. Expected response: `API Working`.
6. Open `http://localhost:8080/admin/index.html` for the admin frontend. The JavaScript currently targets localhost port 8080, and the CORS filter permits `http://127.0.0.1:5500` for separate local frontend development. Adjust these settings if your local environment differs.

The entry point starts Tomcat directly, maps Jersey to `/api/*` and serves `src/main/webapp` from the project root. No separate Tomcat installation is necessary for this local run path. These instructions were derived from the supplied source and have not been build-tested.

## Security limitations and future work

- Replace hardcoded admin login with secure authentication and enforce server-side authorization for every administrative operation.
- Store service-account credentials outside the repository and build artifacts; use least-privilege IAM. Never publish the `target/` folder or WAR files containing credentials.
- Restrict CORS, validate request payloads and implement production-appropriate session security, logging and HTTPS.
- Use server-side payment verification and transactional stock changes before production commerce use; these are not implemented by this backend.
- Add automated endpoint tests and integration tests using an isolated development environment.

## Companion Android project

<!-- Add the actual Android repository URL here when it is published. -->

The Android project contains customer shopping workflows, Firebase Authentication, cart/wishlist, sandbox payment, order tracking, customer support and Android admin screens.

## References

- [Jersey](https://eclipse-ee4j.github.io/jersey/)
- [Apache Tomcat](https://tomcat.apache.org/)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
- [Maven](https://maven.apache.org/)

## Author

**Rasheeda Idusara** — Software Engineering Student
