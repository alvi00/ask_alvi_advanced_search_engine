---
# Ask Alvi - AI-Powered Search Engine
---

## 🚀 About Ask Alvi

Welcome to **Ask Alvi** — where tradition meets tomorrow, and questions become conversations. This is not your average search engine; it’s a layered, intelligent AI-powered knowledge explorer that digs deep into the web, scrubs the info clean, chunks it smartly, remembers the details, and delivers crisp, context-rich answers — all in seconds.

Whether you're hunting for quick facts, deep insights, or follow-up questions to keep you thinking, Ask Alvi’s got your back.

---

## 🗂 File Structure

```

d:/ask_alvi_Ai/
├─] .env (ignored)
├── .github/
│ └── FUNDING.yml
├── .gitignore
├─] .next/ (ignored)
├── app/
│ ├── action.tsx
│ ├── config.tsx
│ ├── function-calling.tsx
│ ├── globals.css
│ ├── layout.tsx
│ ├── page.tsx
│ └── tools/
│ ├── contentProcessing.tsx
│ ├── generateRelevantQuestions.tsx
│ ├── mentionFunctions/
│ │ ├── falAiStableDiffusion3Medium.ts
│ │ ├── portKeyAIGateway.ts
│ │ ├── portKeyAIGatewayTogetherAI.ts
│ │ ├── streamChatCompletion.ts
│ │ └── structuredUnlockSummarize.ts
│ ├── mentionToolConfig.tsx
│ ├── mentionTools.tsx
│ ├── rateLimiting.tsx
│ ├── searchProviders.tsx
│ ├── semanticCache.tsx
│ └── streamingChatCompletion.tsx
├── bun.lockb
├── components/
│ ├── answer/
│ │ ├── FinancialChart.tsx
│ │ ├── FollowUpComponent.tsx
│ │ ├── ImageGenerationComponent.tsx
│ │ ├── ImagesComponent.tsx
│ │ ├── InitialQueries.tsx
│ │ ├── LLMResponseComponent.tsx
│ │ ├── Map.tsx
│ │ ├── MapDetails.tsx
│ │ ├── RateLimit.tsx
│ │ ├── SearchResultsComponent.tsx
│ │ ├── ShoppingComponent.tsx
│ │ ├── Spotify.tsx
│ │ ├── UserMessageComponent.tsx
│ │ └── VideosComponent.tsx
│ ├── external-link.tsx
│ ├── header.tsx
│ ├── providers.tsx
│ └── ui/
│ ├── button.tsx
│ ├── card.tsx
│ ├── carousel.tsx
│ ├── dialog.tsx
│ ├── icons.tsx
│ ├── input.tsx
│ ├── label.tsx
│ ├── separator.tsx
│ ├── textarea.tsx
│ ├── toast.tsx
│ ├── toaster.tsx
│ ├── tooltip.tsx
│ └── use-toast.ts
├── components.json
├── docker-compose.yml
├── Dockerfile
├── express-api/
│ ├── .gitignore
│ ├── index.js
│ ├── package-lock.json
│ ├── package.json
│ └── README.md
├── git
├── lib/
│ ├── hooks/
│ │ ├── chat-scroll-anchor.tsx
│ │ ├── use-at-bottom.tsx
│ │ └── use-enter-submit.tsx
│ └── utils/
│ ├── index.tsx
│ └── tool-definition.ts
├── LICENSE
├── next-env.d.ts
├─] node_modules/ (ignored)
├── package-lock.json
├── package.json
├── postcss.config.js
├── public/
│ ├── apple-touch-icon.png
│ ├── brave.png
│ ├── bright-data-logo.png
│ ├── fal.svg
│ ├── favicon-16x16.png
│ ├── favicon.ico
│ ├── groq.png
│ ├── mistral.png
│ ├── powered-by-groq.svg
│ └── serper.png
├── README.md
├── style.md
├── tailwind.config.ts
├── tsconfig.json
└── tsconfig.tsbuildinfo

```

> Project is built with **Next.js 14 App Router**, **Tailwind CSS**, and **Bun**.

---

## 🛠 Installation Guide

Follow these steps to run Ask Alvi on your local machine like a boss:

### 1. Clone the Repo

```bash
git clone https://github.com/your-username/ask_alvi_Ai.git
cd ask_alvi_Ai
```

### 2. Install Dependencies

Make sure you have **Bun** installed. If not:

```bash
npm install -g bun
```

Then:

```bash
bun install
```

Or, if you're using npm (not recommended, but vibes are vibes):

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Then add your API keys:

- `OPENAI_API_KEY`
- `SERPER_API_KEY`
- `GROQ_API_KEY`
- `BRAVE_API_KEY`
- `LANGCHAIN_API_KEY`
- `REDIS_URL` (if using Upstash)
- `OLLAMA_API_URL` (if using Ollama)

### 4. Run the App

```bash
bun dev
```

or

```bash
npm run dev
```

Boom 💥 Your app should now be running at [http://localhost:3000](http://localhost:3000)

---

## 🧠 How Ask Alvi Works – The Flow

1. **Refines Your Question:** With Groq’s Mistral + OpenAI
2. **Searches the Web:** Through Brave + Serper APIs
3. **Scrapes & Cleans:** Using Bright Data + Cheerio
4. **Chunks Info:** Into overlapping context-rich bites
5. **Embeds:** Converts chunks into searchable vectors
6. **Similarity Search:** Finds contextually relevant pieces
7. **AI Answering:** Uses Groq, Llama, Claude 3, or IBM Granite

---

## 🧪 Technologies Used

- **Next.js 14 (App Router)**
- **Tailwind CSS** – For stylish but minimal UI
- **Groq & Mixtral** – For query sharpening
- **OpenAI** – For completions and embeddings
- **Langchain.js** – Text chunking, similarity search
- **Brave Search & Serper API** – Web & media search
- **Cheerio** – Web scraping & HTML parsing
- **Ollama (optional)** – Local AI model support
- **Upstash Redis (optional)** – Rate limiting & semantic caching
- **IBM Granite** – 🤖 Smart AI answers

---

## 🤖 Ask Alvi Bots

> Powered by the same backend as this site:

- [Telegram Bot](https://github.com/alvi00/ask_alvi_tel)
- [Discord Bot](https://github.com/alvi00/ask_alvi_discord)

---

## 📜 License

Licensed under the **MIT License**. See the `LICENSE` file for details.

---

## 🧭 Final Thought

**Ask Alvi** isn’t just AI — it’s a whole vibe. It’s a bridge between classical wisdom and futuristic tech. Respecting the past. Building the future. Giving you answers with brains _and_ soul.

Let’s make search soulful again ✨

---
