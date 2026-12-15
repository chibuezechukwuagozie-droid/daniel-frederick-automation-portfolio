# Content Facts — Nine Projects

This file records only facts supplied by Daniel. The status mapping below follows his instruction that the projects he built work and that the website assistant currently runs on his site. These are portfolio examples; do not call them client commissions. No measured business outcomes have been supplied.

## 01. WhatsApp AI Knowledge Assistant

**Status:** Working integration. **Feature priority:** first.

Connects business documents in Google Drive to a WhatsApp assistant. The workflow processes documents into searchable representations, stores them in Pinecone, and retrieves relevant information when a customer asks a question. The assistant responds using that information and maintains conversational context. Explain this as “a way to find answers in business documents without searching through them by hand,” not as a guarantee of perfect answers.

**Tools:** n8n, WhatsApp, Google Drive, Pinecone, OpenAI. **Capabilities shown:** document ingestion, embeddings, vector search, retrieval-augmented generation, WhatsApp integration and memory.

## 02. WhatsApp Text and Audio Routing Agent

**Status:** Working integration.

Receives incoming WhatsApp messages, distinguishes text from audio, and sends each type down the appropriate processing path. Explain the decision point as a switch that sends a written message or voice note to the handling path suited to it.

**Tools:** n8n, WhatsApp, OpenAI. **Capabilities shown:** triggers, message-type detection, conditional logic and AI integration.

## 03. Automated Content Research and Generation Engine

**Status:** Working integration. **Important limitation:** it prepares content for review; it does not publish automatically.

Runs daily at 5 AM, reads the next topic from Google Sheets, researches it using Tavily, drafts a LinkedIn post and image, emails the draft for Daniel's review, and updates the topic status. Daniel added source information after noticing an AI-generated statistic was wrong. Explain the deliberate review checkpoint and source-checking lesson plainly.

**Tools:** n8n, Google Sheets, Tavily, a language model, an image model and Gmail.

## 04. Research-Backed Content Generator

**Status:** Working integration.

Researches a topic using external sources and generates content with a large language model. Do not imply this is the daily workflow in project 03; keep the two project descriptions distinct.

**Tools:** n8n, Google Sheets, Tavily API and Groq.

## 05. Client Booking and Gmail Draft Agent

**Status:** Working integration.

Checks client records in Google Sheets, handles new enquiries, logs information and prepares tailored Gmail follow-up drafts for a person to review. Avoid saying messages are sent automatically unless Daniel confirms that behavior.

**Tools:** n8n, Gemini, Google Sheets and Gmail.

## 06. Lead Follow-up and Calendar Scheduling Agent

**Status:** Working integration.

Supports conversational lead qualification and consultation coordination using business information and calendar availability. Do not claim appointments are booked automatically unless confirmed.

**Tools:** n8n, Gemini, Google Sheets, Google Calendar and Code Tool.

## 07. Telegram Voice-to-Action Executive Assistant

**Status:** Working integration.

Receives voice messages in Telegram, uses Gemini to transcribe and interpret the request, checks a Google Sheets contact directory, prepares or sends Gmail messages, adds unknown contacts when appropriate, and replies in Telegram. Daniel used Gemini to work around OpenAI transcription free-tier limits. Be precise about when it prepares versus sends messages; confirm behavior before making a stronger claim.

**Tools:** n8n, Telegram, Gemini, Google Sheets and Gmail.

## 08. Meeting Transcript to Notion Tasks

**Status:** Working integration.

Watches a Google Drive meeting folder, processes new transcripts through an OpenAI LLM chain and Structured Output Parser, extracts decisions and action items, separates and validates tasks, resolves due dates to `YYYY-MM-DD`, then creates pages in a Notion Action Items database.

**Tools:** n8n, Google Drive, OpenAI and Notion.

## 09. DannyEditsStudio Website AI Agent

**Status:** Live on my website.

An n8n Cloud agent on Daniel's existing site answers questions about his services, keeps context with Simple Memory, captures visitor information in Google Sheets and sends visitor alerts. Daniel built a custom chat frontend with a production chat webhook, allowed-origins/CORS configuration, persistent session IDs and quick prompts.

**Tools:** n8n Cloud, a language model, Simple Memory and Google Sheets. **Live example:** https://dannyeditsstudio.netlify.app. This site is separate; do not use its design or code as the new portfolio foundation.

## Additional workflow experiment (not a tenth case study)

The 2 December screenshot shows an earlier webhook-based contact lookup and Gmail workflow: a webhook receives a request, an AI agent processes information, Google Sheets provides contact data, and Gmail supports the email workflow. Daniel explicitly said not to present it as a standalone case study among the nine. Suggested caption: **“Webhook-Based Contact Lookup & Gmail Workflow — A webhook receives an incoming request, an AI agent processes the information, Google Sheets provides contact data, and Gmail supports the email workflow.”**

## Evidence and limits

- Screenshots are evidence of workflow structure, not proof of client impact or quantified outcomes.
- Describe an intended benefit only as an intention or capability unless Daniel supplies verified outcome evidence.
- No project commissioning/client status has been confirmed for the nine projects; present them as examples of Daniel's work, not client engagements.
- Status labels must be visible and consistent. Do not add other labels without approval.
