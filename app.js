var presentations = {
  "innovationlab": {
    "title": "FS InnovationLab",
    "context": "Audience: Account Executives",
    "slides": [
      {
        "type": "people",
        "kicker": "Who We Are",
        "title": "Meet your FS InnovationLab Team!",
        "body": "The team responsible for designing and delivering FS prototypes. We bring expertise across prototyping, design, data, systems integration, and customer experience to produce high-impact, insight-driven solutions.",
        "groups": [
          {
            "label": "The Team",
            "members": [
              { "name": "Nathan Jewell", "role": "Program Lead", "photo": "photos/1-nathan.jpg" },
              { "name": "Jenna Dorsey", "role": "Prototyping Specialist", "photo": "photos/2-Jenna.jpg" },
              { "name": "Steve Sutanto", "role": "Design Specialist", "photo": "photos/3-Steve.jpg" },
              { "name": "Emerson Beck", "role": "Team Lead", "photo": "photos/4-Emerson.jpg" },
              { "name": "Scott Florida", "role": "Team Lead", "photo": "photos/5-Scott.jpg" },
              { "name": "Anna Lam", "role": "Prototyping Specialist", "photo": "photos/6-Anna.jpg" }
            ]
          },
          {
            "label": "Practice Area Liaisons",
            "members": [
              { "name": "Jai Oberoi", "role": "Data Liaison", "photo": "photos/7-Jay.jpg" },
              { "name": "Hannah Keel", "role": "SI Liaison", "photo": "photos/8-Keel.jpg" },
              { "name": "Peyton Green", "role": "CX Liaison", "photo": "photos/10-Peyton.jpg" }
            ]
          }
        ],
        "notes": "Introduce the team by name. Highlight cross-practice liaison coverage across Data, SI, and CX."
      },
      {
        "type": "split-showcase",
        "kicker": "What We Do",
        "title": "Two ways we drive impact",
        "body": "Every engagement follows one of two paths \u2014 each tailored to the problem at hand.",
        "tracks": [
          {
            "label": "Research",
            "accent": "teal",
            "icon": "research-mgnifying-glass",
            "headline": "Deep Dive & Analysis",
            "example": "Payments deep dive and analysis",
            "description": "Entirely AI-assisted research that dives deep into a domain, forms a clear point of view, and delivers reusable frameworks. The output is insight, not code.",
            "capabilities": ["AI-Assisted Analysis", "POV Formation", "Framework Design"]
          },
          {
            "label": "Prototypes",
            "accent": "blue",
            "icon": "software-engineering",
            "headline": "Interactive Demos",
            "example": "Wealth Advisory Portal",
            "description": "Real, running applications built with production-quality code and curated data. Interactive demos that prospects can touch, explore, and react to in real time.",
            "capabilities": ["Real Code", "Curated Data", "Live Demos"],
            "demoUrl": "http://localhost:4173"
          }
        ],
        "notes": "Research is entirely AI-powered analysis. Prototypes are real running code. The wealth prototype is a live example."
      },
      {
        "type": "mission-timeline",
        "kicker": "How We Build",
        "title": "We help AEs meet customers with a clear, compelling point of view.",
        "body": "The FS InnovationLab is a rapid prototyping team that partners with Financial Services to strengthen sales engagement. We create high-fidelity, actionable prototypes that surface meaningful solutions and drive momentum.",
        "metrics": [
          { "value": "Real Code", "label": "fully interactive prototypes", "icon": "software-engineering" },
          { "value": "Curated Data", "label": "crafted to tell any story", "icon": "data-flow" },
          { "value": "1-Week Sprints", "label": "iterative delivery cadence", "icon": "agile-sprint" }
        ],
        "outcome": {
          "title": "Targeted Outcomes",
          "body": "Clear value storytelling, stronger differentiation in competitive deals, more confident internal champions, faster prospect alignment, and higher conversion rates.",
          "icon": "target-mission"
        },
        "lanes": ["AE / AM", "InnovationLab"],
        "steps": [
          {
            "title": "Intake",
            "responsibilities": [
              "Identify opportunities to WOW prospects with a prototype",
              "Receive intake, validate against existing work, de-duplicate"
            ]
          },
          {
            "title": "Review & Prioritize",
            "responsibilities": [
              "Articulate problem statement, success criteria, and timeline",
              "Prioritize based on opportunity value and delivery feasibility"
            ]
          },
          {
            "title": "Build",
            "responsibilities": [
              "Share tooling details, environments, and constraints",
              "Build a convincing prototype with realistic data"
            ]
          },
          {
            "title": "Pitch Prep",
            "responsibilities": [
              "Craft the value story and produce a Requirements Brief",
              "Prepare demo assets and rehearse the prototype walkthrough"
            ]
          },
          {
            "title": "Pitch",
            "responsibilities": [
              "Orchestrate the client meeting and lead the conversation",
              "Join to support and demo the prototype"
            ]
          }
        ],
        "notes": "Key message: we build interactive, real-code prototypes using thoughtfully crafted data. Walk through the delivery model \u2014 InnovationLab handles the build, but this is a true partnership with AE and AM teams throughout."
      },
      {
        "type": "live-demo",
        "kicker": "Art of the Possible",
        "title": "Wealth Advisory Portal",
        "body": "A fully interactive AI-powered wealth advisor dashboard, built in a 1-week sprint with curated data.",
        "demoUrl": "http://localhost:4173",
        "stats": [
          { "value": "5", "label": "Client Profiles" },
          { "value": "Live", "label": "Market Data" },
          { "value": "AI", "label": "Powered Insights" }
        ],
        "notes": "The prototype loads live. Scroll through to show the dashboard, client profiles, and AI-powered insights."
      },
      {
        "type": "simple-cta",
        "kicker": "Let\u2019s Build",
        "title": "What should we build together?",
        "body": "Bring us a customer challenge \u2014 we\u2019ll bring a prototype.",
        "notes": "Open the floor. Invite the audience to brainstorm real client opportunities."
      }
    ]
  },
  "template": {
    "title": "Reusable Deck Template",
    "context": "Swap these slides for any future topic",
    "slides": [
      {
        "type": "hero",
        "kicker": "Template",
        "title": "Start with a one-sentence promise.",
        "body": "State the audience outcome in clear language and support it with evidence-style metrics.",
        "metrics": [
          { "value": "X", "label": "impact metric" },
          { "value": "Y", "label": "time-to-value" },
          { "value": "Z", "label": "confidence signal" }
        ],
        "cards": [
          { "title": "Audience", "body": "Who this story is for and why it matters now." },
          { "title": "Story Arc", "body": "Current challenge, proposed path, and measurable upside." }
        ],
        "notes": "Replace placeholders and duplicate this deck as your starting point."
      }
    ]
  }
};

/* ─── Inline SVG Icons ─── */
var iconCache = {
  "innovation-lightning": '<svg id="Accent" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#fdda24;}</style></defs><polygon class="cls-2" points="72.21 51.16 54.93 45.36 54.42 11.96 27.28 46.71 44.56 52.51 45.07 85.9 72.21 51.16"/><path class="cls-1" d="m38.67,89.73l-.58-37.65-18.62-6.25L51.84,4.4l.58,37.65,18.62,6.25-32.37,41.44Zm-12.56-45.89l15.94,5.35.45,29.14,21.92-28.05-15.95-5.35-.45-29.14-21.91,28.05Z"/><polygon class="cls-2" points="72.21 51.16 54.93 45.36 54.42 11.96 27.28 46.71 44.56 52.51 45.07 85.9 72.21 51.16"/><path class="cls-1" d="m38.67,89.73l-.58-37.65-18.62-6.25L51.84,4.4l.58,37.65,18.62,6.25-32.37,41.44Zm-12.56-45.89l15.94,5.35.45,29.14,21.92-28.05-15.95-5.35-.45-29.14-21.91,28.05Z"/></svg>',
  "software-engineering": '<svg id="Layer_6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#fdda24;}</style></defs><polygon class="cls-1" points="60.84 61.81 58.01 58.98 69.16 47.83 58.34 37.01 61.16 34.18 74.81 47.83 60.84 61.81"/><polygon class="cls-1" points="35.16 61.81 21.19 47.83 34.84 34.18 37.66 37.01 26.84 47.83 37.99 58.98 35.16 61.81"/><rect class="cls-2" x="33.28" y="46" width="30.34" height="4" transform="translate(-12.39 78.83) rotate(-71.61)"/><path class="cls-1" d="m86.26,86.01H9.63V10.28h76.64v75.73Zm-72.64-4h68.64V14.28H13.63v67.73Z"/></svg>',
  "data-flow": '<svg id="Layer_6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#fdda24;}</style></defs><rect class="cls-2" x="8.57" y="21.36" width="25.14" height="20.11"/><rect class="cls-2" x="55.42" y="62.42" width="25.14" height="20.11"/><rect class="cls-2" x="48.49" y="23" width="13.85" height="13.85" transform="translate(37.39 -30.42) rotate(45)"/><path class="cls-1" d="m40.58,38.76H11.44V14.65h29.14v24.11Zm-25.14-4h21.14v-16.11H15.44v16.11Z"/><path class="cls-1" d="m87.43,79.82h-29.14v-24.11h29.14v24.11Zm-25.14-4h21.14v-16.11h-21.14v16.11Z"/><path class="cls-1" d="m59.24,38.72l-12.62-12.62,12.62-12.62,12.62,12.62-12.62,12.62Zm-6.97-12.62l6.97,6.97,6.97-6.97-6.97-6.97-6.97,6.97Z"/><polygon class="cls-1" points="59.9 69.59 11.44 69.59 11.44 46.05 83.43 46.05 83.43 28.09 69.04 28.09 69.04 24.09 87.43 24.09 87.43 50.05 15.44 50.05 15.44 65.59 59.9 65.59 59.9 69.59"/></svg>',
  "agile-sprint": '<svg id="Accent" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#fdda24;}</style></defs><path class="cls-1" d="m78.32,31.67c2.04,0,4.09-.78,5.65-2.33h0c3.11-3.11,3.11-8.18,0-11.29-3.11-3.11-8.18-3.11-11.29,0s-3.11,8.18,0,11.29c1.56,1.56,3.6,2.33,5.65,2.33Zm-2.82-10.8c.78-.78,1.8-1.17,2.82-1.17s2.04.39,2.82,1.17c1.55,1.55,1.55,4.08,0,5.64-1.55,1.55-4.08,1.55-5.64,0-1.55-1.55-1.55-4.08,0-5.64Z"/><path class="cls-1" d="m91.74,39.11c-8.1,1.1-14.39.16-18.73-2.77l-4.1-4.1c-.22-.31-.44-.61-.65-.93-1.29-1.85-2.63-3.77-5.25-5.41-5.1-3.19-11.96-3.37-20.38-.54l1.27,3.79c7.23-2.43,12.94-2.38,16.98.15.56.35,1.03.72,1.46,1.1l-18.46,18.46,7.05,7.05-7.37,9.15-13.84,1.95.56,3.96,15.41-2.17,8.08-10.03,7.78,8.02,2.57,13.5,3.93-.75-2.79-14.67-8.29-8.54,15.59-15.59c3.54,1.87,7.89,2.82,13.01,2.82,2.11,0,4.35-.16,6.71-.48l-.54-3.96Zm-37.58,14.37l-4.62-4.62,15.17-15.17,1.15,1.15c.85,1.16,1.88,2.4,3.32,3.61l-15.02,15.02Z"/><rect class="cls-2" x="18.61" y="32.78" width="29.21" height="4"/><rect class="cls-2" x="11.6" y="40.59" width="29.21" height="4"/><rect class="cls-2" x="3.72" y="48.96" width="29.21" height="4"/></svg>',
  "target-mission": '<svg id="Primary_Icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#fdda24;}</style></defs><circle class="cls-2" cx="48.21" cy="48.21" r="6.11"/><path class="cls-1" d="m47.84,26.77c-11.79,0-21.38,9.59-21.38,21.39s9.59,21.39,21.38,21.39,21.39-9.59,21.39-21.39-9.59-21.39-21.39-21.39Zm0,38.77c-9.59,0-17.38-7.8-17.38-17.39s7.8-17.39,17.38-17.39,17.39,7.8,17.39,17.39-7.8,17.39-17.39,17.39Z"/><path class="cls-1" d="m95.85,46h-8.06c-.92-20.53-17.52-37.03-38.09-37.8V0h-4v8.26C25.61,9.51,9.54,25.81,8.63,46H0v4h8.66c1.11,19.99,17.1,36.07,37.05,37.32v8.69h4v-8.64c20.42-.76,36.94-17.04,38.07-37.37h8.07v-4Zm-46.14,37.37v-7.38h-4v7.32c-17.74-1.24-31.94-15.53-33.04-33.31h7.35v-4h-7.38c.89-17.98,15.18-32.49,33.07-33.74v7.75h4v-7.81c18.36.76,33.18,15.48,34.09,33.8h-7.96v4h7.93c-1.12,18.12-15.84,32.62-34.06,33.37Z"/></svg>',
  "rocket-launch": '<svg id="Accent" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#fdda24;}</style></defs><path class="cls-1" d="m60.19,43.31c1.96,0,3.81-.76,5.2-2.15,1.39-1.39,2.15-3.23,2.15-5.2s-.76-3.81-2.15-5.2c-1.39-1.39-3.23-2.15-5.2-2.15s-3.81.76-5.2,2.15-2.15,3.23-2.15,5.2.76,3.81,2.15,5.2c1.39,1.39,3.23,2.15,5.2,2.15Zm-2.37-9.72c.63-.63,1.47-.98,2.37-.98s1.74.35,2.37.98c.63.63.98,1.47.98,2.37s-.35,1.74-.98,2.37h0c-1.27,1.27-3.47,1.27-4.74,0-.63-.63-.98-1.47-.98-2.37s.35-1.74.98-2.37Z"/><path class="cls-1" d="m86.71,9.44l-27.57,6.8-13.58,13.58h-15.18l-12.71,12.71,7.59,7.59h0s19.35,19.35,19.35,19.35h0l.25.25,1.16,1.16h0s7.59,7.59,7.59,7.59l12.71-12.71v-15.18l13.58-13.58,6.8-27.57Zm-9.7,22.63l-12.93-12.93,17.16-4.23-4.23,17.16Zm-53.68,10.46l8.71-8.71h9.52l-13.47,13.47-4.76-4.76Zm36.83-21.65l15.11,15.11-29.24,29.24-15.11-15.11,29.24-29.24Zm2.16,43.24l-8.71,8.71-4.76-4.76,13.47-13.47v9.52Z"/><rect class="cls-1" x="30.23" y="51.72" width="4" height="24.39" transform="translate(-35.76 41.52) rotate(-45)"/><rect class="cls-2" x="8.53" y="64.85" width="14.79" height="4" transform="translate(-42.6 30.84) rotate(-45)"/><rect class="cls-2" x="22.69" y="77.92" width="14.8" height="4" transform="translate(-47.7 44.68) rotate(-45)"/><rect class="cls-2" x="9.54" y="75.41" width="17.89" height="4" transform="translate(-49.32 35.74) rotate(-45)"/></svg>',
  "gauge-meter-score": '<svg id="Accent" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#f6da52;}</style></defs><path class="cls-1" d="m48,87c-21.5,0-39-17.5-39-39S26.5,9,48,9s39,17.5,39,39-17.5,39-39,39Zm0-74c-19.3,0-35,15.7-35,35s15.7,35,35,35,35-15.7,35-35S67.3,13,48,13Z"/><g class="gauge-sweep"><path class="cls-2" d="m78.12,48h-4c0-14.41-11.72-26.12-26.12-26.12s-26.12,11.72-26.12,26.12h-4c0-16.61,13.51-30.12,30.12-30.12s30.12,13.51,30.12,30.12Z"/><rect class="cls-1" x="50.64" y="36.48" width="13.76" height="4" transform="translate(-10.37 51.94) rotate(-45)"/></g><path class="cls-1" d="m48,54.57c-1.89,0-3.78-.72-5.21-2.16-2.87-2.87-2.87-7.55,0-10.42,2.87-2.87,7.55-2.87,10.42,0,2.87,2.87,2.87,7.55,0,10.42-1.44,1.44-3.32,2.16-5.21,2.16Zm0-10.74c-.86,0-1.73.33-2.38.99-1.31,1.31-1.31,3.45,0,4.77s3.45,1.31,4.77,0,1.31-3.45,0-4.77c-.66-.66-1.52-.99-2.38-.99Z"/></svg>',
  "research-mgnifying-glass": '<svg id="Accent" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#f6da52;}</style></defs><path class="cls-1" d="m33.91,58.52c-6.57,0-12.76-2.56-17.4-7.21-9.6-9.6-9.6-25.21,0-34.81,9.6-9.6,25.21-9.6,34.81,0h0c9.6,9.6,9.6,25.21,0,34.81-4.65,4.65-10.83,7.21-17.41,7.21Zm0-45.22c-5.28,0-10.56,2.01-14.58,6.03-8.04,8.04-8.04,21.12,0,29.15,3.89,3.89,9.07,6.04,14.58,6.04s10.68-2.14,14.58-6.04c8.04-8.04,8.04-21.12,0-29.15-4.02-4.02-9.3-6.03-14.58-6.03Z"/><path class="cls-1" d="m77.95,86.69l-33.48-33.48,8.75-8.75,33.48,33.48-8.75,8.75Zm-27.82-33.48l27.82,27.82,3.09-3.09-27.82-27.82-3.09,3.09Z"/><path class="cls-2" d="m50.84,36.91l-3.95-.61c.55-3.51-.31-7.03-2.41-9.9s-5.19-4.75-8.71-5.3c-3.03-.47-6.16.13-8.79,1.68l-2.03-3.45c3.43-2.02,7.5-2.8,11.44-2.19,9.43,1.46,15.92,10.33,14.46,19.77Z"/></svg>',
  "camera-views": '<svg id="Accent" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#fdda24;}</style></defs><polygon class="cls-1" points="35.32 25.38 36.73 23.58 59.17 23.58 60.58 25.38 65.66 25.38 61.12 19.58 34.78 19.58 30.24 25.38 35.32 25.38"/><path class="cls-1" d="m86.07,76.42H9.93V29.03h76.14v47.39Zm-72.14-4h68.14v-39.39H13.93v39.39Z"/><circle class="cls-2" cx="43.31" cy="55.95" r="13.74"/><path class="cls-1" d="m48,68.56c-8.73,0-15.83-7.1-15.83-15.83s7.1-15.83,15.83-15.83,15.83,7.1,15.83,15.83-7.1,15.83-15.83,15.83Zm0-27.66c-6.52,0-11.83,5.31-11.83,11.83s5.31,11.83,11.83,11.83,11.83-5.31,11.83-11.83-5.31-11.83-11.83-11.83Z"/></svg>',
  "data-filter": '<svg id="Layer_6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#fdda24;}</style></defs><path class="cls-1" d="m57.72,63.07h-19.44l-20.6-26v-10.97s60.64,0,60.64,0v10.97s-20.6,26-20.6,26Zm-17.51-4h15.57l18.53-23.39v-5.58s-52.64,0-52.64,0v5.58s18.53,23.39,18.53,23.39Z"/><polygon class="cls-1" points="58.76 88.8 37.24 78.96 37.24 61.07 41.24 61.07 41.24 76.39 54.76 82.57 54.76 61.07 58.76 61.07 58.76 88.8"/><rect class="cls-2" x="30.85" y="11.7" width="4" height="7.64"/><rect class="cls-2" x="40.95" y="14.84" width="4" height="7.64"/><rect class="cls-2" x="51.05" y="11.7" width="4" height="7.64"/><rect class="cls-2" x="61.15" y="7.2" width="4" height="7.64"/></svg>',
  "communication-quote": '<svg id="Accent" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><style>.cls-1{fill:#005eb8;}.cls-2{fill:#fdda24;}</style></defs><path class="cls-1" d="m27,86.08v-15.16H10V9.92h76v61h-40.05l-18.95,15.16Zm-13-19.16h17v10.84l13.55-10.84h37.45V13.92H14v53Z"/><path class="cls-2" d="m41.5,36.67c0-3.72-3.03-6.75-6.75-6.75s-6.75,3.03-6.75,6.75,3.03,6.75,6.75,6.75c.92,0,1.81-.19,2.61-.53-.32,1.31-.88,2.61-1.85,3.69-1.34,1.5-1.53,1.59-3.41,2.55l1.86,3.54c2.14-1.08,2.77-1.45,4.54-3.43,3.55-3.98,3.42-9.49,3-12.49,0-.03,0-.06,0-.09Z"/><path class="cls-2" d="m65.79,36.76s0-.06,0-.09c0-3.72-3.03-6.75-6.75-6.75s-6.75,3.03-6.75,6.75,3.03,6.75,6.75,6.75c.92,0,1.81-.19,2.61-.53-.32,1.31-.88,2.61-1.85,3.69-1.34,1.5-1.53,1.59-3.41,2.55l1.86,3.54c2.14-1.08,2.77-1.45,4.54-3.43,3.55-3.98,3.42-9.48,3-12.49Z"/></svg>'
};

function loadIcon(name) {
  return iconCache[name] || '';
}

function renderIcon(name) {
  if (!name) return '';
  var svg = iconCache[name];
  if (svg) return '<div class="hero-card__icon">' + svg + '</div>';
  return '<div class="hero-card__icon"><img src="icons/' + name + '.svg" alt="" /></div>';
}

var appState = {
  currentDeckKey: "innovationlab",
  currentSlide: 0,
  showNotes: false
};

var previousSlideIndex = -1;
var autoScrollTimer = null;

var refs = {
  deckSelect: document.getElementById("deck-select"),
  slideList: document.getElementById("slide-list"),
  slideStage: document.getElementById("slide-stage"),
  deckContext: document.getElementById("deck-context"),
  slideCounter: document.getElementById("slide-counter"),
  progressFill: document.getElementById("progress-fill"),
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
  notesToggle: document.getElementById("notes-toggle")
};

function initDeckSelect() {
  var options = Object.entries(presentations).map(function(entry) {
    var key = entry[0], deck = entry[1];
    var selected = key === appState.currentDeckKey ? "selected" : "";
    return '<option value="' + key + '" ' + selected + '>' + deck.title + '</option>';
  });
  refs.deckSelect.innerHTML = options.join("");
}

function renderAgenda(deck) {
  refs.slideList.innerHTML = deck.slides
    .map(function(slide, index) {
      var activeClass = index === appState.currentSlide ? "active" : "";
      return '<li class="' + activeClass + '" data-slide-index="' + index + '">' + slide.title + '</li>';
    })
    .join("");
}

function metricGrid(metrics) {
  metrics = metrics || [];
  return '<div class="metric-grid">' +
    metrics.map(function(m) {
      return '<article class="metric"><strong>' + m.value + '</strong><span>' + m.label + '</span></article>';
    }).join("") + '</div>';
}

function cardsGrid(items, className) {
  items = items || [];
  className = className || "card-grid";
  return '<div class="' + className + '">' +
    items.map(function(item) {
      var icon = '';
      if (item.icon) {
        var cached = iconCache[item.icon];
        if (cached) {
          icon = '<div class="card__icon" data-icon-name="' + item.icon + '">' + cached + '</div>';
        }
      }
      return '<article class="card">' + icon + '<h3>' + item.title + '</h3><p>' + item.body + '</p></article>';
    }).join("") + '</div>';
}

function timeline(steps) {
  steps = steps || [];
  return '<div class="timeline">' +
    steps.map(function(step, i) {
      return '<article class="timeline-item"><h3>' + (i + 1) + '. ' + step.title + '</h3><p>' + step.body + '</p></article>';
    }).join("") + '</div>';
}

function hTimeline(slide) {
  var steps = slide.steps || [];
  var lanes = slide.lanes || ["AE / AM", "InnovationLab"];
  var count = steps.length;

  var headerCells = '<div class="swim-corner"></div>' +
    steps.map(function(step, i) {
      return '<div class="swim-step-header">' +
        '<span class="swim-num">' + (i + 1) + '</span>' +
        '<span class="swim-step-title">' + step.title + '</span>' +
      '</div>';
    }).join('');

  var laneRows = lanes.map(function(lane, laneIdx) {
    var cells = '<div class="swim-lane-label"><span>' + lane + '</span></div>' +
      steps.map(function(step) {
        var text = step.responsibilities[laneIdx] || '';
        return '<div class="swim-cell">' +
          '<p>' + text + '</p>' +
        '</div>';
      }).join('');
    return cells;
  }).join('');

  return '<div class="swim-lanes" style="--swim-cols:' + count + '">' +
    headerCells + laneRows +
  '</div>';
}

function drawTimelineWave() {}

function compare(left, right) {
  return '<div class="compare-grid">' +
    '<article class="compare-item"><h3>' + left.title + '</h3><p>' + left.body + '</p>' +
    (left.tag ? '<span class="tag">' + left.tag + '</span>' : '') + '</article>' +
    '<article class="compare-item partner"><h3>' + right.title + '</h3><p>' + right.body + '</p>' +
    (right.tag ? '<span class="tag">' + right.tag + '</span>' : '') + '</article></div>';
}

function peopleGrid(slide) {
  var groups = slide.groups || [{ label: null, members: slide.members || [] }];
  return groups.map(function(group) {
    var label = group.label ? '<p class="group-label">' + group.label + '</p>' : '';
    var cards = '<div class="people-grid">' +
      group.members.map(function(m) {
        var initials = m.name.split(" ").map(function(w) { return w[0]; }).join("");
        var avatar = m.photo
          ? '<div class="person-avatar-wrap">' +
              '<div class="person-avatar person-initials">' + initials + '</div>' +
              '<img class="person-avatar person-photo" src="' + m.photo + '" alt="' + m.name + '">' +
            '</div>'
          : '<div class="person-avatar">' + initials + '</div>';
        return '<article class="person-card tilt-card">' +
          avatar +
          '<h3>' + m.name + '</h3>' +
          '<p class="person-role">' + m.role + '</p></article>';
      }).join("") + '</div>';
    return label + cards;
  }).join("");
}

/* ─── New Slide Renderers ─── */

function splitShowcase(slide) {
  var tracksHtml = (slide.tracks || []).map(function(track) {
    var icon = renderIcon(track.icon);
    var capsHtml = (track.capabilities || []).map(function(c) {
      return '<span class="showcase-tag">' + c + '</span>';
    }).join('');
    var demoBtn = track.demoUrl
      ? '<button class="demo-launch-btn" onclick="openDemo(\'' + track.demoUrl + '\', \'' + track.headline + '\')" type="button">Launch Demo &rarr;</button>'
      : '';
    return '<div class="showcase-panel tilt-card" data-accent="' + (track.accent || 'blue') + '">' +
      '<div class="showcase-panel__header">' +
        icon +
        '<span class="showcase-label">' + track.label + '</span>' +
      '</div>' +
      '<h3>' + track.headline + '</h3>' +
      '<p class="showcase-example">e.g. ' + track.example + '</p>' +
      '<p class="showcase-desc">' + track.description + '</p>' +
      '<div class="showcase-caps">' + capsHtml + '</div>' +
      demoBtn +
    '</div>';
  }).join('');

  return '<div class="split-showcase">' +
    '<div class="split-showcase__header">' +
      '<p class="kicker">' + (slide.kicker || '') + '</p>' +
      '<h2>' + slide.title + '</h2>' +
      '<p>' + (slide.body || '') + '</p>' +
    '</div>' +
    '<div class="split-showcase__panels">' + tracksHtml + '</div>' +
  '</div>';
}

function liveDemo(slide) {
  var statsHtml = (slide.stats || []).map(function(s) {
    return '<div class="demo-stat"><strong>' + s.value + '</strong><span>' + s.label + '</span></div>';
  }).join('');

  return '<div class="live-demo">' +
    '<div class="live-demo__info">' +
      '<p class="kicker">' + (slide.kicker || '') + '</p>' +
      '<h2>' + slide.title + '</h2>' +
      '<p>' + (slide.body || '') + '</p>' +
      '<div class="demo-stats">' + statsHtml + '</div>' +
    '</div>' +
    '<div class="live-demo__frame">' +
      '<div class="demo-browser">' +
        '<div class="demo-browser__bar"><span></span><span></span><span></span></div>' +
        '<iframe class="live-demo__iframe" src="' + (slide.demoUrl || 'about:blank') + '" title="Live Demo"></iframe>' +
      '</div>' +
    '</div>' +
  '</div>';
}

function simpleCta(slide) {
  return '<div class="simple-cta">' +
    '<div class="simple-cta__icon">' + loadIcon('rocket-launch') + '</div>' +
    '<p class="kicker">' + (slide.kicker || '') + '</p>' +
    '<h2>' + slide.title + '</h2>' +
    '<p>' + (slide.body || '') + '</p>' +
  '</div>';
}

function slideBody(slide) {
  switch (slide.type) {
    case "mission-timeline":
      var metrics = slide.metrics || [];
      var metricsHtml = metrics.map(function(m) {
        return '<div class="mt-metric">' + renderIcon(m.icon) + '<strong>' + m.value + '</strong><span>' + m.label + '</span></div>';
      }).join("");
      var outcomeHtml = '';
      if (slide.outcome) {
        outcomeHtml = '<div class="mt-outcome tilt-card">' + renderIcon(slide.outcome.icon) +
          '<div><strong>' + slide.outcome.title + '</strong><span>' + slide.outcome.body + '</span></div></div>';
      }
      var stepsHtml = hTimeline(slide);
      return '<div class="mission-timeline">' +
        '<div class="mt-top">' +
          '<div class="mt-mission">' +
            '<p class="kicker">' + (slide.kicker || '') + '</p>' +
            '<h2>' + slide.title + '</h2>' +
            '<p>' + (slide.body || '') + '</p>' +
            '<div class="mt-metrics">' + metricsHtml + '</div>' +
          '</div>' +
          outcomeHtml +
        '</div>' +
        '<div class="mt-divider"></div>' +
        '<div class="mt-timeline">' + stepsHtml + '</div>' +
      '</div>';
    case "hero":
      var metrics = slide.metrics || [];
      var cards = slide.cards || [];
      var metricsHtml = metrics.map(function(m) {
        return '<article class="hero-metric">' + renderIcon(m.icon) + '<div class="hero-metric__text"><strong>' + m.value + '</strong><span>' + m.label + '</span></div></article>';
      }).join("");
      var cardsHtml = cards.map(function(c) {
        return '<article class="hero-card">' + renderIcon(c.icon) + '<div class="hero-card__text"><h3>' + c.title + '</h3><p>' + c.body + '</p></div></article>';
      }).join("");
      return '<div class="hero-stack">' +
        '<div class="hero-stack__banner">' +
          '<div class="hero-stack__icon">' + loadIcon('innovation-lightning') + '</div>' +
          '<div class="hero-stack__text">' +
            '<p class="kicker">' + (slide.kicker || '') + '</p>' +
            '<h2>' + slide.title + '</h2>' +
            '<p>' + (slide.body || '') + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="hero-stack__metrics">' + metricsHtml + '</div>' +
        '<div class="hero-stack__cards">' + cardsHtml + '</div>' +
      '</div>';
    case "split-showcase":
      return splitShowcase(slide);
    case "live-demo":
      return liveDemo(slide);
    case "simple-cta":
      return simpleCta(slide);
    case "cards":
    case "cta":
      return cardsGrid(slide.items);
    case "timeline":
      return timeline(slide.steps);
    case "h-timeline":
      return hTimeline(slide);
    case "compare":
      return compare(slide.left, slide.right);
    case "people":
      return peopleGrid(slide);
    default:
      return "";
  }
}

function renderCurrentSlide() {
  var deck = presentations[appState.currentDeckKey];
  var slide = deck.slides[appState.currentSlide];
  var slideChanged = previousSlideIndex !== appState.currentSlide;
  var direction = appState.currentSlide >= previousSlideIndex ? 1 : -1;
  if (previousSlideIndex === -1) direction = 1;
  previousSlideIndex = appState.currentSlide;

  stopAutoScroll();

  refs.deckContext.textContent = deck.title + " | " + deck.context;
  refs.slideCounter.textContent = "Slide " + (appState.currentSlide + 1) + " of " + deck.slides.length;
  refs.progressFill.style.width = ((appState.currentSlide + 1) / deck.slides.length * 100) + "%";

  refs.slideStage.style.setProperty('--slide-dir', direction);
  refs.slideStage.setAttribute('data-slide-type', slide.type);

  var notesClass = appState.showNotes ? "notes visible" : "notes";
  var noHeader = ["hero", "mission-timeline", "split-showcase", "live-demo", "simple-cta"];
  var headerHtml = noHeader.indexOf(slide.type) === -1 ?
    '<header class="slide-header">' +
    '<p class="kicker">' + (slide.kicker || "") + '</p>' +
    '<h2>' + slide.title + '</h2>' +
    '<p>' + (slide.body || "") + '</p></header>' : '';

  refs.slideStage.innerHTML =
    '<article class="slide-surface">' + headerHtml +
    slideBody(slide) +
    (slide.notes ? '<aside class="' + notesClass + '"><strong>Speaker note:</strong> ' + slide.notes + '</aside>' : '') +
    '</article>';

  refs.prevBtn.disabled = appState.currentSlide === 0;
  refs.nextBtn.disabled = appState.currentSlide === deck.slides.length - 1;
  renderAgenda(deck);

  if (slideChanged) {
    if (slide.type === "split-showcase" || slide.type === "mission-timeline") {
      var h2 = refs.slideStage.querySelector('h2');
      if (h2) typeText(h2, h2.textContent);
    }
    if (slide.type === "live-demo") {
      var iframe = refs.slideStage.querySelector('.live-demo__iframe');
      if (iframe) startAutoScroll(iframe);
    }
    initTiltCards();
  }

  requestAnimationFrame(drawTimelineWave);
}

function goToSlide(index) {
  var deck = presentations[appState.currentDeckKey];
  appState.currentSlide = Math.max(0, Math.min(index, deck.slides.length - 1));
  renderCurrentSlide();
}

function moveSlide(dir) {
  goToSlide(appState.currentSlide + dir);
}

/* ─── Demo Modal ─── */

function openDemo(url, title) {
  var modal = document.getElementById('demo-modal');
  var iframe = document.getElementById('demo-iframe');
  var titleEl = document.getElementById('demo-title');
  if (!modal || !iframe) return;
  iframe.src = url;
  if (titleEl) titleEl.textContent = title || 'Live Demo';
  modal.classList.add('open');
}

function closeDemo() {
  var modal = document.getElementById('demo-modal');
  var iframe = document.getElementById('demo-iframe');
  if (!modal) return;
  modal.classList.remove('open');
  if (iframe) iframe.src = 'about:blank';
}

/* ─── 3D Card Tilt ─── */

function initTiltCards() {
  var cards = document.querySelectorAll('.tilt-card');
  cards.forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'perspective(800px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg) translateZ(4px)';
    });
    card.addEventListener('mouseleave', function() {
      card.style.transform = '';
    });
  });
}

/* ─── Typed Text ─── */

function typeText(element, text) {
  element.textContent = '';
  element.classList.add('typing');
  var i = 0;
  var timer = setInterval(function() {
    element.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(timer);
      element.classList.remove('typing');
    }
  }, 30);
}

/* ─── Auto-Scroll (live-demo iframe) ─── */

function startAutoScroll(iframe) {
  stopAutoScroll();
  iframe.addEventListener('load', function onLoad() {
    iframe.removeEventListener('load', onLoad);
    var scrollPos = 0;
    function tick() {
      scrollPos += 0.5;
      try {
        iframe.contentWindow.scrollTo(0, scrollPos);
      } catch (e) { /* cross-origin */ }
      autoScrollTimer = requestAnimationFrame(tick);
    }
    autoScrollTimer = requestAnimationFrame(tick);
  });
}

function stopAutoScroll() {
  if (autoScrollTimer) {
    cancelAnimationFrame(autoScrollTimer);
    autoScrollTimer = null;
  }
}

/* ─── Event Listeners ─── */

refs.deckSelect.addEventListener("change", function(e) {
  appState.currentDeckKey = e.target.value;
  appState.currentSlide = 0;
  previousSlideIndex = -1;
  renderCurrentSlide();
});

refs.slideList.addEventListener("click", function(e) {
  var li = e.target.closest("li");
  if (!li) return;
  var idx = Number(li.dataset.slideIndex);
  if (!isNaN(idx)) goToSlide(idx);
});

refs.prevBtn.addEventListener("click", function() { moveSlide(-1); });
refs.nextBtn.addEventListener("click", function() { moveSlide(1); });

refs.notesToggle.addEventListener("click", function() {
  appState.showNotes = !appState.showNotes;
  renderCurrentSlide();
});

document.addEventListener("keydown", function(e) {
  if (e.key === "ArrowRight") moveSlide(1);
  if (e.key === "ArrowLeft") moveSlide(-1);
  if (e.key === "Escape") closeDemo();
});

var demoModal = document.getElementById('demo-modal');
if (demoModal) {
  demoModal.addEventListener('click', function(e) {
    if (e.target === e.currentTarget) closeDemo();
  });
  var closeBtn = document.getElementById('demo-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeDemo);
}

/* ─── Parallax ─── */

refs.slideStage.addEventListener('mousemove', function(e) {
  var rect = refs.slideStage.getBoundingClientRect();
  var x = (e.clientX - rect.left) / rect.width - 0.5;
  var y = (e.clientY - rect.top) / rect.height - 0.5;
  refs.slideStage.style.setProperty('--parallax-x', (x * 10) + 'px');
  refs.slideStage.style.setProperty('--parallax-y', (y * 5) + 'px');
});

/* ─── Init ─── */

initDeckSelect();
renderCurrentSlide();
