/* ==========================================================================
   StudyAI – Vanilla JavaScript Interactions
   Simple, beginner-friendly code with no frameworks or backend needed.
   ========================================================================== */

// ---------- 1. Header Scroll Effect & Active Nav Highlight ----------
const siteHeader = document.getElementById("siteHeader");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

function updateHeaderOnScroll() {
  if (window.scrollY > 12) {
    siteHeader.classList.add("scrolled");
  } else {
    siteHeader.classList.remove("scrolled");
  }

  let currentSectionId = "home";
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      currentSectionId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("active", href === `#${currentSectionId}`);
  });
}

window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

// ---------- 2. Mobile Navigation Menu ----------
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

function closeMobileMenu() {
  mobileMenuBtn.classList.remove("is-open");
  mobileNav.classList.remove("is-open");
  mobileMenuBtn.setAttribute("aria-expanded", "false");
}

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("is-open");
  mobileMenuBtn.classList.toggle("is-open", isOpen);
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

mobileNav.querySelectorAll("a, button").forEach((el) => {
  el.addEventListener("click", closeMobileMenu);
});

// ---------- 3. Interactive Preview Tabs & Feature Card Links ----------
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanes = document.querySelectorAll(".tab-pane");
const featureCards = document.querySelectorAll(".feature-card[data-preview-target]");
const previewPanel = document.getElementById("interactivePreview");

function switchPreviewTab(targetName) {
  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.tab === targetName;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  tabPanes.forEach((pane) => {
    const isActive = pane.id === `pane-${targetName}`;
    pane.classList.toggle("active", isActive);
    pane.hidden = !isActive;
  });

  featureCards.forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.previewTarget === targetName);
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    switchPreviewTab(btn.dataset.tab);
  });
});

featureCards.forEach((card) => {
  const handleSelect = () => {
    switchPreviewTab(card.dataset.previewTarget);
    previewPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  card.addEventListener("click", handleSelect);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleSelect();
    }
  });
});

// ---------- 4. Demo Tab 1: AI Summary Generator ----------
const summaryData = {
  bullets: [
    {
      label: "Purpose:",
      text: "Cells break down glucose in the presence of oxygen to produce ATP, the usable energy currency of life."
    },
    {
      label: "Three Main Stages:",
      text: "Glycolysis (in cytoplasm), the Krebs cycle (mitochondrial matrix), and the electron transport chain (inner membrane)."
    },
    {
      label: "Exam Reminder:",
      text: "The electron transport chain generates the largest share of ATP using oxygen as the final electron acceptor."
    }
  ],
  definitions: [
    {
      term: "ATP",
      definition: "Adenosine triphosphate, the molecule that stores and transfers quick energy inside cells."
    },
    {
      term: "Glycolysis",
      definition: "The first stage that splits one glucose molecule into two pyruvate molecules without needing oxygen."
    },
    {
      term: "Mitochondria",
      definition: "Organelles where the Krebs cycle and oxidative phosphorylation produce most cellular energy."
    }
  ]
};

const summaryOutput = document.getElementById("summaryOutput");
const modeButtons = document.querySelectorAll(".mode-btn");

function renderSummary(mode) {
  summaryOutput.innerHTML = "";

  if (mode === "bullets") {
    const list = document.createElement("ul");
    list.className = "summary-list";
    summaryData.bullets.forEach((item) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${item.label} `;
      li.appendChild(strong);
      li.appendChild(document.createTextNode(item.text));
      list.appendChild(li);
    });
    summaryOutput.appendChild(list);
  } else {
    const grid = document.createElement("dl");
    grid.className = "term-grid";
    summaryData.definitions.forEach((item) => {
      const card = document.createElement("div");
      card.className = "term-item";
      const dt = document.createElement("dt");
      dt.textContent = item.term;
      const dd = document.createElement("dd");
      dd.textContent = item.definition;
      card.appendChild(dt);
      card.appendChild(dd);
      grid.appendChild(card);
    });
    summaryOutput.appendChild(grid);
  }
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    modeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderSummary(btn.dataset.summaryMode);
  });
});

renderSummary("bullets");

// ---------- 5. Demo Tab 2: Smart Flashcards ----------
const flashcards = [
  {
    question: "Where does glycolysis take place inside a cell?",
    answer: "In the cytoplasm, outside the mitochondria."
  },
  {
    question: "What is the main advantage of active recall while studying?",
    answer: "Retrieving answers from memory strengthens long-term retention better than rereading notes."
  },
  {
    question: "Which stage of aerobic respiration produces the most ATP?",
    answer: "The electron transport chain (oxidative phosphorylation)."
  }
];

let currentCardIndex = 0;
const flashcardBtn = document.getElementById("flashcardBtn");
const flashcardQuestion = document.getElementById("flashcardQuestion");
const flashcardAnswer = document.getElementById("flashcardAnswer");
const cardCounter = document.getElementById("cardCounter");
const prevCardBtn = document.getElementById("prevCardBtn");
const nextCardBtn = document.getElementById("nextCardBtn");

function updateFlashcard() {
  const card = flashcards[currentCardIndex];
  flashcardBtn.classList.remove("is-flipped");
  flashcardQuestion.textContent = card.question;
  flashcardAnswer.textContent = card.answer;
  cardCounter.textContent = `${currentCardIndex + 1} of ${flashcards.length}`;
}

flashcardBtn.addEventListener("click", () => {
  flashcardBtn.classList.toggle("is-flipped");
});

prevCardBtn.addEventListener("click", () => {
  currentCardIndex = (currentCardIndex - 1 + flashcards.length) % flashcards.length;
  updateFlashcard();
});

nextCardBtn.addEventListener("click", () => {
  currentCardIndex = (currentCardIndex + 1) % flashcards.length;
  updateFlashcard();
});

updateFlashcard();

// ---------- 6. Demo Tab 3: AI Quiz Generator ----------
const quizQuestions = [
  {
    question: "Which molecule acts as the primary energy currency inside cells?",
    options: ["DNA", "ATP", "Glucose", "Oxygen"],
    correctIndex: 1,
    explanation: "ATP (adenosine triphosphate) stores and supplies quick energy for cellular work."
  },
  {
    question: "Which study habit helps prevent last-minute exam cramming?",
    options: [
      "Highlighting the entire textbook",
      "Rereading one chapter five times",
      "Spreading topics across a daily schedule",
      "Studying without practice questions"
    ],
    correctIndex: 2,
    explanation: "Spaced, scheduled revision gives your memory time to consolidate concepts before exam day."
  }
];

let quizIndex = 0;
let quizScore = 0;

const quizQuestionEl = document.getElementById("quizQuestion");
const quizOptionsEl = document.getElementById("quizOptions");
const quizFeedbackEl = document.getElementById("quizFeedback");
const quizScoreEl = document.getElementById("quizScore");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const resetQuizBtn = document.getElementById("resetQuizBtn");

function renderQuizQuestion() {
  const current = quizQuestions[quizIndex];
  quizQuestionEl.textContent = current.question;
  quizFeedbackEl.textContent = "";
  quizOptionsEl.innerHTML = "";
  nextQuestionBtn.hidden = true;
  resetQuizBtn.hidden = true;
  quizScoreEl.textContent = `Score: ${quizScore} / ${quizQuestions.length}`;

  current.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-option";
    button.textContent = optionText;
    button.addEventListener("click", () => handleQuizAnswer(index, button));
    quizOptionsEl.appendChild(button);
  });
}

function handleQuizAnswer(selectedIndex, clickedBtn) {
  const current = quizQuestions[quizIndex];
  const allOptions = quizOptionsEl.querySelectorAll(".quiz-option");

  allOptions.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === current.correctIndex) {
      btn.classList.add("is-correct");
    }
  });

  if (selectedIndex === current.correctIndex) {
    quizScore += 1;
    quizFeedbackEl.textContent = `Correct! ${current.explanation}`;
  } else {
    clickedBtn.classList.add("is-wrong");
    quizFeedbackEl.textContent = `Not quite. ${current.explanation}`;
  }

  quizScoreEl.textContent = `Score: ${quizScore} / ${quizQuestions.length}`;

  if (quizIndex < quizQuestions.length - 1) {
    nextQuestionBtn.hidden = false;
  } else {
    resetQuizBtn.hidden = false;
  }
}

nextQuestionBtn.addEventListener("click", () => {
  quizIndex += 1;
  renderQuizQuestion();
});

resetQuizBtn.addEventListener("click", () => {
  quizIndex = 0;
  quizScore = 0;
  renderQuizQuestion();
});

renderQuizQuestion();

// ---------- 7. Demo Tab 4: Personalized Study Planner ----------
const studyTasks = [
  { id: 1, title: "Read Chapter 4 Summary Notes (Cell Respiration)", time: "25 min", done: true },
  { id: 2, title: "Review 15 Biology Smart Flashcards", time: "20 min", done: false },
  { id: 3, title: "Complete Practice Quiz on Data Structures", time: "30 min", done: false },
  { id: 4, title: "Summarize Lecture 7 Calculus Formulas", time: "25 min", done: false }
];

const plannerList = document.getElementById("plannerList");
const plannerProgressText = document.getElementById("plannerProgressText");
const plannerProgressFill = document.getElementById("plannerProgressFill");

function renderPlanner() {
  plannerList.innerHTML = "";
  let completedCount = 0;

  studyTasks.forEach((task) => {
    if (task.done) completedCount += 1;

    const li = document.createElement("li");
    li.className = `planner-item${task.done ? " is-done" : ""}`;

    const label = document.createElement("label");
    label.className = "planner-item-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "planner-checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      renderPlanner();
    });

    const title = document.createElement("span");
    title.className = "planner-task";
    title.textContent = task.title;

    label.appendChild(checkbox);
    label.appendChild(title);

    const time = document.createElement("span");
    time.className = "planner-time";
    time.textContent = task.time;

    li.appendChild(label);
    li.appendChild(time);
    plannerList.appendChild(li);
  });

  const percent = (completedCount / studyTasks.length) * 100;
  plannerProgressText.textContent = `${completedCount} of ${studyTasks.length} completed`;
  plannerProgressFill.style.width = "100%";
  plannerProgressFill.style.transform = `scaleX(${percent / 100})`;
}

renderPlanner();

// ---------- 8. Login / Sign Up Modal ----------
const authModal = document.getElementById("authModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const doneModalBtn = document.getElementById("doneModalBtn");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const nameFieldGroup = document.getElementById("nameFieldGroup");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const modalSubmitBtn = document.getElementById("modalSubmitBtn");
const authForm = document.getElementById("authForm");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");
const successTitle = document.getElementById("successTitle");
const successMessage = document.getElementById("successMessage");
const modalSwitch = document.getElementById("modalSwitch");
const switchModeBtn = document.getElementById("switchModeBtn");

let currentAuthMode = "signup";

function setAuthMode(mode) {
  currentAuthMode = mode;
  formError.textContent = "";
  authForm.hidden = false;
  formSuccess.hidden = true;
  modalSwitch.hidden = false;

  if (mode === "login") {
    modalTitle.textContent = "Welcome back to StudyAI";
    modalSubtitle.textContent = "Demo preview only — no backend or database is connected yet.";
    nameFieldGroup.hidden = true;
    passwordInput.setAttribute("autocomplete", "current-password");
    modalSubmitBtn.textContent = "Login";
    modalSwitch.firstChild.textContent = "New to StudyAI? ";
    switchModeBtn.textContent = "Get Started";
  } else {
    modalTitle.textContent = "Create your StudyAI account";
    modalSubtitle.textContent = "Demo preview only — no backend or database is connected yet.";
    nameFieldGroup.hidden = false;
    passwordInput.setAttribute("autocomplete", "new-password");
    modalSubmitBtn.textContent = "Create Account";
    modalSwitch.firstChild.textContent = "Already have an account? ";
    switchModeBtn.textContent = "Login";
  }
}

function openModal(mode) {
  setAuthMode(mode);
  authModal.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => {
    if (mode === "signup") {
      fullNameInput.focus();
    } else {
      emailInput.focus();
    }
  }, 50);
}

function closeModal() {
  authModal.hidden = true;
  document.body.style.overflow = "";
  authForm.reset();
  formError.textContent = "";
  passwordInput.type = "password";
  togglePasswordBtn.textContent = "Show";
}

document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openModal(trigger.dataset.openModal);
  });
});

closeModalBtn.addEventListener("click", closeModal);
doneModalBtn.addEventListener("click", closeModal);

authModal.addEventListener("click", (event) => {
  if (event.target === authModal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !authModal.hidden) {
    closeModal();
  }
});

switchModeBtn.addEventListener("click", () => {
  setAuthMode(currentAuthMode === "login" ? "signup" : "login");
});

togglePasswordBtn.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePasswordBtn.textContent = isPassword ? "Hide" : "Show";
  togglePasswordBtn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
});

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.textContent = "";

  const name = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (currentAuthMode === "signup" && name.length < 2) {
    formError.textContent = "Please enter your full name.";
    fullNameInput.focus();
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formError.textContent = "Please enter a valid email address.";
    emailInput.focus();
    return;
  }

  if (password.length < 6) {
    formError.textContent = "Password must be at least 6 characters.";
    passwordInput.focus();
    return;
  }

  // Show demo confirmation (no backend/database yet)
  authForm.hidden = true;
  modalSwitch.hidden = true;
  formSuccess.hidden = false;

  if (currentAuthMode === "signup") {
    successTitle.textContent = `Welcome, ${name}!`;
    successMessage.textContent =
      "Your StudyAI landing page demo is ready. No backend or database is connected in this prototype.";
  } else {
    successTitle.textContent = "Login preview complete";
    successMessage.textContent = `Signed in as ${email} for demonstration purposes. No backend or database is connected yet.`;
  }
});
