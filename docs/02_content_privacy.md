# Content, privacy and ethics

Review date: 2026-12-05; texts reviewed by the owner on 2026-12-06. Owner of all personal content: Naimankhan Aibar.
Every claim on the site is provided by the owner and checked by him before release.

## Content inventory (kk, ru, en)

Status values: `planned` (text not written yet), `draft` (written, not reviewed), `reviewed` (checked by the owner).
On 2026-12-06 the owner, a native Kazakh and Russian speaker, read all three language versions on the running site;
his corrections (school name, OOP and algorithms descriptions) were applied in commit `8acf84a`.
Russian is the default language and is written first; English and Kazakh follow the same structure and terms.

| ID | Section (`data-section`) | Item | Source | Owner | RU | EN | KK |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C-01 | all | Page title, meta description, navigation labels, language buttons | Written by owner with AI help | Owner | reviewed | reviewed | reviewed |
| C-02 | intro | Name, positioning line, availability status, short introduction | Owner | Owner | reviewed | reviewed | reviewed |
| C-03 | projects | KeyFive WMS (team project; owner's part: authentication and security, staff onboarding, manager panel, payments) | Public repository `ainiddin/WMS`, owner's commits | Owner (his part); repository owner `ainiddin` | reviewed | reviewed | reviewed |
| C-04 | projects | deadline-bot (Go Telegram bot) | Public repository `a-naimankhan/deadline-bot` | Owner | reviewed | reviewed | reviewed |
| C-05 | projects | Food ordering microservices (Go, PostgreSQL, Redis, RabbitMQ) | Public repository `a-naimankhan/a-naimankhan-food-ordering-microservice` | Owner | reviewed | reviewed | reviewed |
| C-06 | projects | OptoMarket (team of three, B2B wholesale marketplace) | Public repository `a-naimankhan/Opto-market` | Owner and two teammates | reviewed | reviewed | reviewed |
| C-07 | projects | File management system (Go API, image-to-PDF worker pool) | Public repository `a-naimankhan/File-managment-system` | Owner | reviewed | reviewed | reviewed |
| C-08 | projects | Freelance website for a private client (built, deployed, revised, sold) | Owner's description only | Owner (work); client not named | reviewed | reviewed | reviewed |
| C-09 | projects | Grouped skills list (languages, frameworks, data, tools), all used in the projects above | Owner | Owner | reviewed | reviewed | reviewed |
| C-19 | projects | Curtain price calculator (Django REST service for a curtain shop website, traffic analytics for the owner); no link in v1.0 | Owner's description; repository not linked until its README is rewritten | Owner | reviewed | reviewed | reviewed |
| C-10 | activities | 105 LeetCode problems; CTF challenges on CyLab Academy (web exploitation) | Public LeetCode profile; owner | Owner | reviewed | reviewed | reviewed |
| C-11 | activities | Volleyball (school team, 5th place at a city inter-school tournament), boxing (about one year) | Owner | Owner | reviewed | reviewed | reviewed |
| C-12 | activities | 30-day summer challenge (daily video log, 8 am wake-up, study); reading; IT talks and meetups | Owner | Owner | reviewed | reviewed | reviewed |
| C-13 | education | KBTU, Information Systems, School of Information Technology and Engineering, 2024–2028 | Owner | Owner | reviewed | reviewed | reviewed |
| C-14 | education | Private School "Innoverse", Taldyqorgan, grade 11 (2023–2024), informatics profile | Owner | Owner | reviewed | reviewed | reviewed |
| C-15 | subjects | Completed subjects with one-line descriptions: Databases, Data Storage and Analysis, Computer Networks, Cybersecurity Essentials, Algorithms and Data Structures, Object-Oriented Programming, Principles of Programming 1 and 2, Soft Skills in English | Owner | Owner | reviewed | reviewed | reviewed |
| C-16 | plans | Now: backend internship, Go and system design; next: fullstack and systems analysis; later: engineering combined with business; self-study: CTF, Go, system design | Owner | Owner | reviewed | reviewed | reviewed |
| C-17 | contact | Links: Telegram `@Itachi0824`, LinkedIn `aibar-naimankhan`, GitHub `a-naimankhan`, LeetCode profile | Owner's public profiles | Owner | reviewed | reviewed | reviewed |
| C-18 | privacy | Short privacy statement | Owner | Owner | reviewed | reviewed | reviewed |

Images and external items:

| Item | Status |
| --- | --- |
| Photographs | None in v1.0 (decision: the typographic design does not need one, and no image rights need to be managed) |
| Icons and logos | None planned; links are text labels. Any icon added later is listed in [LICENSES.md](../LICENSES.md) with source, owner and license |
| Fonts | IBM Plex Sans and IBM Plex Mono, self-hosted; owner IBM Corp.; SIL Open Font License 1.1; listed in [LICENSES.md](../LICENSES.md) |
| Certificates and documents | None published |

## Public / private / omitted

| Personal detail | Classification | Where it appears / reason |
| --- | --- | --- |
| Full name (Aibar Naimankhan) | Public | Site, repository |
| City (Almaty, Kazakhstan) | Public | Site; city level only |
| University, major, school, years of study | Public | Site |
| Completed subjects | Public | Site, without grades |
| Projects in public repositories | Public | Site, with links (see Permissions) |
| GitHub, LinkedIn, Telegram username, LeetCode profile | Public | Site, contact section |
| Hobbies and activities listed above | Public | Site |
| Student ID | Public only where the course requires it | Repository name, `submission.json`, hosting subdomain; not shown in the page text |
| Email address | Private | Not on the site; commits use a GitHub no-reply address |
| Hosting, GitHub and other account credentials | Private | Never in the repository or its history |
| Phone number, home address, date of birth | Omitted | Not needed for the purpose of the site |
| ENT score, GPA and any grades | Omitted | Forbidden by the assignment |
| Documents and certificates (scans) | Omitted | Forbidden by the assignment |
| Photographs of the owner or other people | Omitted | Not used in v1.0 |
| Freelance client's name and website | Omitted | Client has not agreed to be named |
| Family invitation website (names, date, venue) | Omitted | Contains other people's private details; not mentioned with a link |
| Teammates' names | Omitted | Projects say "team of three" without names |
| Daily video log (Instagram archive) | Omitted | Mentioned as a fact; videos are not linked |

## Permissions

| Person | What is published | Permission |
| --- | --- | --- |
| Repository owner of KeyFive WMS (`ainiddin`) | Link to the public repository and a description of the owner's own part | Given (asked by message, 2026-12-05) |
| OptoMarket teammates | "Team of three" and a link to the public repository (its README lists their names) | Given (asked by message, 2026-12-05) |
| Freelance client | Nothing that identifies the client | Not needed |
| Family members | Nothing | Not needed |

Both permissions were confirmed by the owner on 2026-12-05. Names of the people are still not shown on the site.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | Example in this project | Likelihood | Mitigation |
| --- | --- | --- | --- |
| Oversharing | Public repository and website make any detail permanent, including in Git history | Medium | Classification table above; review of every commit before push; no email, phone or address anywhere |
| Copyright | Fonts, icons or photos taken from the web without a license | Low | No photos or logos; the only reused asset is IBM Plex under the SIL Open Font License 1.1, shipped with its licence text and listed in LICENSES.md |
| False claims | AI drafts tend to inflate ("expert", "led the team"); unverifiable tournament result | Medium | Owner checks every sentence; roles described by what he did, confirmed by commits; tournament result stated plainly without exaggeration |
| Bias in generated text | AI text may be generic, overly promotional, or culturally off in Kazakh and Russian translations | Medium | Owner rewrites in his own voice and reviews all three languages; no machine translation is published unreviewed |
| Account security | Leaked hosting or GitHub credentials let someone deface the site | Low | Unique passwords; sign-in confirmation codes sent to the owner's email on GitHub and InfinityFree (an authenticator app would be stronger and is the next step); no secrets in the repository; during this review a committed `.env` file was noticed in one of the owner's older repositories and reported to him |

## Contact method

Visitors contact the owner through channels recruiters and engineers already use:
Telegram (`@Itachi0824`), LinkedIn and GitHub, plus the public LeetCode profile.
No email address, phone number or contact form is published, so the site collects no personal data from visitors.

Privacy statement (English; Russian and Kazakh versions say the same). Updated on 2026-12-06 after testing the
deployed site showed that InfinityFree adds an anti-bot cookie `__test` that the site cannot switch off (test T-11):

> This site uses no analytics, trackers or forms and does not collect any data about you.
> Your language choice is saved only in your own browser. The free hosting (InfinityFree) sets one
> technical cookie (`__test`) to block bots; it holds no personal data. Links to other sites open their own pages,
> which have their own privacy rules.
