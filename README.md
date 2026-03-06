# Decisioning API + Next.js Demo

This project consists of a thin decisioning slice and a reactive demo UI designed for privacy-safe personalization.

## Project Structure

- `Decisioning/api`: Fastify & TypeScript API serving rulesets.
- `Decisioning/web`: Next.js frontend demo UI.

## Components

### 1. Decisioning API (`Decisioning/api`)
- **Fastify & TypeScript**: A high-performance API serving rulesets and making personalization decisions.
- **Rules Engine**: Simple `if-then` matching logic with a fallback mechanism.
- **Consent Boundary**: Strict filtering ensures `visitorId` and sensitive traits are ignored if `marketingConsent=false`.
- **Caching**: 
  - **Origin**: Generates ETags for rulesets to enable conditional `GET` requests.
  - **Edge/CDN**: Uses `Cache-Control: public, max-age=60` to allow rule-sets to be cached close to the user.
  - **Origin Shielding**: Uses `stale-while-revalidate` to allow the origin to update configs in the background while serving stale content for speed.

### 2. Next.js Demo UI (`Decisioning/web`)
- **Personalized Landing Page**: Dynamically renders headlines based on visitor traits (device, referrer, consent).
- **Control Panel**: Admin interface to preview different personas and verify consent safety.
- **LLM Copy Assistant**: A constrained AI feature that generates copy while validating against a list of `allowedClaims`, featuring automated retry and fallback logic.

## Logging & Safety
- **Logging**: All decisions are logged with a unique `visitorId` (if consented) or a hashed session ID for traceability without data leakage. 
- **Traceability**: Decisions include the `configVersion` in the response to track rule performance and debug unexpected outcomes.
- **Safety**: The rule engine handles all matching locally without external lookups during the decision phase, preventing PII leakage to 3rd party services.

## Setup & Run

### API
```bash
cd Decisioning/api
npm install
npm run dev
```

### Web
```bash
cd Decisioning/web
npm install
npm run dev
```

