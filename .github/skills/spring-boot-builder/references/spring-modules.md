# Spring Boot Modules Reference

## Core Web Modules

### spring-boot-starter-web
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-web`  
**Description:** Build web applications including RESTful APIs using Spring MVC. Uses Apache Tomcat as the default embedded container.  
**Use Cases:** REST APIs, traditional web applications, microservices  
**Includes:** Spring MVC, Jackson, Tomcat, Validation

### spring-boot-starter-webflux
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-webflux`  
**Description:** Build reactive web applications using Spring WebFlux and Netty.  
**Use Cases:** Reactive REST APIs, event-driven applications, high-concurrency services  
**Includes:** Spring WebFlux, Netty, Reactor

### spring-boot-starter-hateoas
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-hateoas`  
**Description:** Build hypermedia-driven REST APIs following HATEOAS principles.  
**Use Cases:** RESTful APIs with HATEOAS links, discoverable APIs  
**Includes:** Spring HATEOAS, Jackson

### spring-boot-starter-graphql
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-graphql`  
**Description:** Build GraphQL APIs with Spring for GraphQL.  
**Use Cases:** GraphQL APIs, flexible data queries  
**Includes:** Spring GraphQL, GraphQL Java

## Data Access Modules

### spring-boot-starter-data-jpa
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-data-jpa`  
**Description:** Persist data in SQL databases using JPA with Hibernate as the default implementation.  
**Use Cases:** SQL database access, ORM, entity management  
**Includes:** Spring Data JPA, Hibernate, JDBC

### spring-boot-starter-data-mongodb
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-data-mongodb`  
**Description:** Use MongoDB document-oriented database and Spring Data MongoDB.  
**Use Cases:** NoSQL document storage, flexible schema databases  
**Includes:** Spring Data MongoDB, MongoDB Java Driver

### spring-boot-starter-data-redis
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-data-redis`  
**Description:** Use Redis key-value store with Spring Data Redis and Lettuce client.  
**Use Cases:** Caching, session storage, pub/sub messaging  
**Includes:** Spring Data Redis, Lettuce

### spring-boot-starter-data-elasticsearch
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-data-elasticsearch`  
**Description:** Use Elasticsearch search and analytics engine with Spring Data Elasticsearch.  
**Use Cases:** Full-text search, log analysis, data analytics  
**Includes:** Spring Data Elasticsearch

### spring-boot-starter-data-jdbc
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-data-jdbc`  
**Description:** Use Spring Data JDBC for lightweight database access without ORM complexity.  
**Use Cases:** Simple database access, when Hibernate overhead is not needed  
**Includes:** Spring Data JDBC

### spring-boot-starter-data-r2dbc
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-data-r2dbc`  
**Description:** Access databases reactively using R2DBC (Reactive Relational Database Connectivity).  
**Use Cases:** Reactive database access, non-blocking I/O  
**Includes:** Spring Data R2DBC, R2DBC drivers

### spring-boot-starter-jdbc
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-jdbc`  
**Description:** Use JDBC with HikariCP connection pool.  
**Use Cases:** Direct JDBC access, JdbcTemplate usage  
**Includes:** HikariCP, JDBC

## Database Migration Modules

### liquibase-core
**Maven Coordinates:** `org.liquibase:liquibase-core`  
**Description:** Track, version, and deploy database schema changes.  
**Use Cases:** Database migrations, schema version control  
**Includes:** Liquibase

### flyway-core
**Maven Coordinates:** `org.flywaydb:flyway-core`  
**Description:** Version control for your database with simple SQL or Java-based migrations.  
**Use Cases:** Database migrations, schema versioning  
**Includes:** Flyway

## Database Drivers

### PostgreSQL Driver
**Maven Coordinates:** `org.postgresql:postgresql`  
**Description:** JDBC driver for PostgreSQL database.  
**Use Cases:** PostgreSQL database connectivity  

### MySQL Driver
**Maven Coordinates:** `com.mysql:mysql-connector-j`  
**Description:** JDBC driver for MySQL database.  
**Use Cases:** MySQL database connectivity  

### MariaDB Driver
**Maven Coordinates:** `org.mariadb.jdbc:mariadb-java-client`  
**Description:** JDBC driver for MariaDB database.  
**Use Cases:** MariaDB database connectivity  

### H2 Database
**Maven Coordinates:** `com.h2database:h2`  
**Description:** In-memory database, useful for development and testing.  
**Use Cases:** Testing, development, embedded databases  
**Scope:** runtime (or test for testing only)

### Oracle Driver
**Maven Coordinates:** `com.oracle.database.jdbc:ojdbc8`  
**Description:** JDBC driver for Oracle database.  
**Use Cases:** Oracle database connectivity  

### SQL Server Driver
**Maven Coordinates:** `com.microsoft.sqlserver:mssql-jdbc`  
**Description:** JDBC driver for Microsoft SQL Server.  
**Use Cases:** SQL Server database connectivity  

## Messaging Modules

### spring-kafka
**Maven Coordinates:** `org.springframework.kafka:spring-kafka`  
**Description:** Integrate with Apache Kafka for distributed streaming.  
**Use Cases:** Event streaming, message queues, event-driven architecture  
**Includes:** Spring Kafka, Kafka clients

### spring-boot-starter-amqp
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-amqp`  
**Description:** Use RabbitMQ via Spring AMQP.  
**Use Cases:** Message queuing, async communication, event-driven systems  
**Includes:** Spring AMQP, RabbitMQ client

### spring-cloud-stream
**Maven Coordinates:** `org.springframework.cloud:spring-cloud-stream`  
**Description:** Build message-driven microservices with multiple binder implementations.  
**Use Cases:** Event-driven microservices, stream processing  
**Includes:** Spring Cloud Stream

### spring-boot-starter-integration
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-integration`  
**Description:** Integrate enterprise systems using Spring Integration's messaging patterns.  
**Use Cases:** Enterprise integration, message routing, system bridging  
**Includes:** Spring Integration

## Security Modules

### spring-boot-starter-security
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-security`  
**Description:** Secure applications with Spring Security.  
**Use Cases:** Authentication, authorization, security configuration  
**Includes:** Spring Security

### spring-boot-starter-oauth2-resource-server
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-oauth2-resource-server`  
**Description:** Secure applications as OAuth2 resource servers.  
**Use Cases:** JWT validation, API security, OAuth2 resource servers  
**Includes:** Spring Security OAuth2

### spring-boot-starter-oauth2-client
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-oauth2-client`  
**Description:** Integrate OAuth2/OpenID Connect client support.  
**Use Cases:** OAuth2 client, social login, SSO  
**Includes:** Spring Security OAuth2 Client

### spring-ldap-core
**Maven Coordinates:** `org.springframework.ldap:spring-ldap-core`  
**Description:** Integrate with LDAP directories.  
**Use Cases:** LDAP authentication, directory access  
**Includes:** Spring LDAP

## Cloud & Microservices Modules

### spring-cloud-starter-config
**Maven Coordinates:** `org.springframework.cloud:spring-cloud-starter-config`  
**Description:** Externalize configuration with Spring Cloud Config.  
**Use Cases:** Centralized configuration, environment-specific configs  
**Includes:** Spring Cloud Config Client

### spring-cloud-starter-netflix-eureka-client
**Maven Coordinates:** `org.springframework.cloud:spring-cloud-starter-netflix-eureka-client`  
**Description:** Register and discover services with Eureka.  
**Use Cases:** Service discovery, microservices registration  
**Includes:** Eureka client

### spring-cloud-starter-gateway
**Maven Coordinates:** `org.springframework.cloud:spring-cloud-starter-gateway`  
**Description:** Build API gateways using Spring Cloud Gateway.  
**Use Cases:** API gateway, routing, filtering, load balancing  
**Includes:** Spring Cloud Gateway

### spring-cloud-starter-openfeign
**Maven Coordinates:** `org.springframework.cloud:spring-cloud-starter-openfeign`  
**Description:** Declarative REST clients with OpenFeign.  
**Use Cases:** REST client, microservice communication  
**Includes:** OpenFeign

### spring-cloud-starter-sleuth
**Maven Coordinates:** `org.springframework.cloud:spring-cloud-starter-sleuth`  
**Description:** Distributed tracing with correlation IDs.  
**Use Cases:** Request tracing, distributed logging, debugging microservices  
**Includes:** Spring Cloud Sleuth

## Testing Modules

### spring-boot-starter-test
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-test`  
**Description:** Test Spring Boot applications with JUnit, Mockito, and others.  
**Use Cases:** Unit testing, integration testing  
**Includes:** JUnit 5, Mockito, AssertJ, Hamcrest, Spring Test  
**Scope:** test

### testcontainers
**Maven Coordinates:** `org.testcontainers:testcontainers`  
**Description:** Test with real services in Docker containers.  
**Use Cases:** Integration testing with databases, message queues  
**Includes:** Testcontainers  
**Scope:** test

### rest-assured
**Maven Coordinates:** `io.rest-assured:rest-assured`  
**Description:** Test and validate REST APIs.  
**Use Cases:** API testing, REST endpoint validation  
**Scope:** test

## Observability Modules

### spring-boot-starter-actuator
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-actuator`  
**Description:** Monitor and manage applications with production-ready features.  
**Use Cases:** Health checks, metrics, application monitoring  
**Includes:** Spring Boot Actuator

### micrometer-registry-prometheus
**Maven Coordinates:** `io.micrometer:micrometer-registry-prometheus`  
**Description:** Export metrics to Prometheus monitoring system.  
**Use Cases:** Metrics collection, monitoring with Prometheus/Grafana  
**Includes:** Micrometer Prometheus

### micrometer-tracing-bridge-brave
**Maven Coordinates:** `io.micrometer:micrometer-tracing-bridge-brave`  
**Description:** Distributed tracing with Brave and Zipkin/Jaeger.  
**Use Cases:** Request tracing, performance monitoring  
**Includes:** Micrometer Tracing

### spring-boot-starter-opentelemetry
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-opentelemetry`  
**Description:** OpenTelemetry support for metrics and traces over OTLP (Spring Boot 4.0+).  
**Use Cases:** OpenTelemetry observability, OTLP export, distributed tracing  
**Includes:** OpenTelemetry SDK, OTLP exporters  
**Note:** Available in Spring Boot 4.0+

## Kotlin Support

### spring-boot-starter-kotlin-serialization
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-kotlin-serialization`  
**Description:** Kotlin Serialization support with kotlinx-serialization-json (Spring Boot 4.0+).  
**Use Cases:** Kotlin JSON serialization, Kotlin-first applications  
**Includes:** kotlinx-serialization-json, HTTP message converters  
**Note:** Available in Spring Boot 4.0+

## Utilities & Other Modules

### lombok
**Maven Coordinates:** `org.projectlombok:lombok`  
**Description:** Reduce boilerplate code with annotations.  
**Use Cases:** Generate getters/setters, builders, constructors  
**Scope:** provided

### mapstruct
**Maven Coordinates:** `org.mapstruct:mapstruct`  
**Description:** Code generator for type-safe bean mappings.  
**Use Cases:** DTO ↔ Entity mapping, object transformations  
**Includes:** MapStruct

### spring-boot-starter-validation
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-validation`  
**Description:** Validate beans with Hibernate Validator (Bean Validation).  
**Use Cases:** Input validation, constraints, data integrity  
**Includes:** Hibernate Validator

### spring-boot-starter-cache
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-cache`  
**Description:** Add caching support with common cache providers.  
**Use Cases:** Method caching, data caching, performance optimization  
**Includes:** Spring Cache abstraction

### spring-retry
**Maven Coordinates:** `org.springframework.retry:spring-retry`  
**Description:** Add retry logic to operations.  
**Use Cases:** Resilient integrations, transient error handling  
**Includes:** Spring Retry

### springdoc-openapi-starter-webmvc-ui
**Maven Coordinates:** `org.springdoc:springdoc-openapi-starter-webmvc-ui`  
**Description:** Generate OpenAPI documentation and Swagger UI.  
**Use Cases:** API documentation, interactive API testing  
**Includes:** Springdoc OpenAPI, Swagger UI

### spring-boot-starter-mail
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-mail`  
**Description:** Send emails using JavaMailSender.  
**Use Cases:** Email notifications, SMTP integration  
**Includes:** Spring Mail, Jakarta Mail

### spring-boot-starter-quartz
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-quartz`  
**Description:** Schedule jobs with Quartz scheduler.  
**Use Cases:** Complex job scheduling, cron jobs  
**Includes:** Quartz Scheduler

### spring-boot-starter-batch
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-batch`  
**Description:** Develop batch applications with Spring Batch.  
**Use Cases:** Batch processing, ETL jobs, data migration  
**Includes:** Spring Batch

### spring-boot-starter-aop
**Maven Coordinates:** `org.springframework.boot:spring-boot-starter-aop`  
**Description:** Aspect-oriented programming with Spring AOP and AspectJ.  
**Use Cases:** Cross-cutting concerns, logging, security aspects  
**Includes:** Spring AOP, AspectJ

### spring-boot-devtools
**Maven Coordinates:** `org.springframework.boot:spring-boot-devtools`  
**Description:** Developer tools for faster development with automatic restarts.  
**Use Cases:** Development, hot reload, LiveReload  
**Scope:** optional (runtime)

## Recommended Combinations

### REST API Starter Pack
- spring-boot-starter-web
- spring-boot-starter-data-jpa
- PostgreSQL/MySQL driver
- spring-boot-starter-validation
- spring-boot-starter-actuator
- lombok
- springdoc-openapi-starter-webmvc-ui

### Microservices Pack
- spring-boot-starter-web
- spring-cloud-starter-config
- spring-cloud-starter-netflix-eureka-client
- spring-cloud-starter-openfeign
- spring-kafka
- spring-boot-starter-actuator
- micrometer-registry-prometheus

### Reactive Application Pack
- spring-boot-starter-webflux
- spring-boot-starter-data-r2dbc
- R2DBC driver
- spring-boot-starter-actuator

### Batch Processing Pack
- spring-boot-starter-batch
- spring-boot-starter-data-jpa
- Database driver
- spring-boot-starter-quartz
