/* ===========================================================
   .NET Learning Hub — Table of Contents (single source of truth)
   Each lesson: { slug, title, done }
   `done:false` renders a muted "coming soon" link.
   Consolidated from dotnettutorials.net, updated to .NET 10.
   =========================================================== */
window.TOC = [
  {
    section: "Getting Started",
    lessons: [
      { slug: "intro-aspnet-core",   title: "Introduction to ASP.NET Core & .NET 10", done: true },
      { slug: "environment-setup",   title: "Environment Setup (SDK, VS, VS Code, SQL Server, Postman)", done: true },
    ],
  },
  {
    section: "Web API Basics",
    lessons: [
      { slug: "what-is-web-api",     title: "Introduction to ASP.NET Core Web API", done: true },
      { slug: "http-fundamentals",   title: "HTTP Fundamentals", done: true },
      { slug: "create-project",      title: "Creating & Testing a Web API Project (CLI, VS, Postman)", done: true },
      { slug: "project-structure",   title: "Project Structure, Program.cs & appsettings.json", done: true },
      { slug: "controllers",         title: "Controllers", done: true },
      { slug: "models-services",     title: "Models & Services", done: true },
      { slug: "hosting-kestrel",     title: "Hosting Models & the Kestrel Server", done: true },
      { slug: "dependency-injection",title: "Dependency Injection & Service Lifetimes", done: true },
      { slug: "openapi-swagger",     title: "OpenAPI, Swagger & Scalar", done: true },
    ],
  },
  {
    section: "Routing",
    lessons: [
      { slug: "routing", title: "Routing, Route Parameters, Constraints & Tokens", done: true },
    ],
  },
  {
    section: "Responses & Status Codes",
    lessons: [
      { slug: "action-return-types", title: "Action Return Types & [ApiController]", done: true },
      { slug: "http-status-codes",   title: "HTTP Status Codes (1xx–5xx)", done: true },
    ],
  },
  {
    section: "Model Binding & Validation",
    lessons: [
      { slug: "model-binding",          title: "Model Binding (FromRoute, FromQuery, FromBody, …)", done: true },
      { slug: "content-negotiation",    title: "Content Negotiation, Produces & Consumes", done: true },
      { slug: "data-annotation-validation", title: "Validation with Data Annotations", done: true },
    ],
  },
  {
    section: "Entity Framework Core",
    lessons: [
      { slug: "ef-core-intro",          title: "EF Core Intro & SQL Server Setup", done: true },
      { slug: "ef-core-states-relationships", title: "Entity States & Relationships", done: true },
      { slug: "ef-core-loading",        title: "Lazy, Eager & Explicit Loading", done: true },
      { slug: "ef-core-configuration",  title: "Conventions, Data Annotations & Fluent API", done: true },
      { slug: "ef-core-advanced",       title: "Inheritance, Transactions, Stored Procedures & DB-First", done: true },
    ],
  },
  {
    section: "Object Mapping",
    lessons: [
      { slug: "automapper", title: "AutoMapper", done: true },
      { slug: "mapperly",   title: "Mapperly (Source-Generated Mapping)", done: true },
    ],
  },
  {
    section: "HTTP Methods",
    lessons: [
      { slug: "http-methods", title: "HTTP Methods (GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS)", done: true },
    ],
  },
  {
    section: "Cross-Cutting Concerns",
    lessons: [
      { slug: "logging",          title: "Logging (Built-in, Serilog, NLog)", done: true },
      { slug: "caching",          title: "Caching (In-Memory, Distributed, Redis, Response)", done: true },
      { slug: "fluent-validation",title: "FluentValidation", done: true },
      { slug: "filters",          title: "Filters & Request Processing Pipeline", done: true },
      { slug: "middleware",       title: "Middleware (Run, Use, Next, Map, Custom)", done: true },
    ],
  },
  {
    section: "Security",
    lessons: [
      { slug: "security-fundamentals",      title: "Password Hashing, Encryption & HMAC", done: true },
      { slug: "authentication-authorization",title: "Authentication & Authorization (Basic Auth)", done: true },
      { slug: "jwt-authentication",         title: "JWT Authentication, Refresh & Role-Based", done: true },
      { slug: "cors",                       title: "CORS", done: true },
      { slug: "sso",                        title: "Single Sign-On (SSO)", done: true },
    ],
  },
  {
    section: "API Design Patterns",
    lessons: [
      { slug: "api-versioning",    title: "API Versioning", done: true },
      { slug: "repository-pattern",title: "Repository Pattern & Unit of Work", done: true },
    ],
  },
  {
    section: "Testing",
    lessons: [
      { slug: "unit-testing", title: "Unit & Integration Testing (xUnit, Moq, TDD)", done: true },
    ],
  },
  {
    section: "Minimal APIs",
    lessons: [
      { slug: "minimal-api", title: "Minimal APIs (EF Core, Filters, JWT, Versioning)", done: true },
    ],
  },
  {
    section: "Advanced Projects",
    lessons: [
      { slug: "url-shortener",          title: "URL Shortener (Caching, Scale, Rate Limiting)", done: true },
      { slug: "realtime-notifications", title: "Real-Time Notification Service (SignalR, Scale-Out)", done: true },
      { slug: "media-storage",          title: "File/Media Storage Service (Uploads, CDN, Processing)", done: true },
      { slug: "webhook-delivery",       title: "Webhook Delivery System (Signing, Retries, DLQ)", done: true },
    ],
  },
  {
    section: "Beyond the Monolith",
    lessons: [
      { slug: "microservices", title: "Microservices with ASP.NET Core", done: true },
    ],
  },
  {
    section: "EF Core — Deep Dive",
    lessons: [
      { slug: "ef-deep-architecture",     title: "Architecture, DbContext & Entities", done: true },
      { slug: "ef-deep-approaches",       title: "Code-First vs Database-First Approaches", done: true },
      { slug: "ef-deep-codefirst-config", title: "Data Annotations & Fluent API (In Depth)", done: true },
      { slug: "ef-deep-migrations",       title: "Migrations, Seeding & Initialization", done: true },
      { slug: "ef-deep-querying",         title: "Querying, CRUD & Change Tracking", done: true },
      { slug: "ef-deep-performance",      title: "Async & Bulk Operations", done: true },
      { slug: "ef-deep-advanced",         title: "Functions, Views, Concurrency & Disconnected Entities", done: true },
    ],
  },
  {
    section: "Microservices — Deep Dive",
    lessons: [
      { slug: "ms-foundations",          title: "Foundations: Principles, Clean Architecture & DDD", done: true },
      { slug: "ms-building-service",     title: "Building a Microservice (Layered)", done: true },
      { slug: "ms-communication-rabbitmq", title: "Inter-Service Communication & RabbitMQ", done: true },
      { slug: "ms-data-saga",            title: "Data Management & the Saga Pattern", done: true },
      { slug: "ms-api-gateway",          title: "API Gateway (Ocelot & YARP)", done: true },
      { slug: "ms-patterns",             title: "gRPC, CQRS, GraphQL, Circuit Breaker & OData", done: true },
      { slug: "ms-resilience-versioning",title: "Resilience (Polly) & API Versioning", done: true },
      { slug: "ms-devops",               title: "Git, GitHub & CI/CD with GitHub Actions", done: true },
    ],
  },
  {
    section: "Interview Prep",
    lessons: [
      { slug: "interview-questions", title: "Web API Interview Questions & Answers", done: true },
    ],
  },
];
