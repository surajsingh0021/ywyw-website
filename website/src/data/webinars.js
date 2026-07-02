/*
  Mock webinar data — front-end prototype only. All free (the lead magnet).
  No invented attendance stats. Hosts are placeholder educators.
*/
export const TOPICS = [
  { id: "all", label: "All topics" },
  { id: "wills", label: "Wills 101" },
  { id: "trusts", label: "Trust basics" },
  { id: "guardianship", label: "Guardianship" },
  { id: "probate", label: "Avoiding probate" },
  { id: "family", label: "Family conversations" },
];

export const LANGUAGES = [
  { id: "all", label: "All languages" },
  { id: "en", label: "English" },
  { id: "es", label: "Spanish" },
];

export const DATE_RANGES = [
  { id: "all", label: "Any time" },
  { id: "week", label: "This week" },
  { id: "month", label: "This month" },
];

export const webinars = [
  {
    id: "w1",
    title: "Wills 101: what a will does, in plain English",
    topic: "wills",
    topicLabel: "Wills 101",
    host: "Maya R., estate-planning educator",
    date: "Tue, Jul 8, 2026",
    time: "6:00 PM ET",
    durationMin: 45,
    language: "en",
    languageLabel: "English",
    seatsNote: "Open seats",
    range: "week",
    blurb:
      "A calm walk-through of what a will is, what it covers, and the words you'll hear — so nothing feels like a foreign language.",
  },
  {
    id: "w2",
    title: "Wills vs. trusts: how families tell them apart",
    topic: "trusts",
    topicLabel: "Trust basics",
    host: "Daniel K., estate-planning educator",
    date: "Thu, Jul 10, 2026",
    time: "12:00 PM ET",
    durationMin: 45,
    language: "en",
    languageLabel: "English",
    seatsNote: "Open seats",
    range: "week",
    blurb:
      "We explain the difference between a will and a trust in everyday terms. Educational only — we won't tell you which to choose.",
  },
  {
    id: "w3",
    title: "Guardianship: who raises your kids if you can't",
    topic: "guardianship",
    topicLabel: "Guardianship",
    host: "Priya S., family educator",
    date: "Mon, Jul 14, 2026",
    time: "7:00 PM ET",
    durationMin: 45,
    language: "en",
    languageLabel: "English",
    seatsNote: "Open seats",
    range: "month",
    blurb:
      "For new parents: how guardianship works, what to think through, and how to put your wishes in writing — without the worry.",
  },
  {
    id: "w4",
    title: "Cómo planear su testamento, paso a paso",
    topic: "wills",
    topicLabel: "Wills 101",
    host: "Lucía M., educadora",
    date: "Wed, Jul 16, 2026",
    time: "6:30 PM ET",
    durationMin: 45,
    language: "es",
    languageLabel: "Spanish",
    seatsNote: "Open seats",
    range: "month",
    blurb:
      "Un seminario tranquilo, en español claro: qué es un testamento y cómo empezar. Solo educación — nunca consejo personal.",
  },
  {
    id: "w5",
    title: "Avoiding probate: what it is and why families ask",
    topic: "probate",
    topicLabel: "Avoiding probate",
    host: "Daniel K., estate-planning educator",
    date: "Fri, Jul 18, 2026",
    time: "1:00 PM ET",
    durationMin: 45,
    language: "en",
    languageLabel: "English",
    seatsNote: "Filling up",
    range: "month",
    blurb:
      "Probate explained plainly: what the word means, what the process looks like, and the questions worth bringing to a webinar.",
  },
  {
    id: "w6",
    title: "The family conversation: talking about a plan together",
    topic: "family",
    topicLabel: "Family conversations",
    host: "Maya R., estate-planning educator",
    date: "Tue, Jul 22, 2026",
    time: "6:00 PM ET",
    durationMin: 45,
    language: "en",
    languageLabel: "English",
    seatsNote: "Open seats",
    range: "month",
    blurb:
      "How to bring up estate planning with the people you love — warmly, without making it heavy. Practical phrases included.",
  },
  {
    id: "w7",
    title: "Trust basics: the words behind the document",
    topic: "trusts",
    topicLabel: "Trust basics",
    host: "Priya S., family educator",
    date: "Thu, Jul 24, 2026",
    time: "12:30 PM ET",
    durationMin: 45,
    language: "en",
    languageLabel: "English",
    seatsNote: "Open seats",
    range: "month",
    blurb:
      "Trustee, beneficiary, grantor — we translate the vocabulary so a trust stops sounding like legalese.",
  },
  {
    id: "w8",
    title: "Estate planning for pre-retirees: passing things on cleanly",
    topic: "wills",
    topicLabel: "Wills 101",
    host: "Daniel K., estate-planning educator",
    date: "Mon, Jul 28, 2026",
    time: "5:30 PM ET",
    durationMin: 45,
    language: "en",
    languageLabel: "English",
    seatsNote: "Open seats",
    range: "month",
    blurb:
      "For families near or in retirement: a calm overview of the pieces of an estate plan and how they fit together.",
  },
];
