const processSteps = [
  {
    title: "Understand the business",
    detail: "Start with what the business does and what a good outcome would look like.",
    example: "What does the team need to happen after a customer gets in touch?"
  },
  {
    title: "Investigate the process",
    detail: "Follow the task from its first trigger through the people and tools involved.",
    example: "Trace one enquiry from arrival to the point where someone responds."
  },
  {
    title: "Find the bottleneck",
    detail: "Notice where work gets repeated, delayed, lost or harder than it needs to be.",
    example: "Look for a step where a person copies the same details into another tool."
  },
  {
    title: "Map the information flow",
    detail: "Show what information moves, where it goes and who needs it next.",
    example: "Draw the route from an incoming message to the person who handles it."
  },
  {
    title: "Identify automation opportunities",
    detail: "Separate repeatable steps from decisions that still need a person.",
    example: "A routine notification may be repeatable; deciding how to resolve a sensitive case may not be."
  },
  {
    title: "Choose tools and integrations",
    detail: "Select tools that fit the existing process rather than forcing a tool-first solution.",
    example: "Check whether the business already keeps the needed records in a spreadsheet or CRM."
  },
  {
    title: "Design and build",
    detail: "Connect the steps into a system that handles the agreed workflow.",
    example: "Define what starts the workflow, what it reads, and what action should follow."
  },
  {
    title: "Test the workflow",
    detail: "Try expected inputs and edge cases to see whether information moves correctly.",
    example: "Test a missing phone number as well as a complete enquiry."
  },
  {
    title: "Refine the implementation",
    detail: "Adjust the workflow when testing reveals unclear or fragile steps.",
    example: "Make the error path visible instead of allowing an incomplete record to disappear."
  },
  {
    title: "Deliver a practical solution",
    detail: "Hand over a system that fits the business and explain how it works.",
    example: "Show the team where to review an item and what to do if a step needs attention."
  }
];

const labScenarios = {
  knowledge: {
    title: "WhatsApp knowledge enquiry",
    sample: "Illustrative sample question: “Where can I find the return policy?” This is not a real customer message.",
    human: "The project notes do not confirm a human approval gate for replies. Retrieved information can help ground an answer, but it does not guarantee correctness.",
    screenshot: "whatsapp-knowledge-assistant.png",
    screenshotAlt: "Cropped n8n canvas showing Google Drive document ingestion, Pinecone storage and a WhatsApp AI assistant.",
    steps: [
      { title: "Documents are added", detail: "Business documents enter through Google Drive so they can be prepared for search.", tools: ["Google Drive"] },
      { title: "Documents become searchable", detail: "n8n processes document content into representations that can be compared with a question.", tools: ["n8n", "OpenAI"] },
      { title: "Knowledge is stored", detail: "The searchable document information is stored in Pinecone.", tools: ["Pinecone"] },
      { title: "A question arrives", detail: "A WhatsApp message starts a search for information relevant to the question.", tools: ["WhatsApp", "n8n"] },
      { title: "An answer is prepared", detail: "The assistant uses retrieved information and conversational memory to reply.", tools: ["OpenAI", "Pinecone"] }
    ]
  },
  lead: {
    title: "Lead follow-up and calendar coordination",
    sample: "Illustrative sample: a lead asks about arranging a consultation. No real contact or calendar data is used.",
    human: "The available notes do not confirm whether someone approves a time or whether the workflow writes a booking to the calendar. This walkthrough stops at consultation coordination.",
    screenshot: null,
    steps: [
      { title: "A lead starts a conversation", detail: "The workflow receives a conversational request from a lead.", tools: ["n8n"] },
      { title: "Business information is checked", detail: "Google Sheets provides business information used during the conversation.", tools: ["Google Sheets"] },
      { title: "The lead is qualified", detail: "Gemini supports a conversation that helps understand the lead’s needs.", tools: ["Gemini"] },
      { title: "Availability informs coordination", detail: "Google Calendar availability is used to coordinate a consultation. The confirmed booking behavior is not specified.", tools: ["Google Calendar", "Code Tool"] }
    ]
  },
  content: {
    title: "Content research and human review",
    sample: "Illustrative sample topic: “Ways a small team can organize incoming enquiries.” No post is published by this simulation.",
    human: "A person reviews the generated post and image through Gmail. The real workflow does not publish automatically.",
    screenshot: "content-research-engine.png",
    screenshotAlt: "Cropped n8n canvas showing a scheduled content workflow with a topic sheet, research, image generation, Gmail and a sheet update.",
    steps: [
      { title: "A scheduled run starts", detail: "The content workflow runs daily at 5 AM.", tools: ["n8n"] },
      { title: "The next topic is read", detail: "The workflow takes the next topic from a Google Sheet.", tools: ["Google Sheets"] },
      { title: "Research and draft", detail: "Tavily supports research while a language model drafts a LinkedIn post.", tools: ["Tavily", "Language model"] },
      { title: "An image is prepared", detail: "An image model creates a visual to accompany the draft.", tools: ["Image model"] },
      { title: "A person reviews it", detail: "Gmail sends the draft for Daniel’s review. No automatic publishing occurs.", tools: ["Gmail"], checkpoint: true },
      { title: "The topic status changes", detail: "The sheet is updated after the review handoff.", tools: ["Google Sheets"] }
    ]
  },
  meeting: {
    title: "Meeting transcript to tasks",
    sample: "Illustrative sample: a meeting transcript contains decisions and follow-up actions. It is not a real meeting file.",
    human: "A manual approval step before tasks are created is not specified in the project notes.",
    screenshot: "meeting-to-notion.png",
    screenshotAlt: "Cropped n8n canvas showing Google Drive transcript processing, structured extraction, validation and Notion page creation.",
    steps: [
      { title: "A transcript arrives", detail: "A new file in the monitored Google Drive folder starts the workflow.", tools: ["Google Drive"] },
      { title: "Decisions and tasks are extracted", detail: "An OpenAI chain returns structured information from the transcript.", tools: ["OpenAI", "Structured Output Parser"] },
      { title: "Tasks are checked", detail: "The workflow separates and validates tasks, including due dates in YYYY-MM-DD format.", tools: ["n8n"] },
      { title: "Notion pages are created", detail: "Validated action items are added to the Notion Action Items database.", tools: ["Notion"] }
    ]
  }
};

const menuButton = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuButton && primaryNav) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    primaryNav.classList.toggle("is-open", !expanded);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuButton.focus();
    }
  });
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const sections = [...document.querySelectorAll("main > section")];
  sections.forEach((section) => section.classList.add("reveal"));
  document.documentElement.classList.add("motion-ok");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });

  sections.forEach((section) => revealObserver.observe(section));
}

const processButtons = [...document.querySelectorAll("[data-process-step]")];
if (processButtons.length) {
  const number = document.querySelector("#process-detail-number");
  const title = document.querySelector("#process-detail-title");
  const detail = document.querySelector("#process-detail-copy");
  const example = document.querySelector(".process-detail .example-note");

  processButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.processStep);
      const step = processSteps[index];
      processButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      number.textContent = `${String(index + 1).padStart(2, "0")} / 10`;
      title.textContent = step.title;
      detail.textContent = step.detail;
      example.innerHTML = `<strong>Illustrative example:</strong> ${step.example}`;
    });
  });
}

const toolFilter = document.querySelector("#tool-filter");
if (toolFilter) {
  const projectLinks = [...document.querySelectorAll(".tool-project")];
  const count = document.querySelector("#tool-filter-count");
  toolFilter.addEventListener("change", () => {
    const selected = toolFilter.value;
    let visible = 0;
    for (const link of projectLinks) {
      const tools = link.dataset.projectTools.split("|");
      const matches = !selected || tools.includes(selected);
      link.hidden = !matches;
      if (matches) visible += 1;
    }
    count.textContent = `${visible} ${visible === 1 ? "project" : "projects"} shown`;
  });
}

const scenarioSelect = document.querySelector("#scenario-select");
if (scenarioSelect) {
  let stepIndex = 0;
  let activeView = "simulation";
  const heading = document.querySelector("#lab-heading");
  const counter = document.querySelector("#lab-counter");
  const viewArea = document.querySelector("#lab-view-area");
  const previous = document.querySelector("#lab-previous");
  const next = document.querySelector("#lab-next");
  const viewButtons = [...document.querySelectorAll("[data-lab-view]")];

  const renderLab = () => {
    const scenario = labScenarios[scenarioSelect.value];
    heading.textContent = scenario.title;
    counter.textContent = activeView === "simulation"
      ? `Step ${stepIndex + 1} of ${scenario.steps.length}`
      : "Evidence view";
    previous.disabled = activeView !== "simulation" || stepIndex === 0;
    next.disabled = activeView !== "simulation" || stepIndex === scenario.steps.length - 1;
    viewButtons.forEach((button) => {
      const selected = button.dataset.labView === activeView;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    if (activeView === "evidence") {
      if (scenario.screenshot) {
        const alt = scenario.screenshotAlt;
        const caption = `Real workflow evidence for ${scenario.title}. This is a screenshot of the workflow, not an interactive connection.`;
        viewArea.innerHTML = `<figure class="lab-real-evidence"><img src="../assets/${scenario.screenshot}" alt="${alt}" width="1600" height="600"><figcaption>${caption}</figcaption></figure>`;
      } else {
        viewArea.innerHTML = `<div class="lab-evidence-missing"><strong>No matching workflow screenshot supplied.</strong><p>The walkthrough remains an explanatory simulation based on the described project. No other project's screenshot is substituted.</p></div>`;
      }
      return;
    }

    const current = scenario.steps[stepIndex];
    const diagram = scenario.steps.map((step, index) => {
      const state = index < stepIndex ? "is-complete" : index === stepIndex ? "is-current" : "";
      const currentAttr = index === stepIndex ? ' aria-current="step"' : "";
      return `<li class="${state}"${currentAttr}><span>${String(index + 1).padStart(2, "0")}</span><strong>${step.title}</strong></li>`;
    }).join("");
    const tools = current.tools.map((tool) => `<span>${tool}</span>`).join("");
    viewArea.innerHTML = `
      <p class="sample-data">${scenario.sample}</p>
      <ol class="lab-diagram" aria-label="Simulation steps">${diagram}</ol>
      <div class="lab-step-detail">
        <div><h3>${String(stepIndex + 1).padStart(2, "0")} / ${current.title}</h3><p>${current.detail}</p></div>
        <div class="lab-tools" aria-label="Tools for this step">${tools}</div>
      </div>
      <p class="lab-human-note"><strong>Human control:</strong> ${scenario.human}</p>`;
  };

  scenarioSelect.addEventListener("change", () => {
    stepIndex = 0;
    activeView = "simulation";
    renderLab();
  });
  previous.addEventListener("click", () => {
    stepIndex = Math.max(0, stepIndex - 1);
    renderLab();
  });
  next.addEventListener("click", () => {
    stepIndex = Math.min(labScenarios[scenarioSelect.value].steps.length - 1, stepIndex + 1);
    renderLab();
  });
  viewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeView = button.dataset.labView;
      renderLab();
    });
  });
  renderLab();
}

const briefForm = document.querySelector("#brief-form");
if (briefForm) {
  const result = document.querySelector("#brief-result");
  const draftMap = document.querySelector("#draft-map");
  const emailDraft = document.querySelector("#email-draft");
  const whatsappDraft = document.querySelector("#whatsapp-draft");
  const escapeText = (value) => value.trim().slice(0, 700);

  briefForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!briefForm.reportValidity()) return;

    const formData = new FormData(briefForm);
    const values = {
      name: escapeText(String(formData.get("name") ?? "")),
      business: escapeText(String(formData.get("business") ?? "")),
      email: escapeText(String(formData.get("email") ?? "")),
      trigger: escapeText(String(formData.get("trigger") ?? "")),
      people: escapeText(String(formData.get("people") ?? "")),
      information: escapeText(String(formData.get("information") ?? "")),
      bottleneck: escapeText(String(formData.get("bottleneck") ?? "")),
      tools: escapeText(String(formData.get("tools") ?? "")),
      desired: escapeText(String(formData.get("desired") ?? ""))
    };

    const items = [
      ["Trigger", values.trigger],
      ["People involved", values.people],
      ["Information flow", values.information],
      ["What slows it down", values.bottleneck],
      ["Tools in use", values.tools],
      ["What you would like instead", values.desired]
    ].filter(([, value]) => value);

    draftMap.replaceChildren();
    for (const [label, value] of items) {
      const item = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${label}: `;
      const text = document.createElement("span");
      text.textContent = value;
      item.append(strong, text);
      draftMap.append(item);
    }

    const message = [
      "Hello Daniel,",
      "",
      "I would like to discuss a business process.",
      values.name ? `Name: ${values.name}` : "",
      values.business ? `Business: ${values.business}` : "",
      values.email ? `My email: ${values.email}` : "",
      ...items.map(([label, value]) => `${label}: ${value}`),
      "",
      "I understand this is a first conversation, not an automated analysis."
    ].filter(Boolean).join("\n");
    const subject = values.business ? `Project conversation — ${values.business}` : "Project conversation";
    const emailUrl = `mailto:dannyeditsstudio@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    const whatsappUrl = `https://wa.me/2348139768059?text=${encodeURIComponent(message)}`;
    emailDraft.href = emailUrl;
    whatsappDraft.href = whatsappUrl;
    result.hidden = false;
    result.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
}
