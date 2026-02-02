# {{PROJECT_NAME}}

{{PROJECT_DESCRIPTION}}

## Prerequisites

- Java {{JAVA_VERSION}} or higher
- Maven 3.6+
- {{DATABASE_TYPE}} (if using database)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd {{ARTIFACT_ID}}
```

### 2. Configure the database

Update `src/main/resources/application.yml` or `application-dev.yml` with your database credentials:

```yaml
spring:
  datasource:
    url: jdbc:{{DATABASE_TYPE}}://localhost:5432/{{DATABASE_NAME}}
    username: your_username
    password: your_password
```

### 3. Build the project

```bash
mvn clean install
```

### 4. Run the application

```bash
mvn spring-boot:run
```

Or run with a specific profile:

```bash
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### 5. Run tests

```bash
mvn test
```

## Available Endpoints

The application runs on `http://localhost:8080` by default.

### API Documentation

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **OpenAPI Docs**: http://localhost:8080/api-docs

### Health Check

- **Health**: http://localhost:8080/actuator/health
- **Metrics**: http://localhost:8080/actuator/metrics
- **Prometheus**: http://localhost:8080/actuator/prometheus

### Example API Endpoints

- `GET /api/v1/users` - Get all users
- `GET /api/v1/users/{id}` - Get user by ID
- `POST /api/v1/users` - Create a new user
- `PUT /api/v1/users/{id}` - Update a user
- `DELETE /api/v1/users/{id}` - Delete a user

## Project Structure

```
{{ARTIFACT_ID}}/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── {{BASE_PACKAGE_PATH}}/
│   │   │       ├── config/          # Configuration classes
│   │   │       ├── controller/      # REST controllers
│   │   │       ├── service/         # Business logic
│   │   │       ├── repository/      # Data access layer
│   │   │       ├── model/           # Domain entities
│   │   │       ├── dto/             # Data Transfer Objects
│   │   │       ├── mapper/          # Object mappers
│   │   │       ├── exception/       # Custom exceptions and handlers
│   │   │       └── Application.java # Main class
│   │   └── resources/
│   │       ├── application.yml      # Main configuration
│   │       ├── application-dev.yml  # Dev profile
│   │       └── application-prod.yml # Production profile
│   └── test/                        # Test classes
├── pom.xml
└── README.md
```

## Building for Production

### Create executable JAR

```bash
mvn clean package
```

The JAR file will be created in `target/{{ARTIFACT_ID}}-0.0.1-SNAPSHOT.jar`

### Run the JAR

```bash
java -jar target/{{ARTIFACT_ID}}-0.0.1-SNAPSHOT.jar
```

### Run with production profile

```bash
java -jar -Dspring.profiles.active=prod target/{{ARTIFACT_ID}}-0.0.1-SNAPSHOT.jar
```

## Docker Support

### Build Docker image

```bash
docker build -t {{ARTIFACT_ID}}:latest .
```

### Run with Docker

```bash
docker run -p 8080:8080 {{ARTIFACT_ID}}:latest
```

## Technologies Used

- **Spring Boot {{SPRING_BOOT_VERSION}}**
- **Java {{JAVA_VERSION}}**
- **Maven**
{{TECHNOLOGIES_LIST}}

## License

[Specify your license here]
