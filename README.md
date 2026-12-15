# My Online Coaching & Physiotherapy Education Business

This repository is the control centre for my online fitness coaching and physiotherapy education business. It holds my **website**, my **content plans**, my **message templates**, and my **free automated tasks**.

> **Read this first:** this repository is PUBLIC (GitHub Free only hosts websites from public repositories). Anything saved here can be seen by anyone in the world. See "Safety Rules" below.

---

## Safety Rules (never break these)

1. **Never** save patient or client medical records, health information, names, phone numbers, emails or photos in this repository.
2. Real client and lead details live **only** in Google Sheets / Google Forms / WhatsApp Business (private to me).
3. Nothing here diagnoses or recommends treatment. All clinical decisions are made by me, a qualified professional.
4. **Nothing is published and no client message is sent without my approval.** Automations only prepare drafts and reminders for me.
5. Reports saved here contain **totals only** (for example "12 enquiries"), never individual people.
6. Everything used is free. No paid tools, APIs or subscriptions.

---

## What Is In This Repository

| Folder / File | What it is for | Built in step |
|---|---|---|
| `README.md` | This guide | 1 |
| `docs/` | The website (GitHub Pages serves this folder) | 1-2 |
| `content-calendar/` | Posting plan for Instagram, TikTok, LinkedIn, WhatsApp | 3 |
| `leads/` | Enquiry workflow instructions (no real lead data) | 4 |
| `templates/whatsapp/` | Ready-to-copy WhatsApp replies | 5 |
| `templates/onboarding/` | Client onboarding templates | 6 |
| `tracking/` | How my performance tracking works | 7 |
| `.github/workflows/` | Free scheduled tasks (GitHub Actions) | 8 |
| `reports/` | Weekly report (totals only) | 9 |
| `guides/` | Beginner step-by-step guides | 10 |

### The website folder is called `docs`

GitHub Pages (free) can only publish from the repository root or a folder named `docs`. So the website lives in `docs/`. My written guides live in `guides/` to avoid confusion.

```
my-business/
├── README.md
├── .gitignore
├── docs/                      <- THE WEBSITE
│   ├── index.html             Home page
│   ├── about.html             About me and my qualifications
│   ├── services.html          Coaching and physiotherapy education offers
│   ├── education.html         Free educational content and resources
│   ├── contact.html           Enquiry page (links to my Google Form)
│   ├── privacy.html           Privacy policy and disclaimer
│   ├── css/style.css          Colours, fonts, layout
│   ├── js/main.js             Small interactive features (mobile menu)
│   └── images/                Logo and photos (my own, no client photos)
├── content-calendar/
├── leads/
├── templates/
│   ├── whatsapp/
│   └── onboarding/
├── tracking/
├── reports/
├── guides/
└── .github/
    └── workflows/
```

---

## How The Whole System Fits Together

```
Instagram / TikTok / LinkedIn  -->  Website or WhatsApp link
                                         |
                                  Google Form (enquiry)
                                         |
                                  Google Sheet (private)
                                         |
              Me: review, reply with a template, approve every message
                                         |
                              Onboarding (Google Form + Drive)
                                         |
                    Weekly totals --> GitHub Actions --> report in reports/
```

Everything that touches real people stays in Google tools. GitHub only holds the website, templates and anonymous totals.

---

## Build Plan (one step at a time)

- [x] **Step 1** - README and website structure (this step)
- [ ] **Step 2** - Website pages (HTML, CSS, JavaScript) and publishing on GitHub Pages
- [ ] **Step 3** - Content calendar for four platforms
- [ ] **Step 4** - Lead-generation and enquiry workflow
- [ ] **Step 5** - WhatsApp enquiry response templates
- [ ] **Step 6** - Client onboarding templates
- [ ] **Step 7** - Business performance tracking system
- [ ] **Step 8** - GitHub Actions workflows
- [ ] **Step 9** - Weekly business report
- [ ] **Step 10** - Beginner documentation

I confirm each step before moving to the next.

---

## Tools I Use (all free)

GitHub Free, Claude Free, Instagram, TikTok, LinkedIn, WhatsApp Business, Google Forms, Google Sheets, Google Drive.

## Approval Rule

Automations may: create drafts, remind me, and count totals.
Automations may **not**: post to social media, message clients, or make clinical suggestions. I do those by hand after reviewing.

## Placeholders To Replace Later

Throughout the files, text in `[SQUARE BRACKETS]` is something I must replace with my own details, for example `[YOUR NAME]` or `[YOUR BUSINESS NAME]`.
