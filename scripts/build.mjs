import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { projects } from "../src/projects.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(root, "dist");
const profile = {
  name: "Daniel Frederick",
  role: "AI Automation Builder | AI Agents | n8n Workflows | Digital Solutions",
  studio: "DannyEditsStudio",
  email: "dannyeditsstudio@gmail.com",
  linkedin: "https://www.linkedin.com/in/daniel-frederick-6b11b0409/",
  x: "https://x.com/ChibuezeCh75229",
  whatsapp: "https://wa.me/2348139768059"
};

const processSteps = [
  ["Understand the business", "Start with what the business does and what a good outcome would look like."],
  ["Investigate the process", "Follow the task from its first trigger through the people and tools involved."],
  ["Find the bottleneck", "Notice where work gets repeated, delayed, lost or harder than it needs to be."],
  ["Map the information flow", "Show what information moves, where it goes and who needs it next."],
  ["Identify automation opportunities", "Separate repeatable steps from decisions that still need a person."],
  ["Choose tools and integrations", "Select tools that fit the existing process rather than forcing a tool-first solution."],
  ["Design and build", "Connect the steps into a system that handles the agreed workflow."],
  ["Test the workflow", "Try expected inputs and edge cases to see whether information moves correctly."],
  ["Refine the implementation", "Adjust the workflow when testing reveals unclear or fragile steps."],
  ["Deliver a practical solution", "Hand over a system that fits the business and explain how it works."]
];

const esc = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

const pathFor = (depth, path) => `${"../".repeat(depth)}${path}`;
const assetFor = (depth, filename) => pathFor(depth, `assets/${filename}`);
const titleFor = (title) =>
  title.includes("Daniel Frederick") ? title : `${title} | Daniel Frederick`;

function header(depth, current) {
  const nav = [
    ["Work", "work/", "work"],
    ["Process", "process/", "process"],
    ["Automation Lab", "lab/", "lab"],
    ["About", "about/", "about"]
  ];
  return `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <a class="wordmark" href="${pathFor(depth, "index.html")}" aria-label="Daniel Frederick home">
        <span class="wordmark-name">Daniel Frederick</span>
        <span class="wordmark-role">AI AUTOMATION BUILDER</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
        <span class="menu-icon" aria-hidden="true"></span><span class="menu-label">Menu</span>
      </button>
      <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">
        ${nav.map(([label, path, key]) => `<a href="${pathFor(depth, path)}"${current === key ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
        <a class="nav-cta" href="${pathFor(depth, "contact/")}">Start a conversation <span aria-hidden="true">↗</span></a>
      </nav>
    </header>`;
}

function footer(depth) {
  return `
    <footer class="site-footer">
      <div class="footer-main">
        <div>
          <a class="footer-name" href="${pathFor(depth, "index.html")}">Daniel Frederick</a>
          <p>AI Automation Builder · DannyEditsStudio</p>
        </div>
        <div class="footer-contact">
          <a href="mailto:${profile.email}">${profile.email}</a>
          <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="${profile.x}" target="_blank" rel="noopener noreferrer">X <span aria-hidden="true">↗</span></a>
          <a href="${profile.whatsapp}?text=${encodeURIComponent("Hi Daniel, I’d like to talk about a business process.")}" target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>Independent work by Daniel Frederick</span>
        <span>© ${new Date().getFullYear()} · Built around real processes</span>
      </div>
    </footer>`;
}

function shell({ title, description, depth = 0, current = "", body, structuredData }) {
  const canonicalPath = depth === 0 ? "/" : "";
  const jsonLd = structuredData
    ? `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`
    : "";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#111c2e">
  <meta name="description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(titleFor(title))}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${assetFor(depth, "og-cover.jpg")}">
  <meta name="twitter:card" content="summary_large_image">
  <title>${esc(titleFor(title))}</title>
  <link rel="icon" href="${assetFor(depth, "favicon.svg")}" type="image/svg+xml">
  <link rel="stylesheet" href="${assetFor(depth, "styles.css")}">
  <script src="${assetFor(depth, "app.js")}" defer></script>
  ${jsonLd}
</head>
<body>
  ${header(depth, current)}
  <main id="main">${body}</main>
  ${footer(depth)}
</body>
</html>`;
}

function eyebrow(text) {
  return `<p class="eyebrow">${esc(text)}</p>`;
}

function linkButton(label, href, style = "button") {
  return `<a class="${style}" href="${href}">${esc(label)} <span aria-hidden="true">↗</span></a>`;
}

function projectLink(project, depth, label = "Explore this system") {
  return pathFor(depth, `work/${project.slug}/`);
}

function projectRow(project, depth, options = {}) {
  const href = projectLink(project, depth);
  const image = options.showImage && project.image
    ? `<figure class="project-row-image"><img src="${assetFor(depth, project.image)}" alt="${esc(project.imageAlt)}" width="${project.imageWidth ?? 1600}" height="${project.imageHeight ?? 600}" loading="lazy"></figure>`
    : "";
  return `<article class="project-row ${options.featured ? "project-row-featured" : ""}">
    <a class="project-row-link" href="${href}">
      <span class="project-number">${project.id}</span>
      <div class="project-row-copy">
        <p class="project-meta">${esc(project.group)} <span aria-hidden="true">·</span> ${esc(project.status)}</p>
        <h3>${esc(project.title)}</h3>
        <p>${esc(project.summary)}</p>
        <span class="text-link">View the system <span aria-hidden="true">↗</span></span>
      </div>
      ${image}
    </a>
  </article>`;
}

function flowMap(project, depth) {
  const steps = project.flow.map((step, index) => `
    <li class="flow-step${step.checkpoint ? " is-checkpoint" : ""}">
      <span class="flow-step-index">${String(index + 1).padStart(2, "0")}</span>
      <h3>${esc(step.title)}</h3>
      <p>${esc(step.text)}</p>
      <div class="tool-tags">${step.tools.map((tool) => `<span>${esc(tool)}</span>`).join("")}</div>
      ${step.checkpoint ? '<span class="checkpoint-label">Human review</span>' : ""}
    </li>`).join("");
  return `<div class="flow-map-wrap">
    <ol class="flow-map">${steps}</ol>
    <p class="flow-map-note">An explanatory map of the information flow. It is not a live workflow or a promise of an outcome.</p>
  </div>`;
}

function projectPage(project) {
  const depth = 2;
  const screenshot = project.image
    ? `<figure class="evidence-figure">
        <img src="${assetFor(depth, project.image)}" alt="${esc(project.imageAlt)}" width="${project.imageWidth ?? 1600}" height="${project.imageHeight ?? 600}" fetchpriority="high">
        <figcaption>${esc(project.imageCaption)}</figcaption>
      </figure>`
    : `<div class="diagram-notice">
        <span class="diagram-stamp">Explanatory architecture diagram</span>
        <p>No matching workflow screenshot was supplied for this project. The map below is drawn from Daniel’s confirmed description; it is not an n8n screenshot.</p>
      </div>`;
  const external = project.externalUrl
    ? `<p class="live-example-note">This assistant lives on a separate website. <a href="${project.externalUrl}" target="_blank" rel="noopener noreferrer">Try the live example <span aria-hidden="true">↗</span></a></p>`
    : "";
  const problemId = project.id === "01" ? "selected system" : "case study";
  return `
    <section class="case-hero">
      <div class="case-hero-copy">
        ${eyebrow(`${project.id} / ${project.group}`)}
        <p class="status-label"><span class="status-mark" aria-hidden="true"></span>${esc(project.status)}</p>
        <h1>${esc(project.title)}</h1>
        <p class="case-summary">${esc(project.summary)}</p>
      </div>
      <p class="case-index-note">A portfolio example of practical automation.<br>Not presented as commissioned client work.</p>
    </section>
    <section class="case-section split-section">
      <div>${eyebrow("The business problem")}<h2>Start with the work, not the tool.</h2></div>
      <div class="prose"><p>${esc(project.problem)}</p><p class="muted-copy">This case study describes the system Daniel built. No client outcome or performance result is claimed.</p></div>
    </section>
    <section class="case-section dark-section">
      <div class="section-heading">${eyebrow("How I approached it")}<h2>Connect each step to the next.</h2></div>
      <p class="section-intro">${esc(project.approach)}</p>
      ${screenshot}
      ${flowMap(project, depth)}
    </section>
    <section class="case-section split-section">
      <div>${eyebrow("Where a person stays in control")}<h2>Automation should have clear boundaries.</h2></div>
      <div class="prose"><p>${esc(project.human)}</p></div>
    </section>
    <section class="case-section tool-section">
      <div>${eyebrow("Tools")}<h2>Each tool has a job.</h2></div>
      <div class="tool-list">${project.tools.map((tool) => `<span>${esc(tool)}</span>`).join("")}</div>
    </section>
    <section class="case-section split-section challenge-section">
      <div>${eyebrow("What I had to solve")}<h2>Build details, honestly.</h2></div>
      <div class="prose"><p>${esc(project.challenge)}</p></div>
    </section>
    <section class="case-section capability-section">
      <div>${eyebrow("What this shows I can do")}<h2>${esc(project.shows)}</h2></div>
      ${external}
    </section>
    <nav class="case-next" aria-label="Case study navigation">
      <a href="${pathFor(depth, "work/")}"><span>All systems</span><strong>Back to the work index ↗</strong></a>
      <a href="${pathFor(depth, "contact/")}"><span>Have a process in mind?</span><strong>Start a project conversation ↗</strong></a>
    </nav>`;
}

function processPage() {
  const list = processSteps.map(([title], index) =>
    `<li><button type="button" class="process-step-button${index === 0 ? " is-active" : ""}" data-process-step="${index}" aria-pressed="${index === 0}"><span>${String(index + 1).padStart(2, "0")}</span>${esc(title)}</button></li>`
  ).join("");
  return `
    <section class="page-hero paper-hero">
      ${eyebrow("A practical way of working")}
      <h1>Understand the process before automating it.</h1>
      <p>My approach begins with how the business works today. Tools come later, once the problem and information flow are clear.</p>
    </section>
    <section class="process-explorer" aria-labelledby="process-title">
      <div class="process-explorer-intro">
        ${eyebrow("The process explorer")}
        <h2 id="process-title">Ten steps, one connected view.</h2>
        <p>Choose a step to see the question it helps answer. Examples are illustrative, not client results.</p>
      </div>
      <div class="process-interactive">
        <ol class="process-step-list">${list}</ol>
        <div class="process-detail" aria-live="polite">
          <span id="process-detail-number">01 / 10</span>
          <h3 id="process-detail-title">${esc(processSteps[0][0])}</h3>
          <p id="process-detail-copy">${esc(processSteps[0][1])}</p>
          <p class="example-note"><strong>Illustrative example:</strong> A business wants to understand what happens after a new enquiry arrives.</p>
        </div>
      </div>
      <p class="process-static-note">All ten steps remain available as a simple list; this explorer does not require scrolling tricks or motion to use.</p>
    </section>
    <section class="section-cta">
      <div>${eyebrow("Start with a conversation")}<h2>Bring the process as it is today.</h2><p>You do not need to arrive with a technical solution in mind.</p></div>
      ${linkButton("Describe a process", "../contact/")}
    </section>`;
}

function workPage() {
  const groups = ["Conversations", "Operations", "Content"];
  return `
    <section class="page-hero paper-hero">
      ${eyebrow("Selected systems / 01—09")}
      <h1>Real systems. Clear explanations.</h1>
      <p>These are examples of what I have built—not a fixed menu or the limit of what I can build. Each starts with a practical process and explains how information moves.</p>
      <p class="status-key"><span class="status-mark" aria-hidden="true"></span> Status is stated for each project. Diagrams are labeled when a real canvas screenshot is unavailable.</p>
    </section>
    ${groups.map((group) => `<section class="work-group">
      <div class="work-group-heading">${eyebrow(group)}<span>${String(projects.filter((project) => project.group === group).length).padStart(2, "0")} systems</span></div>
      <div class="project-index">${projects.filter((project) => project.group === group).map((project) => projectRow(project, 1, { showImage: false })).join("")}</div>
    </section>`).join("")}
    <section class="tool-matrix-section">
      <div>${eyebrow("Toolbelt / connected evidence")}<h2>Find the work behind a tool.</h2><p>Choose a tool to see which documented projects use it.</p></div>
      <label class="filter-label" for="tool-filter">Filter projects by tool
        <select id="tool-filter"><option value="">All tools</option>${[...new Set(projects.flatMap((project) => project.tools))].sort().map((tool) => `<option value="${esc(tool)}">${esc(tool)}</option>`).join("")}</select>
      </label>
      <p class="filter-count" id="tool-filter-count" aria-live="polite">${projects.length} projects shown</p>
      <div class="tool-project-list">${projects.map((project) => `<a class="tool-project" data-project-tools="${esc(project.tools.join("|"))}" href="${projectLink(project, 1)}"><span>${project.id}</span><strong>${esc(project.title)}</strong><small>${esc(project.tools.join(" · "))}</small></a>`).join("")}</div>
    </section>
    <section class="section-cta">
      <div>${eyebrow("Your process may be different")}<h2>The examples are a starting point, not a limitation.</h2><p>Tell me what happens in your business and where the work slows down.</p></div>
      ${linkButton("Start a project conversation", "../contact/")}
    </section>`;
}

function labPage() {
  return `
    <section class="page-hero dark-hero">
      ${eyebrow("Automation Lab / guided simulations")}
      <h1>Follow the information, step by step.</h1>
      <p>Choose a scenario and move through an illustrative flow. These walkthroughs use sample data and are not live integrations.</p>
      <p class="simulation-banner"><span aria-hidden="true">◉</span> Simulation based on my real workflow. Sample data is illustrative.</p>
    </section>
    <section class="lab-console" aria-labelledby="lab-heading">
      <div class="lab-controls">
        <label for="scenario-select">Choose a scenario
          <select id="scenario-select">
            <option value="knowledge">WhatsApp knowledge enquiry</option>
            <option value="lead">Lead follow-up and calendar coordination</option>
            <option value="content">Content research and review</option>
            <option value="meeting">Meeting transcript to tasks</option>
          </select>
        </label>
        <div class="lab-evidence-control" id="lab-evidence-control">
          <span>View:</span>
          <button type="button" class="text-button is-selected" data-lab-view="simulation" aria-pressed="true">Simulation</button>
          <button type="button" class="text-button" data-lab-view="evidence" aria-pressed="false">Real workflow evidence</button>
        </div>
      </div>
      <div class="lab-stage">
        <div class="lab-stage-heading">
          <div>${eyebrow("Illustrative walkthrough")}<h2 id="lab-heading">WhatsApp knowledge enquiry</h2></div>
          <span class="step-counter" id="lab-counter" aria-live="polite">Step 1 of 5</span>
        </div>
        <div id="lab-view-area" aria-live="polite"></div>
        <div class="lab-navigation">
          <button type="button" class="button button-outline" id="lab-previous" disabled>← Previous</button>
          <button type="button" class="button button-dark" id="lab-next">Next step →</button>
        </div>
      </div>
      <p class="lab-safety-note">The walkthrough explains a process; it does not connect to WhatsApp, calendar, email or any live business account.</p>
    </section>
    <section class="section-cta">
      <div>${eyebrow("A real process, not a canned package")}<h2>Have a different workflow in mind?</h2><p>I’ll start by understanding how it works today.</p></div>
      ${linkButton("Bring me a problem", "../contact/")}
    </section>`;
}

function designPage() {
  return `
    <section class="page-hero paper-hero">
      ${eyebrow("Secondary practice / graphic design")}
      <h1>Visual communication, alongside the systems work.</h1>
      <p>My primary focus is automation. Graphic design is a separate, secondary part of my practice.</p>
    </section>
    <section class="design-note">
      <div class="design-mark" aria-hidden="true">D<span>·</span></div>
      <div>
        ${eyebrow("Selected work to be added")}
        <h2>Real design samples, with permission.</h2>
        <p>I have worked on promotional flyers, branding-related materials, hospital anniversary campaign material, automotive promotions, real-estate and investment designs, and marketing collateral.</p>
        <p>I have not added sample images or client names here because the approved materials and permissions have not yet been confirmed. No claim is made that this work was paid.</p>
      </div>
    </section>
    <section class="section-cta">
      <div>${eyebrow("Need a digital solution?")}<h2>Tell me what the work needs to do.</h2><p>We can discuss automation, digital solutions, or design as a separate need.</p></div>
      ${linkButton("Start a project conversation", "../contact/")}
    </section>`;
}

function aboutPage() {
  return `
    <section class="page-hero paper-hero">
      ${eyebrow("About Daniel")}
      <h1>Creative instincts. Practical systems.</h1>
      <p>I’m Daniel Frederick, an AI automation builder focused on understanding the business process behind the tools.</p>
    </section>
    <section class="about-editorial">
      <figure class="portrait-frame">
        <img src="${assetFor(1, "daniel-frederick-portrait.webp")}" alt="Daniel Frederick, AI automation builder" width="864" height="1152" fetchpriority="high">
        <figcaption>Daniel Frederick · DannyEditsStudio</figcaption>
      </figure>
      <div class="about-story prose">
        ${eyebrow("How I got here")}
        <h2>I started with creativity, digital tools and a question: how can technology make work easier?</h2>
        <p>I first explored graphic design and digital solutions. Over time, I became more interested in the work behind the scenes: repetitive tasks, information management, customer communication and processes that depend on manual effort.</p>
        <p>Learning n8n and AI automation showed me that digital tools could do more than create things people see. They could connect the steps that help a business operate.</p>
        <p>That led me to build practical examples involving AI assistants, WhatsApp and Telegram, content workflows, lead management and operations. What keeps me interested is understanding a problem and turning it into a working system.</p>
        <p>Today, I want to work with businesses, agencies and teams that have a process worth understanding—not automate for automation’s sake.</p>
        <div class="about-signoff"><strong>Daniel Frederick</strong><span>AI Automation Builder</span></div>
      </div>
    </section>
    <section class="about-principles">
      <div>${eyebrow("How I work")}<h2>Useful before impressive.</h2></div>
      <ul><li>Understand what people do before choosing tools.</li><li>Make information flow visible and explainable.</li><li>Keep a person involved where a decision needs review.</li><li>Test and refine the system to fit the real process.</li></ul>
    </section>
    <section class="section-cta">
      <div>${eyebrow("Let's start with your process")}<h2>What would you like to make easier?</h2><p>You do not need to arrive with the technical answer.</p></div>
      ${linkButton("Start a project conversation", "../contact/")}
    </section>`;
}

function contactPage() {
  return `
    <section class="page-hero paper-hero">
      ${eyebrow("Bring me a problem")}
      <h1>Start with what happens today.</h1>
      <p>You do not need to understand AI, n8n or APIs before getting in touch. Tell me what is difficult and what you would like to happen instead.</p>
      <p class="response-note">I personally review each enquiry and aim to respond within 1–2 business days. No pressure or automated sales pitch.</p>
    </section>
    <section class="brief-builder">
      <div class="brief-intro">
        ${eyebrow("A guided project note")}
        <h2>Describe the process in your own words.</h2>
        <p>This form builds a draft process map in your browser. It does not use AI, send data to a server or store your answers. You choose whether to open an email or WhatsApp draft.</p>
      </div>
      <form id="brief-form">
        <label>Your name <span>(optional)</span><input name="name" autocomplete="name" maxlength="100" placeholder="How should I address you?"></label>
        <label>What does your business do? <span>(optional)</span><input name="business" maxlength="160" placeholder="A short description is enough"></label>
        <label>What usually starts this process? <textarea name="trigger" rows="2" maxlength="500" placeholder="For example: a customer enquiry arrives"></textarea></label>
        <label>Who touches the work today? <textarea name="people" rows="2" maxlength="500" placeholder="People, teams or roles involved"></textarea></label>
        <label>Where does the information go? <textarea name="information" rows="2" maxlength="500" placeholder="Apps, documents, spreadsheets or inboxes"></textarea></label>
        <label>What slows it down or gets repeated? <textarea name="bottleneck" rows="3" maxlength="700" placeholder="Describe the part that is difficult"></textarea></label>
        <label>Which tools are already involved? <textarea name="tools" rows="2" maxlength="500" placeholder="Optional"></textarea></label>
        <label>What would you like to happen instead? <textarea name="desired" rows="3" maxlength="700" placeholder="A practical change is enough"></textarea></label>
        <label class="consent-label"><input type="checkbox" name="sensitive" value="yes"> I have not included passwords, payment information or confidential customer data.</label>
        <button class="button button-dark" type="submit">Build my draft process map</button>
      </form>
      <section class="brief-result" id="brief-result" hidden aria-live="polite">
        <div>${eyebrow("Your draft / made from your answers")}<h2 id="brief-result-title">A first process map</h2><p>This is a simple summary of the details you entered—not AI analysis or a recommendation.</p></div>
        <ol class="draft-map" id="draft-map"></ol>
        <div class="draft-actions">
          <a class="button button-dark" id="email-draft" href="mailto:${profile.email}">Open email draft ↗</a>
          <a class="button button-outline" id="whatsapp-draft" href="${profile.whatsapp}" target="_blank" rel="noopener noreferrer">Open WhatsApp draft ↗</a>
        </div>
      </section>
    </section>
    <section class="contact-details">
      <div>${eyebrow("Direct contact")}<h2>Prefer a simple message?</h2><p>Send a note about the process. We can work out the next step from there.</p></div>
      <div class="contact-links">
        <a href="mailto:${profile.email}"><span>Email</span><strong>${profile.email}</strong><span aria-hidden="true">↗</span></a>
        <a href="${profile.whatsapp}?text=${encodeURIComponent("Hi Daniel, I’d like to talk about a business process.")}" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>Message Daniel</strong><span aria-hidden="true">↗</span></a>
        <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><strong>Daniel Frederick</strong><span aria-hidden="true">↗</span></a>
        <a href="${profile.x}" target="_blank" rel="noopener noreferrer"><span>X</span><strong>@ChibuezeCh75229</strong><span aria-hidden="true">↗</span></a>
      </div>
    </section>`;
}

function homePage() {
  const featured = [projects[0], projects[7], projects[6], projects[2]];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "name": profile.name,
        "jobTitle": "AI Automation Builder",
        "email": `mailto:${profile.email}`,
        "sameAs": [profile.linkedin, profile.x]
      },
      {
        "@type": "ProfessionalService",
        "name": "Daniel Frederick — AI Automation",
        "founder": { "@type": "Person", "name": profile.name },
        "email": `mailto:${profile.email}`,
        "areaServed": "Worldwide",
        "description": "Practical AI agents, workflow automation and digital solutions designed around business processes."
      }
    ]
  };
  return shell({
    title: "AI Automation Builder | Daniel Frederick",
    description: "Daniel Frederick builds practical AI agents, n8n workflows and digital solutions around the way businesses actually work.",
    current: "",
    structuredData: schema,
    body: `
      <section class="hero">
        <div class="hero-copy">
          ${eyebrow("Daniel Frederick / AI automation builder")}
          <h1>I build automation around the way your business actually works.</h1>
          <p class="hero-lede">AI agents, n8n workflows and digital solutions shaped by the real process—not by a tool looking for a problem.</p>
          <div class="hero-actions">${linkButton("Start a project conversation", "contact/")}<a class="quiet-link" href="work/">Explore the systems <span aria-hidden="true">↓</span></a></div>
          <p class="hero-availability"><span class="availability-dot" aria-hidden="true"></span> Open to projects and collaborations</p>
        </div>
        <figure class="hero-portrait">
          <img src="assets/daniel-frederick-portrait.webp" alt="Daniel Frederick, AI automation builder" width="864" height="1152" fetchpriority="high">
          <figcaption>Daniel Frederick <span>·</span> DannyEditsStudio</figcaption>
        </figure>
        <div class="hero-flow" aria-label="Illustrative process: a message moves toward an action with a human review point">
          <svg viewBox="0 0 760 104" role="img" aria-labelledby="hero-flow-title">
            <title id="hero-flow-title">Illustrative message-to-action flow with a human checkpoint</title>
            <path class="flow-path" d="M22 52 H245 C284 52 284 24 323 24 H505 C545 24 545 78 585 78 H738"></path>
            <circle class="flow-point" cx="22" cy="52" r="7"></circle>
            <circle class="flow-point" cx="323" cy="24" r="7"></circle>
            <circle class="human-point" cx="585" cy="78" r="9"></circle>
          </svg>
          <div><span>Message</span><span>Useful information</span><span>Human check</span><span>Action</span></div>
          <small>Illustrative flow · not a live integration</small>
        </div>
      </section>
      <section class="statement-section">
        <div>${eyebrow("The work is about the process")}</div>
        <p>I look at how work happens today, where information gets stuck, and what a practical system could take off someone’s hands.</p>
      </section>
      <section class="selected-section">
        <div class="section-heading">
          <div>${eyebrow("Selected systems / 01—09")}<h2>Examples of how I think and build.</h2></div>
          <a class="text-link" href="work/">View all nine systems <span aria-hidden="true">↗</span></a>
        </div>
        <div class="featured-projects">${featured.map((project, index) => projectRow(project, 0, { showImage: index === 0, featured: index === 0 })).join("")}</div>
      </section>
      <section class="process-preview">
        <div>${eyebrow("How I approach a problem")}<h2>Understand first.<br>Automate with purpose.</h2><p>Ten practical steps, from learning the business to testing and refining a solution.</p>${linkButton("Explore my process", "process/", "button button-light")}</div>
        <div class="process-line-list"><ol>${processSteps.map(([title], index) => `<li><span>${String(index + 1).padStart(2, "0")}</span>${esc(title)}</li>`).join("")}</ol></div>
      </section>
      <section class="lab-preview">
        <div class="lab-preview-copy">
          ${eyebrow("Automation Lab / simulations")}
          <h2>See how information moves.</h2>
          <p>Step through sample scenarios based on real workflows. Every walkthrough is labeled as a simulation; no live integration is implied.</p>
          ${linkButton("Enter the Automation Lab", "lab/")}
        </div>
        <div class="lab-preview-map" aria-hidden="true"><span>Question</span><i></i><span>Search</span><i></i><span>Answer</span><b>Human context</b></div>
      </section>
      <section class="testimonial-section">
        <div>${eyebrow("A note from a client")}</div>
        <blockquote>“Danny your work is the best I have seen so far.”</blockquote>
        <p class="testimonial-attribution">Bubeshub client</p>
      </section>
      <section class="trust-section">
        <div>${eyebrow("A thoughtful approach")}<h2>Useful systems keep people in the picture.</h2></div>
        <div class="trust-copy"><p>AI can help move information and prepare work, but business owners should understand what a system does, what it uses and where a person can review or step in.</p><p>My first step is to understand the process. Then we can decide whether automation is a sensible fit.</p></div>
      </section>
      <section class="section-cta">
        <div>${eyebrow("Bring me a problem")}<h2>You don’t need the technical answer yet.</h2><p>Tell me what happens in your business and what you wish were easier.</p></div>
        ${linkButton("Start a project conversation", "contact/")}
      </section>`
  });
}

function workIndex() {
  return shell({
    title: "Selected Systems",
    description: "Explore nine AI automation and digital solution projects by Daniel Frederick, with clear status and business-friendly explanations.",
    depth: 1,
    current: "work",
    body: workPage()
  });
}

function processIndex() {
  return shell({
    title: "Process",
    description: "Daniel Frederick's ten-step approach to understanding business processes and building practical automation.",
    depth: 1,
    current: "process",
    body: processPage()
  });
}

function labIndex() {
  return shell({
    title: "Automation Lab",
    description: "Step through illustrative automation simulations based on Daniel Frederick's real workflow projects.",
    depth: 1,
    current: "lab",
    body: labPage()
  });
}

function designIndex() {
  return shell({
    title: "Design Work",
    description: "Graphic design is a secondary part of Daniel Frederick's practice. Client materials are shown only with permission.",
    depth: 1,
    body: designPage()
  });
}

function aboutIndex() {
  return shell({
    title: "About Daniel Frederick",
    description: "Meet Daniel Frederick, an AI automation builder who starts with business processes and builds practical systems.",
    depth: 1,
    current: "about",
    body: aboutPage()
  });
}

function contactIndex() {
  return shell({
    title: "Start a Project Conversation",
    description: "Describe a business process to Daniel Frederick. Build a draft process map and choose an email or WhatsApp handoff.",
    depth: 1,
    body: contactPage()
  });
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(join(root, "public"), output, { recursive: true });

const pages = [
  ["index.html", homePage()],
  ["work/index.html", workIndex()],
  ["process/index.html", processIndex()],
  ["lab/index.html", labIndex()],
  ["design/index.html", designIndex()],
  ["about/index.html", aboutIndex()],
  ["contact/index.html", contactIndex()]
];

for (const project of projects) {
  const depth = 2;
  pages.push([
    `work/${project.slug}/index.html`,
    shell({
      title: project.title,
      description: project.summary,
      depth,
      current: "work",
      body: projectPage(project)
    })
  ]);
}

for (const [file, html] of pages) {
  const destination = join(output, file);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, html);
}

const siteUrl = (process.env.SITE_URL ?? "").replace(/\/+$/, "");
if (siteUrl) {
  const locs = pages.map(([file]) => {
    const urlPath = file === "index.html" ? "/" : `/${file.replace(/index\.html$/, "")}`;
    return `  <url><loc>${siteUrl}${urlPath}</loc></url>`;
  }).join("\n");
  await writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs}\n</urlset>\n`);
}

console.log(`Built ${pages.length} pages into dist/.`);
