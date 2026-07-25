// Every string on the site lives here. Edit copy in this file, not in JSX.

// TODO: replace with the real booking link before launch.
export const BOOKING_URL = "https://cal.com/foundry-ai/intro";

export const site = {
  name: "Foundry AI",
  bookCta: "Book a call",
};

export const hero = {
  heading: "Outbound systems for teams that already have reps.",
  subheading:
    "We build the infrastructure underneath your reps — data, sequencing, routing, reporting — and run it with you, so a 10 to 20 rep team can stop guessing and start repeating.",
  secondaryCta: "See how it works",
};

export const problem = {
  heading: "Where the motion breaks.",
  items: [
    {
      index: "01",
      label: "Each rep builds alone",
      body: "Every rep has their own prospecting method and a spreadsheet nobody else can see. You are paying senior salespeople to do junior data work, and none of it compounds when they leave.",
    },
    {
      index: "02",
      label: "Nobody trusts the numbers",
      body: "The sequencer, the CRM, and the board deck each report a different figure for the same week. Ask what is working and you get an anecdote from whichever deal closed last.",
    },
    {
      index: "03",
      label: "Tools bought, never connected",
      body: "You already own the enrichment vendor, the sequencer, and the CRM. Nothing passes data to anything else, so the real work happens in the gaps, by hand, at the end of the day.",
    },
  ],
};

export const system = {
  heading: "One system, four parts.",
  intro:
    "We do not sell these separately. Better sequencing on top of bad data just sends bad email faster.",
  items: [
    {
      label: "Data and enrichment layer",
      body: "A defined account universe, enrichment that fills the specific fields your messaging depends on, and hygiene rules that keep records from rotting. Reps stop sourcing and start working a list they did not have to build.",
    },
    {
      label: "Sequencing and channel orchestration",
      body: "One set of sequences across email, phone, and LinkedIn, with explicit logic for who enters, when they exit, and what happens on a reply. Domains, inboxes, and daily volume are configured so deliverability holds as you add reps.",
    },
    {
      label: "CRM and routing",
      body: "Stages that match how you actually sell, ownership rules that assign accounts without a Slack thread, and required fields cut down to the few that change a decision. The CRM becomes the record, not the chore.",
    },
    {
      label: "Reporting that leadership actually reads",
      body: "A weekly view that answers three questions: what entered the funnel, what moved, and what stalled and why. It runs on the same data the reps work in, so the number in your board deck is the number in the CRM.",
    },
  ],
};

export const process = {
  heading: "How it works.",
  steps: [
    {
      index: "01",
      title: "Audit",
      duration: "Weeks 1–2",
      body: "We map your stack, data, and current motion end to end, then hand you a written diagnosis of what is broken and what we would build — yours to keep whether or not you continue.",
    },
    {
      index: "02",
      title: "Build",
      duration: "Weeks 3–8",
      body: "We wire the system, migrate what is worth keeping, and ship it in working increments you review as they land rather than one reveal at the end.",
    },
    {
      index: "03",
      title: "Run",
      duration: "Month to month",
      body: "We operate the system alongside your team, tune it against real reply and pipeline data, and document it until your own ops hire can take the keys.",
    },
  ],
};

export const fit = {
  heading: "Whether this is worth a call.",
  good: {
    title: "A fit if",
    items: [
      "You have roughly 10 to 20 reps carrying quota and a motion that already closes deals.",
      "Someone on your side can own this internally — an ops lead, a chief of staff, or you.",
      "You are willing to change how the CRM works, not just what is plugged into it.",
    ],
  },
  bad: {
    title: "Not a fit if",
    items: [
      "You are pre-revenue or still testing whether the market wants this. We would be systematizing a guess.",
      "You want an agency to send email from your domain and hand you meetings. We build systems your team runs; we do not rent you an SDR.",
      "You need pipeline this month. The audit alone takes two weeks, and the first honest numbers land in month two.",
    ],
  },
};

export const finalCta = {
  heading: "Find out what is actually broken.",
  body: "Thirty minutes. We will tell you what we would fix first, and whether you need us at all.",
};

export const footer = {
  line: "Outbound systems for B2B teams that already have reps.",
  copyright: `© ${new Date().getFullYear()} Foundry AI. All rights reserved.`,
};
