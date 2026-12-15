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

**Status:** Working integration. **Evidence:** explanatory architecture diagram only; no matching workflow screenshot was supplied.

### Business problem and approach

Researching a topic and turning information from external sources into useful content involves several steps. This system connects the topic stored in Google Sheets to external research through Tavily, then uses Groq to generate content with a language model. Keep this distinct from project 03: the daily schedule, image generation and Gmail review process belong to project 03, not this project.

### Explanatory architecture diagram — not an n8n screenshot

```mermaid
flowchart LR
    A[Google Sheets<br/>Topic] -->|topic to research| B[n8n<br/>Coordinates the steps]
    B -->|research query| C[Tavily API<br/>Finds external sources]
    C -->|research information| B
    B -->|topic and research context| D[Groq<br/>Generates content with an LLM]
    D --> E[Generated content<br/>Output destination not specified]
```

### Human involvement and limits

The supplied project description does not specify a review/approval checkpoint, a publishing destination or the exact final output channel. Do not claim that content is automatically published or that a human approval step exists in this system until Daniel confirms those details. The diagram is an explanatory map based on the confirmed tool roles, not a reconstruction of the actual n8n canvas.

**Tools:** n8n, Google Sheets, Tavily API and Groq. **Capabilities shown:** external research and LLM-assisted content generation.

## 05. Client Booking and Gmail Draft Agent

**Status:** Working integration. **Evidence:** explanatory architecture diagram only; no matching workflow screenshot was supplied.

### Business problem and approach

New enquiries can require a person to find an existing client record, log the incoming information and prepare a relevant follow-up. This workflow checks client records in Google Sheets, handles and logs new enquiries, and uses Gemini to prepare a tailored Gmail draft for a person to review. The channel through which enquiries first arrive is not specified.

### Explanatory architecture diagram — not an n8n screenshot

```mermaid
flowchart LR
    A[New enquiry<br/>Entry channel not specified] --> B[n8n<br/>Coordinates enquiry handling]
    B -->|check existing record| C[Google Sheets<br/>Client records]
    C -->|relevant record details| B
    B -->|log enquiry information| C
    B -->|enquiry plus available record details| D[Gemini<br/>Prepares tailored follow-up]
    D --> E[Gmail<br/>Draft for review]
    E --> F[Human review<br/>Person checks the draft]
```

### Human involvement and limits

Human review is an explicit part of the described process: the system prepares a Gmail draft for review. Do not state that it sends messages automatically. No specific booking mechanism, enquiry channel or measured result has been confirmed. The diagram is an explanatory map based on the confirmed description, not a screenshot of the actual workflow.

**Tools:** n8n, Gemini, Google Sheets and Gmail. **Capabilities shown:** client-record lookup, enquiry logging and AI-assisted draft preparation with a human review point.

## 06. Lead Follow-up and Calendar Scheduling Agent

**Status:** Working integration. **Evidence:** explanatory architecture diagram only; no matching workflow screenshot was supplied.

### Business problem and approach

Coordinating a consultation can involve asking a lead the right questions, using business information to guide the conversation and checking available calendar times. This agent supports conversational lead qualification and consultation coordination using Google Sheets business information and Google Calendar availability. The Code Tool is part of the system, but its exact operation is not specified in the supplied description.

### Explanatory architecture diagram — not an n8n screenshot

```mermaid
flowchart LR
    A[Lead conversation] --> B[n8n<br/>Coordinates the workflow]
    C[Google Sheets<br/>Business information] -->|information for the conversation| B
    B --> D[Gemini<br/>Supports conversational qualification]
    E[Google Calendar<br/>Availability] -->|available times| B
    F[Code Tool<br/>Specific role not confirmed] -.-> B
    B --> G[Consultation coordination<br/>Exact booking outcome not specified]
    H[Human handoff or final confirmation<br/>Details not confirmed] -.-> G
```

### Human involvement and limits

The supplied description does not say whether a person confirms a proposed time, whether the workflow writes a booking to the calendar, or what happens when no slot is available. The diagram deliberately marks those details as unconfirmed. Describe the capability as consultation coordination, not guaranteed or fully automatic booking, until Daniel confirms the exact handoff. This is an explanatory architecture map, not a screenshot of the actual n8n canvas.

**Tools:** n8n, Gemini, Google Sheets, Google Calendar and Code Tool. **Capabilities shown:** conversational lead qualification and coordination using business information and calendar availability.

## 07. Telegram Voice-to-Action Executive Assistant

**Status:** Working integration.

Receives voice messages in Telegram, uses Gemini to transcribe and interpret the request, checks a Google Sheets contact directory, prepares or sends Gmail messages, adds unknown contacts when appropriate, and replies in Telegram. Daniel used Gemini to work around OpenAI transcription free-tier limits. Be precise about when each email path prepares versus sends messages; confirm behavior before making a stronger claim.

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
- Diagrams for projects 04–06 are clearly labeled explanatory architecture drafts based only on confirmed facts; they are not screenshots or exact reconstructions of the n8n canvases.
- Describe an intended benefit only as an intention or capability unless Daniel supplies verified outcome evidence.
- No project commissioning/client status has been confirmed for the nine projects; present them as examples of Daniel's work, not client engagements.
- Status labels must be visible and consistent. Do not add other labels without approval.
