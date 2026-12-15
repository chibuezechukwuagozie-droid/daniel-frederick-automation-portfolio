# Daniel Frederick — AI Automation Portfolio

A documentation-first project for Daniel Frederick's professional portfolio. The site will present practical AI agents, n8n workflows and digital solutions in clear, business-friendly language, with honest evidence and project status.

**Current phase:** discovery and research. No website code is authorized until Gate 3 copy and design preview approval using the exact reply `APPROVED`.

## Project notes

- Daniel Frederick is the primary professional identity; DannyEditsStudio is the secondary studio brand.
- The portfolio is a separate project from the existing DannyEditsStudio site and repository.
- Pricing will not be published; visitors should start with a conversation.
- The planned host is Netlify; no custom domain has been selected.
- Research and creative direction are not approved yet. See [the research report](docs/research-report.md) for the current browsing limitation.

## Documentation

- [Persistent project instructions](CLAUDE.md)
- [Research report](docs/research-report.md)
- [Creative direction](docs/creative-direction.md)
- [Content facts and project statuses](docs/content-facts.md)
- [Asset checklist](docs/asset-checklist.md)
- [Decision log](docs/decisions.md)

## Implementation

The site is a dependency-free static build that produces 16 HTML pages:

- Home
- Work index
- Nine project case studies
- Process explorer
- Automation Lab
- Design
- About
- Contact / project brief

```sh
npm run build
npm run preview
```

The preview runs locally at `http://localhost:4173`. Deploy `dist/` to Netlify. No model API, secret or server-side webhook is required for the current build; the project brief creates pre-filled email and WhatsApp drafts in the visitor's chosen app.
