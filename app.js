const presentations = {
  "protolab": {
    "title": "FS ProtoLab",
    "context": "Audience: Account Executives",
    "slides": [
      {
        "type": "people",
        "kicker": "Who Is FS ProtoLab",
        "title": "Meet your FS ProtoLab Team!",
        "body": "The team responsible for designing and delivering FS prototypes. We bring expertise across prototyping, design, data, systems integration, and customer experience to produce high-impact, insight-driven solutions.",
        "groups": [
          {
            "label": "The Team",
            "members": [
              { "name": "Nathan Jewell", "role": "Program Lead" },
              { "name": "Jenna Dorsey", "role": "Prototyping Specialist" },
              { "name": "Steve Sutanto", "role": "Design Specialist" },
              { "name": "Emerson Beck", "role": "Team Lead" },
              { "name": "Scott Florida", "role": "Team Lead" },
              { "name": "Anna Lam", "role": "Prototyping Specialist" }
            ]
          },
          {
            "label": "Executive Sponsors",
            "members": [
              { "name": "Jai Oberoi", "role": "Data Liaison" },
              { "name": "Hannah Keel", "role": "SI Liaison" },
              { "name": "Peyton Green", "role": "CX Liaison" }
            ]
          }
        ],
        "notes": "Introduce the team by name. Highlight cross-practice liaison coverage across Data, SI, and CX."
      },
      {
        "type": "hero",
        "kicker": "What Is FS ProtoLab",
        "title": "We help AEs meet customers with a clear, compelling point of view.",
        "body": "The FS ProtoLab is a rapid prototyping team that partners with Financial Services to strengthen sales engagement. We create high-fidelity, actionable prototypes that surface meaningful solutions and drive momentum.",
        "metrics": [
          { "value": "Real Code", "label": "fully interactive prototypes" },
          { "value": "Curated Data", "label": "crafted to tell any story" },
          { "value": "1-Week Sprints", "label": "iterative delivery cadence" }
        ],
        "cards": [
          {
            "title": "Targeted Outcomes",
            "body": "Clear value storytelling, stronger differentiation in competitive deals, more confident internal champions, faster prospect alignment, and higher conversion rates."
          },
          {
            "title": "How It Works",
            "body": "AM teams identify needs \u2192 submit a request \u2192 AE team reviews & prioritizes \u2192 ProtoLab solicits requirements \u2192 we build & iterate collaboratively \u2192 AM team pitches to client."
          }
        ],
        "notes": "Key message: we build interactive, real-code prototypes using thoughtfully crafted data, so the value is clear and the decision is obvious."
      },
      {
        "type": "timeline",
        "kicker": "Delivery Model",
        "title": "A delivery model to get us started.",
        "body": "We iterate in 1-week sprints. Responsibilities are shared across ProtoLab, AM teams, and the eventual project team.",
        "steps": [
          {
            "title": "Intake & De-Duplication",
            "body": "Identify opportunities to WOW prospects with a prototype, validate against existing work to avoid duplication, and share with Scott, Emerson, and Nathan."
          },
          {
            "title": "Review & Prioritize",
            "body": "Prioritize prototype opportunities based on opportunity value and deadline. We partner with AEs when tradeoff decisions need to be made."
          },
          {
            "title": "Build",
            "body": "Build a convincing, resilient prototype with realistic data and a smooth narrative flow. Collaborate with ProtoLab analysts and technical liaisons."
          },
          {
            "title": "Pitch Preparation",
            "body": "Prepare any non-prototype materials required to support the pitch. ProtoLab team is happy to demo the prototype if helpful."
          },
          {
            "title": "Pitch",
            "body": "Present and wow the prospect. ProtoLab team can join to support the demo of the prototype."
          },
          {
            "title": "Productize",
            "body": "If a client shows interest, partner with leaders across SI, D&A, MC, and CX to identify and stand up a delivery team to productize the prototype."
          }
        ],
        "notes": "Walk through the end-to-end flow. Emphasize that ProtoLab handles the build, but this is a true partnership with the AM team throughout."
      },
      {
        "type": "cta",
        "kicker": "Ideation",
        "title": "What should we build together?",
        "body": "We want to partner with you to identify prototypes we can pilot. Ideally a prototype would be a direct response to a customer need and have some flexibility in delivery timeline. To help us brainstorm:",
        "items": [
          {
            "title": "Identify Executive Tensions",
            "body": "Start with what your contacts are directly accountable for but lack clear visibility, confidence, or speed to manage effectively. These tensions often show up as hesitation, escalation, or repeated discussion without resolution."
          },
          {
            "title": "Surface Blind Spots",
            "body": "Look for areas where leaders believe they understand what is happening, but the reality is fragmented or inconsistent across teams. These gaps only become visible when something breaks."
          },
          {
            "title": "Shift the Perspective",
            "body": "Consider whether the opportunity is not improving how a problem is being solved, but reframing what problem is being solved in the first place. A different lens can immediately change how decisions are made."
          },
          {
            "title": "Compress Complexity",
            "body": "Identify situations that currently require multiple meetings, long decks, or deep tribal knowledge to understand. Imagine what could be made clear in a single interactive view."
          },
          {
            "title": "Create Conversation Pull",
            "body": "A strong prototype should naturally prompt follow-up questions and invite exploration. The goal is not completeness, but momentum toward a deeper conversation about what is possible."
          }
        ],
        "notes": "This is the interactive discussion slide. Invite the audience to think out loud and brainstorm real client opportunities."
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

var appState = {
  currentDeckKey: "protolab",
  currentSlide: 0,
  showNotes: false
};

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
      return '<article class="card"><h3>' + item.title + '</h3><p>' + item.body + '</p></article>';
    }).join("") + '</div>';
}

function timeline(steps) {
  steps = steps || [];
  return '<div class="timeline">' +
    steps.map(function(step, i) {
      return '<article class="timeline-item"><h3>' + (i + 1) + '. ' + step.title + '</h3><p>' + step.body + '</p></article>';
    }).join("") + '</div>';
}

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
        return '<article class="person-card">' +
          '<div class="person-avatar">' + initials + '</div>' +
          '<h3>' + m.name + '</h3>' +
          '<p class="person-role">' + m.role + '</p></article>';
      }).join("") + '</div>';
    return label + cards;
  }).join("");
}

function slideBody(slide) {
  switch (slide.type) {
    case "hero":
      return '<div class="hero-grid">' + metricGrid(slide.metrics) + cardsGrid(slide.cards) + '</div>';
    case "cards":
    case "cta":
      return cardsGrid(slide.items);
    case "timeline":
      return timeline(slide.steps);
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
  refs.deckContext.textContent = deck.title + " | " + deck.context;
  refs.slideCounter.textContent = "Slide " + (appState.currentSlide + 1) + " of " + deck.slides.length;
  refs.progressFill.style.width = ((appState.currentSlide + 1) / deck.slides.length * 100) + "%";
  var notesClass = appState.showNotes ? "notes visible" : "notes";
  refs.slideStage.innerHTML =
    '<article class="slide-surface"><header class="slide-header">' +
    '<p class="kicker">' + (slide.kicker || "") + '</p>' +
    '<h2>' + slide.title + '</h2>' +
    '<p>' + (slide.body || "") + '</p></header>' +
    slideBody(slide) +
    (slide.notes ? '<aside class="' + notesClass + '"><strong>Speaker note:</strong> ' + slide.notes + '</aside>' : '') +
    '</article>';
  refs.prevBtn.disabled = appState.currentSlide === 0;
  refs.nextBtn.disabled = appState.currentSlide === deck.slides.length - 1;
  renderAgenda(deck);
}

function goToSlide(index) {
  var deck = presentations[appState.currentDeckKey];
  appState.currentSlide = Math.max(0, Math.min(index, deck.slides.length - 1));
  renderCurrentSlide();
}

function moveSlide(dir) {
  goToSlide(appState.currentSlide + dir);
}

refs.deckSelect.addEventListener("change", function(e) {
  appState.currentDeckKey = e.target.value;
  appState.currentSlide = 0;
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
});

initDeckSelect();
renderCurrentSlide();
