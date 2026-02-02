---
name: spring-boot-builder
description: Guide users through creating new Spring Boot backend applications with Maven. Use when users want to create, scaffold, or initialize a Spring Boot project, Java REST API, microservice, or enterprise application. Provides interactive workflow to collect all necessary information (Java version, Spring Boot version, dependencies, database configuration) and generates a complete project structure with pom.xml, application configuration, and recommended architecture.
---

# Spring Boot Builder

## Overview

This skill guides you through creating a complete Spring Boot backend application with Maven. It provides an interactive workflow to collect all necessary project information and generates a well-structured, production-ready Spring Boot application.

## Application Creation Workflow

Follow these steps to create a new Spring Boot application:

### 1. Gather Project Requirements

Ask the user for the following information using ask_questions tool. Present options to guide them through standard choices:

**Project Metadata:**
- **Group ID**: Maven group identifier (e.g., `com.company.project`)
- **Artifact ID**: Project name (e.g., `my-backend`)
- **Package Name**: Base package (defaults to groupId.artifactId)
- **Project Description**: Brief description of the application
- **Port**: Default server port (default: 8080)

**Java Configuration:**
- **Java Version**: Ask which version to use
  - Java 21 (Latest LTS, recommended)
  - Java 17 (LTS)
  - Java 11 (Legacy LTS)
  - Java 8 (Legacy)

**Spring Boot Version:**
- **Spring Boot Version**: Ask which version to use
  - 4.0.x (Latest, requires Java 17+, recommended Java 21)
  - 3.3.x (Stable, requires Java 17+)
  - 3.2.x (Maintenance)
  - 2.7.x (Legacy, maintenance mode)

**Application Type:** Determine the primary application type:
- REST API / Microservice (recommended)
- Monolithic Web Application
- Batch Processing Application
- Reactive Application (WebFlux)
- GraphQL API
- Message-Driven Application
- Scheduled Tasks Application

**Architecture Pattern:**
- Layered Architecture (Controller-Service-Repository, recommended)
- Domain-Driven Design (DDD)
- Hexagonal Architecture (Ports & Adapters)
- Clean Architecture
- Simple/Flat Structure

### 2. Select Spring Boot Dependencies

**IMPORTANT**: The ask_questions tool has a limit of 6 options per question. To present all dependency options to the user, you MUST ask **MULTIPLE SEQUENTIAL QUESTIONS**, each with up to 6 options, organized by category. Do NOT skip categories or combine too many options into one question.

**Strategy**: Present approximately 22 sequential questions to cover all dependency categories. Each question should use `multiSelect: true` to allow multiple selections. The user will see ALL options across these questions.

Based on the application type, ask the user to select dependencies through a series of questions. See [references/spring-modules.md](references/spring-modules.md) for comprehensive module details.

**Ask the following questions in sequence (use multiSelect: true for all dependency questions):**

**Question 1 - Core Web Framework:**
Present these options to choose from:

**Question 1 - Core Web Framework:**
Present these options to choose from:
- Spring Web (REST APIs, recommended for REST)
- Spring Reactive Web (WebFlux for reactive)
- Spring HATEOAS (Hypermedia REST)
- Spring GraphQL (GraphQL APIs)
- Spring WebSocket (WebSocket support)
- Spring Web Services (SOAP)

**Question 2 - Data Access Layer:**
Present these options (Part 1):
- Spring Data JPA (SQL with Hibernate, recommended)
- Spring Data MongoDB (MongoDB NoSQL)
- Spring Data Redis (Redis support)
- Spring Data Elasticsearch (Search engine)
- Spring Data JDBC (Lightweight JDBC)
- Spring Data R2DBC (Reactive database)

**Question 3 - Additional Data Access:**
Present these options (Part 2):
- Spring Data Neo4j (Graph database)
- Spring Data Cassandra (Cassandra NoSQL)
- Spring Data Couchbase (Couchbase NoSQL)
- MyBatis (SQL mapping framework)
- jOOQ (Type-safe SQL)
- None of these

**Question 4 - Database Drivers:**
Present these options:
- PostgreSQL Driver (recommended for production)
- MySQL Driver
- MariaDB Driver
- H2 Database (In-memory, testing/dev)
- Oracle Driver
- SQL Server Driver

**Question 5 - Database Migration & NoSQL Drivers:**
Present these options:
- Flyway (SQL-based migrations, recommended)
- Liquibase (XML/YAML-based migrations)
- MongoDB Driver
- Redis Driver
- None needed

**Question 6 - Messaging & Events:**
Present these options:
- Spring for Apache Kafka
- Spring for RabbitMQ
- Spring Cloud Stream (Event streaming)
- Spring Integration (Enterprise integration)
- Spring AMQP (AMQP protocol)
- Spring for Apache Pulsar

**Question 7 - Security:**
Present these options:
- Spring Security (Core auth, recommended)
- OAuth2 Resource Server
- OAuth2 Client (Social login)
- Spring LDAP
- Spring Security Test
- JWT Support

**Question 8 - Cloud & Microservices (Part 1):**
Present these options:
- Spring Cloud Config (Centralized config)
- Spring Cloud Netflix Eureka (Service discovery)
- Spring Cloud Gateway (API Gateway)
- Spring Cloud OpenFeign (REST clients)
- Spring Cloud LoadBalancer
- Spring Cloud Circuit Breaker

**Question 9 - Cloud & Microservices (Part 2):**
Present these options:
- Spring Cloud Sleuth (Distributed tracing)
- Spring Cloud Bus (Event bus)
- Spring Cloud Kubernetes
- Spring Cloud Consul
- None of these

**Question 10 - API Documentation:**
Present these options:
- Springdoc OpenAPI (Swagger UI, recommended)
- Spring REST Docs (Test-driven docs)
- None needed

**Question 11 - Caching:**
Present these options:
- Spring Cache Abstraction (recommended)
- Redis Cache (Redis-based)
- Caffeine Cache (In-memory)
- EhCache (Java caching)
- Hazelcast (Distributed)
- None needed

**Question 12 - Testing Tools:**
Present these options:
- Spring Boot Test (required, recommended)
- TestContainers (Docker integration tests)
- Rest Assured (API testing)
- WireMock (HTTP mocking)
- AssertJ (Fluent assertions)
- Awaitility (Async testing)

**Question 13 - Observability & Monitoring:**
Present these options:
- Spring Boot Actuator (Health checks, recommended)
- Micrometer (Metrics collection)
- Prometheus (Metrics export)
- Zipkin (Distributed tracing)
- Jaeger (Distributed tracing)
- OpenTelemetry (Spring Boot 4.0+)

**Question 14 - Additional Monitoring:**
Present these options:
- Elastic APM
- New Relic
- None of these

**Question 15 - Development Tools:**
Present these options:
- Spring Boot DevTools (Hot reload)
- Lombok (Reduce boilerplate, recommended)
- MapStruct (DTO mapping)
- Spring Configuration Processor
- None of these

**Question 16 - Validation & Error Handling:**
Present these options:
- Validation (Bean Validation, recommended)
- Spring Retry (Retry logic)
- Resilience4j (Circuit breaker, rate limiter)
- None of these

**Question 17 - File Handling & Storage:**
Present these options:
- AWS S3 (Amazon S3 storage)
- Azure Storage (Azure Blob)
- Google Cloud Storage
- Apache Tika (File type detection)
- None of these

**Question 18 - Email & Notifications:**
Present these options:
- Spring Mail (Email support)
- Twilio (SMS integration)
- Firebase Cloud Messaging
- None of these

**Question 19 - Scheduling & Batch:**
Present these options:
- Spring Scheduling (Task scheduling)
- Spring Batch (Batch processing)
- Quartz Scheduler (Advanced scheduling)
- Spring Async (Async execution)
- None of these

**Question 20 - Template Engines (if web UI needed):**
Present these options:
- Thymeleaf (Modern template engine)
- FreeMarker
- Mustache
- None needed

**Question 21 - Serialization & Formats:**
Present these options:
- Jackson (JSON, included by default)
- GSON (Google JSON library)
- XML Support (JAXB)
- Protocol Buffers (Protobuf)
- None of these

**Question 22 - Utility Libraries:**
Present these options:
- Apache Commons Lang
- Guava (Google core libraries)
- Vavr (Functional programming)
- Passay (Password validation)
- Jsoup (HTML parsing)
- Apache POI (Excel/Word)

**After all dependency questions, proceed to Configure Database section.**

### 3. Configure Database

If database dependencies selected, gather database configuration:
- **Database Type**: PostgreSQL, MySQL, MongoDB, etc.
- **Database Name**: Schema/database name (default: based on artifact-id)
- **Connection Details**: Will create application.yml/properties template
- **Port**: Database port (use standard defaults)
- **Pool Configuration**: HikariCP settings
  - Maximum pool size (default: 10)
  - Minimum idle connections (default: 5)
  - Connection timeout (default: 30000ms)
- **Schema Management**: 
  - Liquibase (changelog-based migrations)
  - Flyway (SQL-based migrations, recommended)
  - JPA auto-ddl (update, validate, create-drop)
  - Manual (no automatic schema management)
- **Initial Data**: Ask if they want sample data seeded
- **Multi-tenancy**: Ask if multi-tenant database setup is needed

### 4. Configure Application Properties

Determine configuration format:
- **application.yml** (recommended, more readable)
- **application.properties** (traditional)

**Environment Profiles:** Ask which profiles to create:
- `application-dev.yml` (Development, recommended)
- `application-test.yml` (Testing, recommended)
- `application-prod.yml` (Production, recommended)
- `application-staging.yml` (Staging)
- `application-local.yml` (Local development)

**Logging Configuration:** Ask about logging preferences:
- **Logging Level**: DEBUG, INFO (recommended), WARN, ERROR
- **Logging Pattern**: Standard, JSON, Custom
- **File Logging**: Enable file output (in addition to console)
- **Log Rotation**: Configure log file rotation

**CORS Configuration:** If building REST API, ask about CORS:
- Enable CORS globally
- Specific allowed origins
- Allowed methods (GET, POST, PUT, DELETE, etc.)
- Allowed headers

**Additional Configuration Options:**
- **Timezone**: Default timezone (e.g., UTC)
- **Locale**: Default locale (e.g., en_US)
- **Max Upload Size**: File upload limits
- **Request Timeout**: HTTP request timeout
- **Async Configuration**: Thread pool settings
- **Compression**: Enable HTTP response compression

### 5. Advanced Features & Integrations

**IMPORTANT**: Present advanced features through **MULTIPLE SEQUENTIAL QUESTIONS** with up to 6 options each.

Ask user about additional advanced features to include:

**Question 1 - API Features:**
- Rate Limiting (Bucket4j, Resilience4j)
- API Key Authentication
- Request/Response encryption
- ETag support for caching
- HATEOAS links in responses
- GraphQL subscriptions

**Question 2 - Internationalization & Audit:**
- Multi-language support (i18n)
- Message bundles
- Spring Data Envers (Entity auditing)
- Audit logging (who/what/when)
- Data retention policies
- GDPR compliance helpers

**Question 3 - Background Jobs:**
- Scheduled tasks (@Scheduled)
- Quartz scheduler integration
- Async processing (@Async)
- Job status tracking
- None needed

**Question 4 - Real-time Features:**
- WebSocket support
- Server-Sent Events (SSE)
- Long polling
- Real-time notifications
- None needed

**Question 5 - File Management:**
- File upload endpoints
- Multiple file upload
- File download with streaming
- Image resizing/processing
- Storage service abstraction (S3, local)
- None needed

**Question 6 - Email & Reporting:**
- HTML email templates
- Email with attachments
- PDF generation
- Excel export
- CSV export
- Report scheduling

**Question 7 - External Integrations:**
- Payment gateways (Stripe, PayPal)
- Social login (Google, Facebook, GitHub)
- SMS providers (Twilio)
- Push notifications (Firebase)
- Analytics (Google Analytics, Mixpanel)
- None needed

**Question 8 - Developer Experience:**
- Auto-generated API client (OpenAPI Generator)
- Database seeding scripts
- Faker for test data
- API response time logging
- SQL query logging with statistics
- None needed

### 6. Define Architecture

Recommend standard package structure based on application type:

**For REST API / Microservices:**
```
src/main/java/com/company/project/
├── config/           # Configuration classes
├── controller/       # REST controllers
├── service/          # Business logic
├── repository/       # Data access
├── model/            # Domain entities
├── dto/              # Data Transfer Objects
├── mapper/           # DTO ↔ Entity mappers
├── exception/        # Custom exceptions
└── Application.java  # Main class
```

**For Domain-Driven Design:**
```
src/main/java/com/company/project/
├── domain/           # Domain layer
│   ├── model/        # Domain entities
│   ├── repository/   # Repository interfaces
│   └── service/      # Domain services
├── application/      # Application layer
│   ├── dto/          # DTOs
│   └── service/      # Use cases
├── infrastructure/   # Infrastructure layer
│   ├── config/       # Configuration
│   ├── persistence/  # Repository implementations
│   └── web/          # REST controllers
└── Application.java
```

### 7. Generate Project Files

Create the complete project structure:

1. **pom.xml**: Use templates from `assets/pom-templates/` based on Spring Boot version
2. **Application.java**: Main Spring Boot application class
3. **application.yml**: Configuration with selected properties
4. **Package structure**: Create standard package directories
5. **README.md**: Project documentation with build/run instructions
6. **.gitignore**: Standard Java/Maven gitignore
7. **Sample files**: Create example controller, service, and repository if requested

### 8. Include Best Practices

**IMPORTANT**: Like dependencies, present best practices through **MULTIPLE SEQUENTIAL QUESTIONS** with up to 6 options each.

Ask user which best practices and patterns to include through the following questions:

**Question 1 - Exception Handling:**
- Global exception handler with `@ControllerAdvice` (recommended)
- Standard error response DTOs
- Custom exception hierarchy
- Problem Details (RFC 7807) format
- None of these

**Question 2 - Logging Configuration:**
- SLF4J with Logback configuration (recommended)
- Structured logging patterns
- Request/response logging with MDC
- Correlation ID tracking
- Performance logging (method execution time)
- None of these

**Question 3 - Validation & API Versioning:**
- Bean Validation annotations (recommended)
- Custom validators
- Validation groups
- Cross-field validation
- API versioning (URI-based /v1/api/...)
- None of these

**Question 4 - Pagination & Testing:**
- Spring Data pagination support (recommended)
- Unit tests with JUnit 5 and Mockito
- Integration tests with @SpringBootTest
- API tests with MockMvc
- Test slices (@WebMvcTest, @DataJpaTest)
- ArchUnit architecture tests

**Question 5 - Documentation:**
- README with API endpoints (recommended)
- Architecture Decision Records (ADR)
- API changelog
- Javadoc configuration
- None of these

**Question 6 - Code Quality Tools:**
- Checkstyle configuration
- PMD rules
- SpotBugs configuration
- SonarQube properties
- EditorConfig
- None of these

**Question 7 - Docker Support:**
- Dockerfile for containerization
- Multi-stage Docker build
- docker-compose.yml for local dev
- Docker Compose with database
- .dockerignore file
- Kubernetes manifests

**Question 8 - CI/CD Templates:**
- GitHub Actions workflow
- GitLab CI configuration
- Jenkins pipeline
- Azure DevOps pipeline
- None needed

**Question 9 - Security Best Practices:**
- HTTPS enforcement
- Security headers (HSTS, CSP)
- Rate limiting
- Input sanitization
- None of these

**Question 10 - Performance & Health Checks:**
- Database query optimization
- Caching strategies
- Connection pooling config
- Liveness probe endpoint
- Readiness probe endpoint
- Startup probe (Kubernetes)

### 9. Provide Next Steps

After generating the project, provide clear instructions:

```bash
# Build the project
mvn clean install

# Run the application
mvn spring-boot:run

# Run tests
mvn test

# Package as JAR
mvn package
```

Include information about:
- Accessing the application (e.g., http://localhost:8080)
- API documentation URL (e.g., http://localhost:8080/swagger-ui.html)
- Health check endpoint (e.g., http://localhost:8080/actuator/health)
- Database setup requirements

## Resources

### references/
- **spring-modules.md**: Comprehensive list of Spring Boot starters with descriptions and use cases

### assets/
- **pom-templates/**: Maven POM templates for different Spring Boot versions
- **examples/**: Sample controller, service, repository, and test classes
