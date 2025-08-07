# AI Itinerary Worker

Cloudflare Worker that accepts travel requests and generates itineraries asynchronously using an LLM and persists results to Firestore.

## Features
- POST `/` with `{ destination, durationDays }`
- Immediate `202 Accepted` with `jobId`
- Background generation (event.waitUntil) calls LLM and updates Firestore document
- Firestore persistence via REST API using a service account

## Setup

1. **Create a Google service account**
   - In GCP, create a service account with `Cloud Datastore Owner` or `Firestore User` permissions.
   - Create and download the JSON key. Keep it safe.

2. **Enable Firestore in your project**
   - Ensure `GC_PROJECT_ID` matches your project where Firestore is enabled.

3. **Add secrets**
   - From project root:
     ```bash
     wrangler secret put OPENAI_API_KEY
     wrangler secret put GC_PROJECT_ID
     # For FIREBASE_SA, it's easiest to produce a single-line JSON:
     cat service-account.json | jq -c . | wrangler secret put FIREBASE_SA
     ```
   - Or add them in the Cloudflare Workers dashboard.

4. **Install & build**
   ```bash
   npm install
   wrangler dev
