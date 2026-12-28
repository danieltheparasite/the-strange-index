# THE STRANGE INDEX

### An archive of things humanity has tried to understand.

**The Strange Index** is an interactive research-discovery platform that turns the overwhelming world of academic publications into an accessible, navigable archive of ideas.

It continuously retrieves publicly available research, organizes it across disciplines, identifies emerging areas of interest, and uses AI to make complex research easier to understand.

Rather than searching through endless papers and manually deciding what deserves attention, The Strange Index gives you a way to explore the scientific and intellectual landscape, discover connections, and follow developments that might shape the future.

**Explore the unknown. Understand the present. Find what comes next.**

<p align="center">

[**EXPLORE THE STRANGE INDEX →**](https://the-strange-index.vercel.app/)

</p>

---

## The Core Idea

The world produces an enormous amount of research every day. Important discoveries, unconventional ideas, and potentially transformative technologies are buried among thousands of publications.

The Strange Index is designed to make that information easier to discover.

It brings together three central ideas:

- **Discovery:** Find research across disciplines, from artificial intelligence and quantum computing to philosophy, neuroscience, economics, and history.
- **Understanding:** Use AI-generated explanations to break down academic abstracts into accessible insights without losing sight of the original research.
- **Direction:** Identify emerging signals, follow research momentum, and explore work that could have significant future implications.

The goal isn't simply to summarize papers. It's to help build a broader understanding of where human knowledge is heading.

---

## Explore the Index

### 1. The Research Cabinet

<image-placeholder></image-placeholder>

The Strange Index is built around an interactive 3D research cabinet.

Instead of presenting research as another conventional search-engine interface, the cabinet acts as a physical representation of the knowledge archive.

- Explore major intellectual divisions.
- Open individual research categories.
- Navigate between disciplines through an interactive 3D environment.
- Browse research collections through a visual filing system.

The cabinet is powered by Three.js, with procedural materials, lighting, shadows, and interactive geometry.

### 2. The Web Map

Explore the relationships between major fields of knowledge through an interconnected visual map.

The index is divided into three primary divisions:

| Division | Areas of exploration |
|---|---|
| **Humanities** | Philosophy, Psychology, History, Literature, Sociology, Political Science, Linguistics |
| **Sciences** | Computer Science, Artificial Intelligence, Machine Learning, Robotics, Mathematics, Physics, Biology, Neuroscience, Biotechnology, Quantum Computing, Engineering, Astronomy, Medicine, Cybersecurity, Emerging Technologies |
| **Economics** | Economics, Finance, Game Theory, Business, Markets, Economic History |

The Web Map makes it possible to navigate the archive by discipline and discover research beyond your usual areas of interest.

### 3. Research Discovery and Search

Search across research using a topic, method, or question.

The platform retrieves relevant publications and organizes them into meaningful categories.

Research can be explored through:

- Trending research.
- Individual academic disciplines.
- Topic-specific collections.
- Search results.
- Individual research dossiers.

You can also filter publications by recency, including the past 30 days, 90 days, or year.

### 4. Breakthrough Watch

Not all research has the same potential significance.

Breakthrough Watch highlights publications using an AI-generated estimate of breakthrough potential, derived from their abstracts.

The platform also organizes research into different discovery signals:

| Category | What it highlights |
|---|---|
| **Breakthrough Watch** | Research ranked by estimated breakthrough potential. |
| **Trending / Popular** | Research with substantial citation activity. |
| **Emerging Signals** | Research showing promising momentum despite relatively few citations. |
| **Latest Publications** | Recently published research. |

Additional sorting options include:

- Newest first.
- Most cited.
- Fastest rising.
- Breakthrough potential.

These indicators are discovery aids, not guarantees of scientific importance or future impact.

### 5. AI Research Briefings

Academic papers can be difficult to understand without familiarity with their terminology, methodology, and underlying concepts.

The Strange Index integrates Google Gemini to generate structured explanations from research abstracts.

Each briefing is organized into several levels:

| Section | Purpose |
|---|---|
| **Quick Read** | A concise overview of the research. |
| **In Simple Words** | An accessible explanation for readers unfamiliar with the subject. |
| **The Problem** | What the research is attempting to solve. |
| **Method and Findings** | How the research was conducted and what it discovered. |
| **Why It Matters** | The potential significance of the findings. |
| **Possible Uses** | Potential practical applications. |
| **Limits** | Limitations and considerations. |

The briefing system is designed to make research approachable without requiring readers to immediately understand the entire academic paper.

**Important:** AI-generated explanations are based on abstracts only. They are not substitutes for reading the full publication or independently verifying its findings.

### 6. Research Dossiers

Every publication has an individual dossier containing:

- Paper title.
- Authors.
- Publication date.
- Publication source.
- Research category.
- Citation information, where available.
- Original abstract.
- Related research.
- AI-generated briefing.

Original publication links are provided so readers can continue to the underlying research.

Preprints are identified separately from peer-reviewed publications.

### 7. Personal Reading List

Build your own research archive without needing an account.

You can:

- Save interesting publications.
- Search through saved papers.
- Organize papers into custom collections.
- Mark publications as read.
- Revisit recently opened research.

Your reading list and recent reading history are stored locally in your browser.

---

## Research Sources and Methodology

The Strange Index uses publicly available research metadata from [OpenAlex](https://openalex.org/).

The platform uses this information to retrieve and organize publications across its indexed disciplines.

### Research Signals

The discovery system uses several indicators:

- **Publication date:** Helps identify recent developments.
- **Citation count:** Provides a measure of existing academic attention.
- **Citation momentum:** Calculated as citations per month since publication.
- **Breakthrough potential:** An AI-generated estimate based on the research abstract.

The emerging-signals section highlights papers with relatively high estimated potential and fewer citations, helping surface work that may not yet have attracted substantial attention.

### Important Methodological Considerations

The Strange Index is a discovery tool, not a scientific peer-review system.

- Citation counts do not necessarily indicate research quality.
- Emerging research may have insufficient citation history.
- Breakthrough potential is an AI estimate, not an objective measurement.
- AI summaries may omit important details found in the full paper.
- Research listings are keyword-based samples, not exhaustive surveys of every publication in a discipline.

Always consult the original research before drawing conclusions.

---

## Design Philosophy

The visual identity of The Strange Index draws inspiration from archival research facilities, scientific instrumentation, old filing systems, and experimental scientific imagery.

The interface deliberately avoids the appearance of a conventional academic database.

**Visual language:**
- Monospaced typography using Courier Prime.
- Archival cream, manila, sage, deep teal, and red.
- Research-inspired textures and scanned scientific imagery.
- Interactive 3D cabinet and physical filing metaphors.
- Connected knowledge maps and visual navigation.
- Minimalist research dossiers.

**Technology and rendering:**
- Three.js for the interactive 3D cabinet.
- WebGL rendering.
- Procedural surface textures.
- Directional lighting and shadow mapping.
- Interactive object selection and camera movement.
- Responsive layouts for desktop and mobile.
- Reduced-motion accessibility support.

The intention is to make exploring knowledge feel like investigating an actual archive.

---

## Technology Stack

| Technology | Role |
|---|---|
| HTML5 | Application structure |
| CSS3 | Interface styling and responsive layouts |
| JavaScript (ES Modules) | Application logic and interactions |
| Three.js | Interactive 3D research cabinet |
| WebGL | Real-time 3D rendering |
| Google Gemini | AI-generated research explanations |
| OpenAlex | Research metadata and publication discovery |
| Browser LocalStorage | Reading lists and local reading history |
| Vercel | Application deployment |

The application uses lightweight browser-native technologies alongside external research and AI services.

---

## Project Structure

```text
the-strange-index/
│
├── api/
│   ├── papers                 # Research discovery API
│   └── summary                # Research dossier and AI summaries
│
├── scan/
│   └──                          # Scientific imagery and visual assets
│
├── cabinet.js                 # Three.js interactive cabinet
│
├── index.html                 # Main application and interface
│
├── LICENSE                    # MIT License
│
└── README.md                  # Project documentation
```

---

## Running the Project

### Requirements

- A modern web browser.
- Internet connection for research retrieval and external services.
- A local web server for running the application.

### Clone the Repository

```bash
git clone https://github.com/danieltheparasite/the-strange-index.git

cd the-strange-index
```

### Run Locally

Serve the project directory using a local static server.

For example, with Python:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

The research API routes are part of the deployed application, so local development may require configuring the API environment and running the project with its compatible serverless runtime.

### Live Application

The deployed version is available at:

https://the-strange-index.vercel.app/

---

## Open Source

The Strange Index is released under the **MIT License**.

You are free to use, modify, and distribute the project in accordance with the license.

See [LICENSE](LICENSE) for details.

---

## The Bigger Picture

The Strange Index is built around a simple belief:

**The next big idea might already exist in a research paper that almost nobody has read.**

As the volume of human knowledge continues to expand, the ability to discover, understand, and connect ideas becomes increasingly important.

The Strange Index is an attempt to build a personal window into that expanding frontier.

Not just a place to read about what humanity knows, but a place to investigate what humanity might discover next.

---

<p align="center">

# THE STRANGE INDEX

*An archive of things humanity has tried to understand.*

**Explore. Investigate. Connect the dots.**

[Open the Index](https://the-strange-index.vercel.app/) · [View Source Code](https://github.com/danieltheparasite/the-strange-index)

</p>
