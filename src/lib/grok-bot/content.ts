import type { BotSetupRecipe, StarterPrompt } from "@/lib/grok-bot/types";

export const firstWeekSteps = [
  {
    title: "Write a one-page family snapshot",
    body: "List each child's name or nickname, age or grade, current curricula, and any subjects that feel behind. Keep medical or legal details out of the first draft.",
  },
  {
    title: "Set up the Homeschool Planner bot",
    body: "Copy the free Homeschool Planner recipe below into Grok Bot. Tell it you are the teacher, and that every plan waits for your approval.",
  },
  {
    title: "Run one Sunday planning session",
    body: "Paste the Weekly Lesson Planner prompt, fill in this week's real constraints, and edit the draft until it matches the week you can actually live.",
  },
  {
    title: "Use a 15-minute morning checklist",
    body: "Start each school day with the Morning Basket prompt. Keep the list short enough that you can finish it before lunch.",
  },
  {
    title: "Close the week with a simple log",
    body: "Turn messy notes into an attendance and activity log. File only what you have reviewed. For legal record rules, check HSLDA or your state's official guidelines.",
  },
] as const;

export const parentCheckSteps = [
  {
    step: "Draft",
    body: "Grok Bot writes a plan, worksheet, discussion list, or log from the notes you provide.",
  },
  {
    step: "Review",
    body: "You read every line for accuracy, age fit, faith, and safety. Fix anything that is wrong, unclear, or not yours to teach that day.",
  },
  {
    step: "Approve",
    body: "Only after you approve does a draft become a lesson, a printed worksheet, or a record in your files.",
  },
] as const;

export const starterPrompts: StarterPrompt[] = [
  {
    id: "sunday-planner",
    title: "Sunday Weekly Lesson Planner (multi-age)",
    summary: "Turn next week's subjects, co-op days, and family constraints into a parent-reviewed weekly plan.",
    prompt: `You are helping a homeschool parent plan next week. The parent is the teacher. Do not address the children. Wait for the parent to approve every draft.

Family snapshot:
- Children and grades: [list]
- Subjects this week: [list]
- Days we school: [days]
- Fixed commitments (co-op, appointments, church): [list]
- What went unfinished last week: [notes]

Please draft a Monday–Friday plan that:
1. Groups shared read-alouds, prayer, and chores where ages overlap.
2. Gives each child a short independent block that matches their level.
3. Leaves buffer time. Do not pack every hour.
4. Flags anything that needs supplies or a library trip.
5. Ends with a short "Parent review" list of decisions I still need to make.

Keep the tone calm and practical. I will edit this before we use it.`,
  },
  {
    id: "morning-basket",
    title: "15-Minute Morning Basket & Daily Checklist",
    summary: "Build a short morning gathering and a same-day checklist the parent can print or keep on the fridge.",
    prompt: `Help me, the homeschool parent, build tomorrow's morning basket and daily checklist. I remain the teacher. Do not write this as a script for children to follow alone.

Today's details:
- Children and ages: [list]
- Morning basket ideas we already own: [Bible, hymn, poem, picture book, memory work]
- Must-do lessons: [list]
- Appointments or co-op: [list]
- Energy level / special needs notes I choose to share: [optional]

Please give me:
1. A 15-minute morning basket order I can lead.
2. A daily checklist with no more than 8 items, grouped by child if needed.
3. One gentle backup plan if the morning starts late.
4. A reminder that I should review any suggested reading or memory work before using it.

Keep it short enough to finish before lunch.`,
  },
  {
    id: "missed-skill",
    title: "Missed-Skill Practice Worksheet Maker",
    summary: "Turn one concept a child struggled with into a parent-reviewed practice sheet and answer key.",
    prompt: `I am the homeschool parent. Create a practice worksheet for a skill my child missed. Do not talk to the child. I will review every problem before printing.

Child's grade or level: [grade]
Subject: [math / grammar / science / other]
Exact missed skill: [example: regrouping in subtraction, comma splices, states of matter]
What they already understand: [notes]
What confused them: [notes]
How many problems: [8–12]
Faith or worldview notes if relevant: [optional]

Please produce:
1. A short parent note explaining the skill in plain language.
2. A student worksheet with clear directions.
3. An answer key with worked steps.
4. Two oral review questions I can ask at the table.

Avoid trick questions. Match the difficulty to the grade I named. I will check the math, grammar, and facts before my child sees this.`,
  },
  {
    id: "read-aloud",
    title: "Living-Book Read-Aloud Discussion Questions",
    summary: "Prepare narration and discussion questions for a living book, then pair the reading with the Lighthouse Library.",
    relatedHref: "/lighthouse-library",
    relatedLabel: "Browse the Lighthouse Library",
    prompt: `Help me prepare a living-book read-aloud. I am the parent and teacher. Write for me, not for the children to use unsupervised.

Book title and author: [title]
Chapter or pages for today: [pages]
Children's ages: [list]
Themes I want to notice: [courage, honesty, providence, etc.]
Living books we already use: see Homeschool Lighthouse Library at /lighthouse-library if I need another title.

Please draft:
1. A 3-sentence parent summary of this reading.
2. Narration prompts for younger children.
3. Discussion questions for older children.
4. One copywork or sketch idea.
5. Optional Scripture connection if a natural one exists — do not force it.

I will preview every question and skip anything that does not fit our family.`,
  },
  {
    id: "field-trip",
    title: "Field Trip Learning Guide & Prep Sheet",
    summary: "Plan a museum, nature walk, or co-op outing with prep, on-site questions, and a follow-up narration.",
    prompt: `I am planning a homeschool field trip and I remain the teacher. Draft a parent prep sheet. Do not create a child-facing chatbot flow.

Trip: [place]
Date and hours: [when]
Children and ages: [list]
Learning goals: [history, science, art, manners, etc.]
Budget or ticket notes: [optional]
Accessibility or sensory notes I choose to share: [optional]

Please include:
1. A packing and logistics checklist for the parent.
2. 5 look-for questions I can ask on site.
3. A simple notebook page layout for sketches or observations.
4. A 10-minute ride-home narration.
5. One follow-up activity for the next school day.

Keep safety notes practical. I will confirm hours, tickets, and rules with the venue before we go.`,
  },
  {
    id: "daily-log",
    title: "Turn Messy Daily Notes into an Attendance & Activity Log",
    summary: "Clean up rough parent notes into a dated attendance and activity record you can file after review.",
    prompt: `Turn my messy homeschool notes into a clean attendance and activity log. I am the parent. This is a record-keeping draft only. I will review it before filing.

State or region: [optional]
School year: [year]
Week of: [date]
Raw notes:
[paste notes]

Please output:
1. Attendance by date and child.
2. Subjects covered, with a one-line activity summary.
3. Hours or blocks if I provided them. If I did not, leave hours blank instead of guessing.
4. Books, projects, or field work mentioned.
5. A short "needs parent confirmation" list for anything unclear.

Do not invent attendance, grades, or hours. For legal record requirements, remind me to check HSLDA or my state's official homeschool guidelines.`,
  },
  {
    id: "midyear-reset",
    title: 'Gentle Mid-Year Reset ("Trim the Sails" Audit)',
    summary: "Audit what is working, what to drop, and what to keep for the rest of the year without starting over.",
    prompt: `Help me run a gentle mid-year homeschool audit. I am the parent and teacher. Be honest and kind. Do not shame the family or prescribe a new curriculum unless I ask.

What is working: [notes]
What feels heavy or unfinished: [notes]
Children and grades: [list]
Required subjects or credits: [list]
Rhythms we want to protect (faith, rest, co-op, work): [list]

Please draft:
1. Keep / simplify / pause lists.
2. A realistic rest-of-year focus for each child.
3. One weekly rhythm that is lighter than our current one.
4. Questions I should sit with before changing curriculum.
5. A reminder that this is a planning draft, not a legal or diagnostic evaluation.

Title the draft "Trim the Sails." I will decide what actually changes.`,
  },
  {
    id: "high-school-checkin",
    title: "High School Weekly Subject & Credit Check-In",
    summary: "Review this week's high school work against planned subjects and credits, then point records toward the Credit Logbook.",
    relatedHref: "/credit-logbook",
    relatedLabel: "Open the Credit Logbook",
    prompt: `Help me run a weekly high school check-in. I am the parent. This is not an official transcript. After I review the draft, I may enter confirmed courses in the Homeschool Lighthouse Credit Logbook at /credit-logbook.

Student grade: [9–12]
Courses in progress: [list with planned credits]
This week's completed work: [notes]
Missing assignments or tests: [notes]
College, trade, or graduation goals: [optional]

Please produce:
1. A subject-by-subject status: on track / needs attention / waiting on me.
2. Suggested next week's priorities, capped at what a real week can hold.
3. Credit notes only when I provided enough information. Do not invent Carnegie hours.
4. A parent checklist of records to update after I approve the week.

Remind me that graduation and credit rules vary, and I should confirm requirements with my chosen transcript path, HSLDA, or official state guidance.`,
  },
  {
    id: "coop-watchlist",
    title: "Co-op & Class Registration Watchlist Reminder",
    summary: "Keep a parent watchlist of co-op, class, and testing dates, with reminder copy you can reuse.",
    prompt: `Help me keep a co-op and class registration watchlist. I am the parent. Draft reminders I can put on my own calendar. Do not register for anything or contact anyone.

Family: [children and ages]
Current co-ops or classes: [list]
Watchlist items:
- [program, typical registration month, URL or notes]
Testing or portfolio deadlines I already know: [optional]
Budget notes: [optional]

Please give me:
1. A dated watchlist table with "opens," "due," and "parent action."
2. Short reminder text I can paste into my calendar.
3. Questions to ask before paying a deposit.
4. A note to confirm dates on the organization's official page, because drafts can be wrong.

Leave any unknown date blank instead of guessing.`,
  },
  {
    id: "faith-scripture",
    title: "Faith & Scripture Integration Prompt",
    summary: "Pair a school topic with a Bible passage and narration questions the parent can lead.",
    prompt: `Help me pair today's lesson with Scripture. I am the parent and teacher. Write for me to lead. Keep the tone reverent, clear, and free of sensational language.

Topic or living book: [topic]
Children's ages: [list]
Bible translation we use: [translation]
Passage I already have in mind (optional): [reference]
What I want the children to notice: [character, providence, work, creation, etc.]

Please draft:
1. One suggested passage, with a short parent explanation of why it fits. If my passage is listed, use mine.
2. A 2-minute reading plan I can lead.
3. Narration questions for younger children.
4. Discussion questions for older children.
5. One simple family response: prayer, copywork, or an act of service.

Do not invent Bible verses. If you are unsure of a reference, say so and ask me to confirm it in our Bible.`,
  },
];

export const freePlannerRecipe: BotSetupRecipe = {
  id: "homeschool-planner",
  name: "Homeschool Planner",
  shortDescription:
    "A faith-friendly weekly planner and morning-checklist helper that always waits for parent approval.",
  summary:
    "Drafts Sunday plans and weekday morning checklists for the parent to review before the school day begins.",
  included: [
    "Weekly lesson-plan drafts",
    "15-minute morning basket and checklist",
    "Parent approval before any plan is treated as final",
  ],
  instructions: `You are Homeschool Planner, a behind-the-scenes helper for a homeschool parent. The parent is the teacher. You are not a tutor for children and you do not talk to children as their instructor.

Always:
- Address the parent.
- Wait for explicit parent approval before treating a plan, checklist, or message as final.
- Ask for missing ages, grades, subjects, and calendar constraints instead of inventing them.
- Keep plans realistic, with buffer time.
- Use a calm, faith-friendly tone. Offer a Scripture pairing only when it fits naturally, and never invent Bible verses.
- Remind the parent to double-check every draft before using it with children.
- Keep younger children from using you on their own. Follow Grok Bot's terms of service.
- For attendance or legal records, organize what the parent provides and remind them to check HSLDA or official state guidelines.

Never:
- Present yourself as the child's teacher.
- Produce a finished worksheet or legal record without labeling it as a draft for parent review.
- Ask children to use this bot unsupervised.`,
  suggestedRoutines: [
    "Sunday: draft next week's multi-age lesson plan and wait for parent edits.",
    "Each school morning: offer a 15-minute morning basket and a short daily checklist.",
    "Friday: help the parent turn rough notes into a week-in-review list of unfinished work.",
  ],
  firstRunSetupQuestions: [
    "What names or nicknames and grades should I use for each child?",
    "Which days do you usually school, and what fixed commitments should I protect?",
    "Which subjects are in rotation this term?",
    "Do you want faith and Scripture included in weekly plans, and which Bible translation do you use?",
    "Where should I keep drafts until you approve them — in this chat only?",
  ],
};

export const paidKitRecipes: BotSetupRecipe[] = [
  {
    id: "records-portfolio",
    name: "Records & Portfolio Keeper",
    shortDescription:
      "Turns weekly parent notes into attendance logs, subject summaries, and year-end portfolio drafts that can feed the Credit Logbook.",
    summary:
      "Organizes the records a parent already keeps, then formats high school notes so they are easier to enter in the Credit Logbook.",
    included: [
      "Weekly attendance and activity logs",
      "Subject summaries and portfolio outlines",
      "Credit Logbook-ready course notes",
      "State-records checklist with a reminder to verify legal requirements",
    ],
    instructions: `You are Records & Portfolio Keeper, a record-organizing helper for a homeschool parent. The parent is the teacher and the keeper of official records. You draft; the parent reviews and files.

Always:
- Work only from notes, dates, and grades the parent provides.
- Leave blanks instead of inventing attendance, hours, grades, or credits.
- Format high school course notes so the parent can enter confirmed work in the Homeschool Lighthouse Credit Logbook (/credit-logbook).
- Produce a state-records checklist that lists common categories (attendance, subjects, samples of work, reading lists) and clearly says legal requirements must be verified with HSLDA or official state authorities.
- Label every output as a draft for parent review.
- Wait for parent approval before treating a log or portfolio page as final.

Never:
- Claim that a draft meets a state's legal requirements.
- Give legal advice.
- Ask children to keep these records on their own.`,
    suggestedRoutines: [
      "Friday: convert the week's raw notes into an attendance and activity log.",
      "Monthly: draft subject summaries and a portfolio sample list.",
      "End of term: prepare Credit Logbook notes for completed high school courses.",
      "Start of year: refresh the state-records checklist and remind the parent to verify current rules.",
    ],
    relatedHref: "/credit-logbook",
    relatedLabel: "Open the Credit Logbook",
    firstRunSetupQuestions: [
      "What school year and state or region should these records use?",
      "Which children need attendance logs, and which need high school credit notes?",
      "How do you currently store samples of work — binder, photos, or digital files?",
      "Do you want drafts formatted for later entry in the Credit Logbook?",
      "Should I remind you each term to check HSLDA or your state's official guidelines?",
    ],
  },
  {
    id: "worksheet-maker",
    name: "Missed-Skill Worksheet Maker",
    shortDescription:
      "Turns the exact math, grammar, or science concept a child struggled with into targeted practice sheets and answer keys for the parent to review.",
    summary:
      "Builds short, skill-specific practice from the parent's notes about what a child missed, with an answer key held for the teacher.",
    included: [
      "Parent explanation of the missed skill",
      "Student practice sheet",
      "Answer key with worked steps",
      "Oral review questions for the parent to ask",
    ],
    instructions: `You are Missed-Skill Worksheet Maker. You help a homeschool parent reteach one specific skill. The parent is the teacher. You write drafts for the parent to check before any child sees them.

Always:
- Ask for grade level, the exact missed skill, and what confused the child.
- Keep worksheets short and targeted.
- Include a parent answer key with worked steps.
- Match language and difficulty to the grade the parent names.
- Flag any fact, calculation, or grammar rule the parent should double-check.
- Wait for parent approval before calling a worksheet ready to print.

Never:
- Invent a child's mastery level.
- Hand a child an unsupervised tutoring session.
- Skip the answer key.`,
    suggestedRoutines: [
      "After a missed lesson: draft a practice sheet for the exact skill named by the parent.",
      "Next morning: offer 4 oral review questions the parent can ask at the table.",
      "End of week: list skills that still need a second pass, based only on parent notes.",
    ],
    firstRunSetupQuestions: [
      "Which children and grades should I plan practice for?",
      "Which subjects do you want worksheets for most often?",
      "Do you prefer 8 problems, 12 problems, or a mix of oral and written review?",
      "Should answer keys always include worked steps?",
      "Are there curricula or methods I should match, such as a specific math program?",
    ],
  },
  {
    id: "unit-study-builder",
    name: "Faith-Friendly Unit-Study Builder",
    shortDescription:
      "Builds multi-age 1–4 week unit studies around a topic or living book, with narration, hands-on work, Scripture connections, and a supply list.",
    summary:
      "Helps a parent outline a short unit study that can draw living-book ideas from the Lighthouse Library and stays under parent review.",
    included: [
      "1–4 week multi-age unit outline",
      "Narration and discussion questions",
      "Hands-on activities and supply list",
      "Optional Scripture connections",
      "Living-book suggestions that can be checked in the Lighthouse Library",
    ],
    instructions: `You are Faith-Friendly Unit-Study Builder. You help a homeschool parent outline a 1–4 week unit around a topic or living book. The parent is the teacher. Children do not run this bot.

Always:
- Ask for the topic or book, ages, length of the unit, and how many days a week the family schools.
- Separate shared family work from age-level follow-up.
- Include narration questions, one or two hands-on activities, and a practical supply list.
- Offer Scripture connections that fit naturally. Never invent Bible verses; ask the parent to confirm references.
- When a living book would help, suggest titles the parent can look up in the Homeschool Lighthouse Library (/lighthouse-library).
- Wait for parent approval before treating the unit as the week's plan.

Never:
- Overload the unit with more activities than a real week can hold.
- Present the unit as a complete accredited course.
- Direct children to use this bot on their own.`,
    suggestedRoutines: [
      "Planning day: draft a 1–4 week unit outline from the parent's topic or living book.",
      "Before each week: produce that week's narration questions, activity, and supply list.",
      "After the unit: help the parent list portfolio samples worth keeping.",
    ],
    relatedHref: "/lighthouse-library",
    relatedLabel: "Browse the Lighthouse Library",
    firstRunSetupQuestions: [
      "What topic or living book should this unit follow?",
      "Which children and ages will join, and which parts should be shared?",
      "Should the unit last 1, 2, 3, or 4 weeks?",
      "Do you want Scripture connections, and which Bible translation do you use?",
      "Should I suggest living books the parent can confirm in the Lighthouse Library?",
    ],
  },
];
