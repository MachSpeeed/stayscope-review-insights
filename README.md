# StayScope

StayScope is a small, full-stack portfolio project that explores a product problem mentioned in [Airbnb's Software Engineering Intern posting](https://careers.airbnb.com/positions/8360478/): helping guests search and summarize listing feedback. It uses fictional stays and synthetic reviews, and it is an independent demo with no Airbnb affiliation.

## What it does

- Search sample reviews using natural-language-like phrases such as “quiet at night” or “good for remote work.”
- Compare four fictional stays and see positive patterns, practical considerations, and the source quotes behind each takeaway.
- Optionally request a model-generated summary through the server-side OpenAI Responses API integration.
- Run the demo without an API key. The built-in sample insights are fixed, transparent demo data, not represented as live model output.

## Run locally

Requires Node.js 20 or newer. There are no third-party runtime dependencies.

```bash
npm start
```

Open <http://localhost:3000>.

To enable model-generated summaries, set the key in the server environment before starting the app:

```bash
OPENAI_API_KEY=your_key_here npm start
```

The key is read only by the Node server and is never sent to the browser. You can optionally set `OPENAI_MODEL` to another model available to your API account. API usage may incur charges. Never commit API keys or put them in frontend code.

## Design notes

### Responsible AI

- Review text is treated as untrusted input in the model instructions.
- The prompt limits takeaways to claims supported by the supplied text and disallows inferences about protected traits.
- Every generated evidence item must refer to an input review ID; the server drops evidence with unknown IDs.
- Source reviews stay visible next to the summary so a person can check the context and decide what matters.
- Listings, ratings, and reviews are synthetic. The demo does not collect or persist user data.

### Architecture

- `public/app.js`: client-side search, sample data, rendering, and the API call.
- `server.js`: dependency-free Node HTTP server, static assets, input limits, and server-side Responses API request.
- `public/styles.css`: responsive dashboard and visual system.

## Project context

This project is an independent learning artifact inspired by the role's public description of review-search and summarization work. It does not use Airbnb data, reproduce Airbnb's interface, or claim to represent Airbnb's product or engineering.
