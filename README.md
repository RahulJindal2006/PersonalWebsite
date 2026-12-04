# Rahul Jindal: personal website

My portfolio. It shows what I've built, opens each project with its live site running inside the page, and has an AI you can ask about my work.

**Live site:** https://rahul-jindal.vercel.app

![The top of the site: my name, the line "I build the product, then make the case for it", and three results](docs/home.jpg)

## What is on it

- **Work.** Eight projects in a gallery you scroll through. Opening one shows its live site inside the page, beside what it is, what it is built with and its numbers.
- **Ask my AI.** A chat that answers as me, from my résumé and project notes. It runs on Claude through a small server function. If that cannot be reached, it answers from the notes the page already carries.
- **Experience.** Work, leadership, case competition results, certifications and education.
- **A command palette.** Press ⌘K, or Ctrl+K, to jump to any section, project or certificate.
- **A visit counter.** One total. Nothing about the visitor is stored.
- **My résumé**, one click away on every screen.

| The work gallery | A project, with its live site inside |
|---|---|
| ![Two project cards in the gallery, standing on a dark floor](docs/work.jpg) | ![The Project Park Gallery window: the live park on the left, its facts on the right](docs/project-window.jpg) |

| Ask my AI | Experience |
|---|---|
| ![The chat answering a question about my time at telMAX](docs/ask.jpg) | ![The experience section, starting with Scotiabank and telMAX](docs/experience.jpg) |

In the chat picture the AI is offline, so the answer comes from the page's own notes.

<img src="docs/phone.jpg" alt="The top of the site on a phone" width="280">

## The projects

| Project | What it is | Live | Source |
|---|---|---|---|
| Optima | AI hiring platform | [optimajobs.vercel.app](https://optimajobs.vercel.app/) | [optima](https://github.com/RahulJindal2006/optima) |
| Property Intelligence | Plain English to SQL for real estate data | [intelligentproperty.vercel.app](https://intelligentproperty.vercel.app/) | [Property-Intelligence](https://github.com/RahulJindal2006/Property-Intelligence) |
| The 3D rooms | A portfolio to look around | [3dimensional-rooms.vercel.app](https://3dimensional-rooms.vercel.app/) | [rahuls-portfolio](https://github.com/RahulJindal2006/rahuls-portfolio) |
| Project Park Gallery | A park you walk through | [project-park-gallery.vercel.app](https://project-park-gallery.vercel.app/) | [Project-Park-Gallery](https://github.com/RahulJindal2006/Project-Park-Gallery) |
| telMAX concept redesign | Concept redesign | [telmaxfuture.vercel.app](https://telmaxfuture.vercel.app/) | [telMAX](https://github.com/RahulJindal2006/telMAX) |
| Weather Dashboard | Full-stack weather app | [weather-rahul-jindal.vercel.app](https://weather-rahul-jindal.vercel.app/) | [PCAccelerator_WeatherAPP](https://github.com/RahulJindal2006/PCAccelerator_WeatherAPP) |
| Sudoku solver | Algorithms | [sudokusolver-rahul.vercel.app](https://sudokusolver-rahul.vercel.app/) | [SudokuSolver](https://github.com/RahulJindal2006/SudokuSolver) |
| Connect 4 | Game AI | [connect4-rahul.vercel.app](https://connect4-rahul.vercel.app/) | [Connect4](https://github.com/RahulJindal2006/Connect4) |

## How it is built

- **One HTML file.** `index.html` holds the page, its styles and its script. There is no framework, no build step and nothing to install.
- **One source of content.** Everything the page says about me sits in one object near the top of the script, `DATA`. The gallery, the project windows, the command palette and the AI's notes are all made from it.
- **Two server functions**, in `api/`, which run on Vercel's edge:
  - `chat.js` sends a question to Claude with my notes and streams the answer back. The API key stays on the server.
  - `visits.js` adds one to a counter in a small Redis store and returns the total.
- **Type.** Archivo, a variable font, from Google Fonts.
- **Hosting.** Vercel.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole page |
| `api/chat.js`, `api/visits.js` | The two server functions |
| `vercel.json` | Two security headers |
| `optima-1200.jpg` and the other `-1200` pictures | One picture for each project. `site-1200.jpg` is the picture shown when the site's address is shared |
| `rahul-wave-rest.webp`, `wave/` | The photo at the top, and the frames of its wave |
| `logos/`, `cert-aws.webp`, `cert-azure.webp` | Logos and my two certificates |
| `Rahul_Jindal_Resume.pdf` | My résumé |
| `docs/` | The pictures in this README |

## Running it

Open `index.html` in a browser. The page works as it is. Only the two server functions are missing, so the chat answers from its own notes and the counter does not show.

To put it on Vercel, import the repository as it is. There are no build settings. Then add these in the project's settings:

| Setting | What needs it |
|---|---|
| `ANTHROPIC_API_KEY` | The chat |
| `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` | The counter. Connecting "Upstash for Redis" to the project sets both |

## About me

I'm in the third year of a double degree in computer science and business at Wilfrid Laurier University. I was a product manager intern at telMAX in 2026, and I join Scotiabank's Global Wealth Management team in January 2027 as a business risk management intern.

- [The site](https://rahul-jindal.vercel.app)
- [LinkedIn](https://www.linkedin.com/in/rahuljindal-cs/)
