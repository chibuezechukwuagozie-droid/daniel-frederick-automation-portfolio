export const projects = [
  {
    id: "01",
    slug: "whatsapp-knowledge-assistant",
    title: "WhatsApp AI Knowledge Assistant",
    group: "Conversations",
    status: "Working integration",
    summary:
      "A WhatsApp assistant that searches business documents for relevant information before answering a customer.",
    problem:
      "When useful information is spread across business documents, finding the right answer can mean searching through files by hand.",
    approach:
      "Documents in Google Drive are processed into searchable representations and stored in Pinecone. When a question arrives on WhatsApp, the assistant retrieves relevant information and uses it to form a response, keeping conversational context.",
    flow: [
      { title: "Business documents", text: "Files are added to Google Drive.", tools: ["Google Drive"] },
      { title: "Prepare for search", text: "n8n processes document content into searchable representations.", tools: ["n8n", "OpenAI"] },
      { title: "Store knowledge", text: "The searchable representations are stored in Pinecone.", tools: ["Pinecone"] },
      { title: "Ask on WhatsApp", text: "A customer question triggers a search for relevant information.", tools: ["WhatsApp", "n8n"] },
      { title: "Grounded response", text: "The assistant uses retrieved information and conversational memory to reply.", tools: ["OpenAI", "Pinecone"] }
    ],
    human:
      "The supplied project notes do not specify a human approval step for each reply. The assistant uses retrieved business information, but that is not a guarantee that every answer is correct.",
    challenge: "The specific implementation challenge for this build has not yet been documented.",
    shows: "Connecting a knowledge source, retrieval, conversational context and a customer messaging channel in one working system.",
    tools: ["n8n", "WhatsApp", "Google Drive", "Pinecone", "OpenAI"],
    image: "whatsapp-knowledge-assistant.png",
    imageAlt: "Cropped n8n canvas showing Google Drive document ingestion, Pinecone storage, a WhatsApp trigger, AI agent and response path.",
    imageCaption: "Real workflow canvas. The diagram below is a simplified explanation of the same flow."
  },
  {
    id: "02",
    slug: "whatsapp-text-audio-routing",
    title: "WhatsApp Text and Audio Routing Agent",
    group: "Conversations",
    status: "Working integration",
    summary:
      "A WhatsApp workflow that detects whether a message is text or audio and routes it to the appropriate path.",
    problem:
      "Written messages and voice notes need different handling. Treating every incoming message the same can send it down the wrong processing path.",
    approach:
      "A WhatsApp trigger passes the message to a rule-based switch. The switch checks its type and routes the message to the AI handling path before a response is sent back.",
    flow: [
      { title: "Message arrives", text: "WhatsApp sends a new message into the workflow.", tools: ["WhatsApp"] },
      { title: "Check message type", text: "A conditional switch distinguishes text from audio.", tools: ["n8n"] },
      { title: "Route for handling", text: "The message follows the path suited to its type.", tools: ["n8n", "OpenAI"] },
      { title: "Respond", text: "The workflow sends a reply through WhatsApp.", tools: ["WhatsApp"] }
    ],
    human:
      "The supplied project notes do not describe a manual approval step or escalation rule for the response.",
    challenge: "The specific implementation challenge for this build has not yet been documented.",
    shows: "Message classification, conditional routing and connecting an AI step to a familiar customer channel.",
    tools: ["n8n", "WhatsApp", "OpenAI"],
    image: "whatsapp-text-audio-routing.png",
    imageAlt: "Cropped n8n canvas showing a WhatsApp trigger, text/audio switch, AI agent and send-message node.",
    imageCaption: "Real workflow canvas. The branches show how message type affects the next step."
  },
  {
    id: "03",
    slug: "automated-content-research-engine",
    title: "Automated Content Research and Generation Engine",
    group: "Content",
    status: "Working integration",
    summary:
      "A daily workflow that researches a queued topic and prepares a post and image for a person to review.",
    problem:
      "Planning content can involve moving between a topic list, research, writing, image creation and a review handoff.",
    approach:
      "At 5 AM, the workflow reads the next topic from Google Sheets, researches it with Tavily, drafts a LinkedIn post and image, emails the material for review, then updates the topic status.",
    flow: [
      { title: "Scheduled start", text: "The workflow runs daily at 5 AM.", tools: ["n8n"] },
      { title: "Read next topic", text: "The next item is taken from Google Sheets.", tools: ["Google Sheets"] },
      { title: "Research and draft", text: "Tavily supports research; a language model drafts a LinkedIn post.", tools: ["Tavily", "Language model"] },
      { title: "Create an image", text: "An image model prepares a visual for the draft.", tools: ["Image model"] },
      { title: "Human review", text: "Gmail sends the draft to Daniel for review. It does not publish automatically.", tools: ["Gmail"], checkpoint: true },
      { title: "Update topic", text: "The topic status is updated in the sheet.", tools: ["Google Sheets"] }
    ],
    human:
      "Daniel reviews the generated post and image by email. The workflow deliberately stops short of automatic publishing.",
    challenge:
      "After noticing an AI-generated statistic was wrong, Daniel added source information so claims could be checked.",
    shows: "Scheduled multi-step orchestration, external research, generated media and a deliberate human approval point.",
    tools: ["n8n", "Google Sheets", "Tavily", "Language model", "Image model", "Gmail"],
    image: "content-research-engine.png",
    imageAlt: "Cropped n8n content workflow from scheduled trigger and Google Sheets through research, image generation, Gmail review and sheet update.",
    imageCaption: "Real workflow canvas. The email step is a review handoff; the workflow does not auto-publish."
  },
  {
    id: "04",
    slug: "research-backed-content-generator",
    title: "Research-Backed Content Generator",
    group: "Content",
    status: "Working integration",
    summary:
      "A workflow that researches a topic through external sources, then uses an AI model to generate content.",
    problem:
      "Creating content from a topic can mean gathering outside information before drafting anything useful.",
    approach:
      "The workflow connects a topic in Google Sheets to research through Tavily, then uses Groq with a language model to generate content. The output destination is not specified in the available project notes.",
    flow: [
      { title: "Topic", text: "A content topic is stored in Google Sheets.", tools: ["Google Sheets"] },
      { title: "Coordinate steps", text: "n8n passes the topic through the research and generation workflow.", tools: ["n8n"] },
      { title: "Find external sources", text: "Tavily searches for information related to the topic.", tools: ["Tavily API"] },
      { title: "Generate content", text: "Groq provides the model connection used to generate content from the topic and research context.", tools: ["Groq"] },
      { title: "Output", text: "The final destination is not specified in the project notes.", tools: [] }
    ],
    human:
      "A review or publishing checkpoint is not specified in the available project notes. Do not imply automatic publishing or a confirmed approval step.",
    challenge: "The specific implementation challenge for this build has not yet been documented.",
    shows: "Combining a topic source, external research and language-model generation into an orchestrated workflow.",
    tools: ["n8n", "Google Sheets", "Tavily API", "Groq"],
    diagramOnly: true
  },
  {
    id: "05",
    slug: "client-booking-gmail-draft-agent",
    title: "Client Booking and Gmail Draft Agent",
    group: "Conversations",
    status: "Working integration",
    summary:
      "An enquiry workflow that checks client records, logs information and prepares tailored Gmail follow-up drafts for review.",
    problem:
      "Responding to an enquiry may require checking whether someone is already in a client record, recording details and preparing a relevant follow-up.",
    approach:
      "n8n coordinates the enquiry handling, checks client records in Google Sheets, logs information and uses Gemini to prepare a tailored Gmail draft for a person to review. The enquiry entry channel is not specified.",
    flow: [
      { title: "New enquiry", text: "An enquiry enters the process; the entry channel is not specified.", tools: ["n8n"] },
      { title: "Look up a client", text: "Google Sheets is checked for an existing client record.", tools: ["Google Sheets"] },
      { title: "Log details", text: "Enquiry information is recorded in the sheet.", tools: ["Google Sheets"] },
      { title: "Prepare follow-up", text: "Gemini helps draft a tailored response using the enquiry and available record.", tools: ["Gemini"] },
      { title: "Review before sending", text: "The Gmail message is prepared as a draft for a person to review.", tools: ["Gmail"], checkpoint: true }
    ],
    human:
      "A person reviews the Gmail draft. The project is described as draft preparation; do not claim the workflow sends follow-ups automatically.",
    challenge: "The specific implementation challenge for this build has not yet been documented.",
    shows: "Client-record lookup, enquiry logging and AI-assisted message preparation with human review.",
    tools: ["n8n", "Gemini", "Google Sheets", "Gmail"],
    diagramOnly: true
  },
  {
    id: "06",
    slug: "lead-follow-up-calendar-scheduling",
    title: "Lead Follow-up and Calendar Scheduling Agent",
    group: "Conversations",
    status: "Working integration",
    summary:
      "A conversational agent that qualifies leads and coordinates consultations using business information and calendar availability.",
    problem:
      "Qualifying a lead and coordinating a consultation can require asking useful questions, referring to business information and checking available times.",
    approach:
      "The workflow uses Gemini for conversational lead qualification, Google Sheets for business information and Google Calendar for availability. A Code Tool is also part of the system, but its precise role is not documented.",
    flow: [
      { title: "Lead conversation", text: "A lead starts a conversation with the agent.", tools: ["n8n"] },
      { title: "Use business information", text: "The workflow can refer to information stored in Google Sheets.", tools: ["Google Sheets"] },
      { title: "Qualify the lead", text: "Gemini supports the conversational qualification process.", tools: ["Gemini"] },
      { title: "Check availability", text: "Calendar availability informs consultation coordination.", tools: ["Google Calendar"] },
      { title: "Coordinate next step", text: "The workflow supports consultation coordination; exact booking behavior is not confirmed.", tools: ["Code Tool", "n8n"] }
    ],
    human:
      "The available notes do not say whether a person confirms a proposed time, whether the workflow writes a booking to the calendar, or what happens when no slot is available. The project is described as consultation coordination, not guaranteed automatic booking.",
    challenge: "The specific implementation challenge for this build has not yet been documented.",
    shows: "Conversational lead qualification, business-information lookup and calendar-aware consultation coordination.",
    tools: ["n8n", "Gemini", "Google Sheets", "Google Calendar", "Code Tool"],
    diagramOnly: true
  },
  {
    id: "07",
    slug: "telegram-voice-to-action-assistant",
    title: "Telegram Voice-to-Action Executive Assistant",
    group: "Operations",
    status: "Working integration",
    summary:
      "A Telegram voice assistant that transcribes requests, looks up contacts and supports Gmail actions.",
    problem:
      "A voice request can involve transcription, understanding the intended action and finding the right contact before responding.",
    approach:
      "Gemini transcribes and interprets a Telegram voice message. The workflow checks a Google Sheets contact directory, prepares or sends Gmail messages, adds unknown contacts when appropriate and replies on Telegram.",
    flow: [
      { title: "Voice request", text: "A voice message arrives in Telegram.", tools: ["Telegram"] },
      { title: "Transcribe and understand", text: "Gemini turns the recording into text and interprets the request.", tools: ["Gemini"] },
      { title: "Find a contact", text: "The contact directory in Google Sheets is searched.", tools: ["Google Sheets"] },
      { title: "Handle the email action", text: "The workflow prepares or sends a Gmail message depending on the request.", tools: ["Gmail"] },
      { title: "Reply in Telegram", text: "The assistant responds to the person who sent the request.", tools: ["Telegram"] }
    ],
    human:
      "The project notes say the assistant may prepare or send Gmail messages, but do not distinguish which actions require review. The site should not imply a review step for every message.",
    challenge:
      "Daniel worked around free-tier limits on OpenAI transcription by using Gemini.",
    shows: "Voice transcription, tool-connected agent behavior, contact lookup and messaging across Telegram and Gmail.",
    tools: ["n8n", "Telegram", "Gemini", "Google Sheets", "Gmail"],
    image: "telegram-voice-assistant.png",
    imageAlt: "Cropped n8n workflow canvas showing Telegram voice handling, transcription, Gemini, contact lookup and messaging actions.",
    imageCaption: "Real workflow canvas, cropped to remove browser and desktop chrome."
  },
  {
    id: "08",
    slug: "meeting-transcript-to-notion-tasks",
    title: "Meeting Transcript to Notion Tasks",
    group: "Operations",
    status: "Working integration",
    summary:
      "A workflow that turns new meeting transcripts into structured, validated action items in Notion.",
    problem:
      "Meeting transcripts can contain decisions and follow-up tasks that need to be found, structured and added to a task system.",
    approach:
      "The workflow watches a Google Drive meeting folder, downloads new transcripts, extracts decisions and tasks using an OpenAI chain and structured output, validates the tasks and creates pages in a Notion Action Items database.",
    flow: [
      { title: "New transcript", text: "A transcript appears in the monitored Google Drive folder.", tools: ["Google Drive"] },
      { title: "Extract information", text: "An OpenAI chain returns structured decisions and action items.", tools: ["OpenAI", "Structured Output Parser"] },
      { title: "Separate and validate", text: "Tasks are split and checked; due dates are resolved to YYYY-MM-DD.", tools: ["n8n"] },
      { title: "Create task pages", text: "Validated action items are added to the Notion database.", tools: ["Notion"] }
    ],
    human:
      "The supplied project notes do not specify a manual approval step before pages are created in Notion.",
    challenge: "The specific implementation challenge for this build has not yet been documented.",
    shows: "Document monitoring, structured extraction, validation and turning unstructured meeting notes into organized tasks.",
    tools: ["n8n", "Google Drive", "OpenAI", "Notion"],
    image: "meeting-to-notion.png",
    imageAlt: "Cropped n8n workflow canvas showing Google Drive transcript processing, an OpenAI chain, task validation and Notion page creation.",
    imageCaption: "Real workflow canvas. The map below summarizes what each stage does."
  },
  {
    id: "09",
    slug: "dannyeditsstudio-website-agent",
    title: "DannyEditsStudio Website AI Agent",
    group: "Conversations",
    status: "Live on my website",
    summary:
      "A live assistant on Daniel's existing website that answers service questions and captures visitor enquiries.",
    problem:
      "Visitors may want to ask about services and share their details without waiting for a conventional contact form response.",
    approach:
      "An n8n Cloud agent answers questions about Daniel's services, keeps context with Simple Memory, saves visitor information to Google Sheets and sends visitor alerts. A custom chat frontend uses a production webhook, allowed origins, persistent session IDs and quick prompts.",
    flow: [
      { title: "Visitor opens chat", text: "A visitor uses the custom chat frontend on the existing site.", tools: ["Custom frontend"] },
      { title: "Ask about services", text: "The message reaches the n8n Cloud agent through a production webhook.", tools: ["Webhook", "n8n Cloud"] },
      { title: "Keep context", text: "Simple Memory maintains context during the conversation.", tools: ["Simple Memory"] },
      { title: "Capture an enquiry", text: "Visitor information is saved to Google Sheets and an alert is sent.", tools: ["Google Sheets", "n8n Cloud"] },
      { title: "Try the live example", text: "The assistant lives on a separate website; it is not part of this portfolio.", tools: ["Separate live site"] }
    ],
    human:
      "The workflow sends visitor alerts so Daniel can follow up. Do not imply that the assistant independently resolves every enquiry.",
    challenge:
      "Daniel built a custom frontend, configured allowed origins/CORS and persistent session IDs, and added quick prompts.",
    shows: "Connecting a custom web interface to an agent, maintaining session context and capturing enquiries through business tools.",
    tools: ["n8n Cloud", "Webhook", "Simple Memory", "Google Sheets", "Custom frontend"],
    image: "website-chat-assistant.png",
    imageAlt: "Cropped n8n canvas for the DannyEditsStudio website assistant, showing a chat trigger, AI agent, memory, Gmail and Sheets tools.",
    imageCaption: "Real n8n workflow from the separate live website project.",
    externalUrl: "https://dannyeditsstudio.netlify.app"
  }
];
