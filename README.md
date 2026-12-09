# .NET Learning Hub

A single, consolidated reference for building modern APIs with **ASP.NET Core Web API**, rewritten and updated for **.NET 10**. Based on the dotnettutorials.net courses, condensed into focused, practical lessons.

**60 lessons across 20 sections**, covering:

- **ASP.NET Core Web API** — basics, routing, status codes, model binding & validation, EF Core, object mapping, HTTP methods, logging, caching, FluentValidation, filters, middleware, security (JWT/Basic/HMAC/CORS/SSO), API versioning, repository pattern, testing, Minimal APIs.
- **Entity Framework Core — Deep Dive** — architecture, approaches, annotations & Fluent API, migrations, querying & change tracking, async/bulk operations, stored procedures/views/transactions/concurrency.
- **Microservices — Deep Dive** — Clean Architecture & DDD, layered services, RabbitMQ, Saga pattern, API Gateway (Ocelot & YARP), gRPC/CQRS/GraphQL/OData, resilience (Polly), Git & CI/CD.
- **Advanced Projects** (systems-design) — URL Shortener, Real-Time Notification Service, File/Media Storage Service, Webhook Delivery System.

## Running locally

Pure static HTML/CSS/JS — no build step. Open `index.html` in any browser, or serve the folder:

```bash
npx serve .
# or
python -m http.server
```

## Tech

Static site. Navigation, client-side search, light/dark theme, prev/next, and copy-to-clipboard are driven by `assets/js/toc.js` (table of contents) and `assets/js/layout.js`. Syntax highlighting via Prism.
