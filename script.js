/* =========================================================
   AI Student Assistant — JavaScript
   Simple, beginner-friendly logic using localStorage
   ========================================================= */

// ---------- 1. Storage Keys & Sample Student Data ----------
const STORAGE_KEYS = {
  tasks: "aiStudent_tasks",
  notes: "aiStudent_notes",
  chat: "aiStudent_chat",
  quizStats: "aiStudent_quizStats",
};

// Format a local date offset as YYYY-MM-DD for default task dates
function getOffsetDate(daysFromToday) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const DEFAULT_TASKS = [
  {
    id: 1,
    title: "Complete HTML & CSS portfolio layout",
    subject: "Computer Science",
    priority: "High",
    due: getOffsetDate(0),
    completed: true,
  },
  {
    id: 2,
    title: "Solve Calculus practice set (Questions 1–10)",
    subject: "Mathematics",
    priority: "High",
    due: getOffsetDate(1),
    completed: false,
  },
  {
    id: 3,
    title: "Review Newton's Laws summary notes",
    subject: "Physics",
    priority: "Medium",
    due: getOffsetDate(2),
    completed: false,
  },
  {
    id: 4,
    title: "Outline English presentation slides",
    subject: "English",
    priority: "Low",
    due: getOffsetDate(4),
    completed: false,
  },
];

const DEFAULT_NOTES = [
  {
    id: 101,
    title: "HTML, CSS & JavaScript Roles",
    subject: "Computer Science",
    content:
      "• HTML builds the structure of a web page.\n• CSS controls colors, layout, and responsive design.\n• JavaScript adds interactivity like chat, tasks, and quizzes.",
    date: "Sample Note",
  },
  {
    id: 102,
    title: "Pomodoro Study Method",
    subject: "Study Tips",
    content:
      "1. Pick one clear study task.\n2. Focus for 25 minutes without distractions.\n3. Take a 5-minute break.\n4. After 4 rounds, take a longer 20-minute rest.",
    date: "Sample Note",
  },
  {
    id: 103,
    title: "Calculus Derivative Basics",
    subject: "Mathematics",
    content:
      "• Power rule: d/dx (x^n) = n * x^(n - 1)\n• Derivative of a constant is always 0.\n• Remember to check signs carefully when applying the chain rule!",
    date: "Sample Note",
  },
];

const DEFAULT_CHAT = [
  {
    sender: "bot",
    text: "Hi! I'm StudyBot, your AI Student Assistant 👋\nAsk me about study tips, time management, exams, HTML/CSS/JavaScript, math, or note-taking!",
    time: "Welcome",
  },
];

const QUIZ_QUESTIONS = [
  {
    category: "Web Development",
    question: "Which language is used to structure the content of a website?",
    options: ["CSS", "HTML", "JavaScript", "SQL"],
    answer: 1,
    explanation: "HTML (HyperText Markup Language) creates the structure and elements of a web page.",
  },
  {
    category: "Web Development",
    question: "Which CSS property is commonly used to change the text color?",
    options: ["font-color", "text-style", "color", "background"],
    answer: 2,
    explanation: "The CSS property 'color' sets the foreground text color of an element.",
  },
  {
    category: "Study Skills",
    question: "In the Pomodoro Technique, how long is one standard focus session?",
    options: ["10 minutes", "25 minutes", "60 minutes", "90 minutes"],
    answer: 1,
    explanation: "One Pomodoro session is 25 minutes of focused work followed by a 5-minute break.",
  },
  {
    category: "Programming",
    question: "In JavaScript, which keyword declares a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2,
    explanation: "'const' creates a read-only reference, so the variable cannot be reassigned.",
  },
  {
    category: "Computer Science",
    question: "What does 'localStorage' allow a website to do?",
    options: [
      "Store small data directly in the user's browser",
      "Host a website on a cloud server",
      "Compile JavaScript into C++",
      "Send emails automatically",
    ],
    answer: 0,
    explanation: "localStorage saves key-value data right inside the browser even after refreshing the page.",
  },
  {
    category: "Mathematics",
    question: "What is the derivative of x² with respect to x?",
    options: ["x", "2x", "x²", "2"],
    answer: 1,
    explanation: "Using the power rule d/dx(x^n) = n*x^(n-1), the derivative of x² is 2x.",
  },
];

// Keyword-based smart responses for the demo AI Chat
const AI_RESPONSES = [
  {
    keywords: ["hello", "hi", "hey", "good morning", "good evening"],
    reply:
      "Hello! Ready to have a productive study session? 😊\nYou can ask me for exam tips, coding explanations, or help managing your daily schedule.",
  },
  {
    keywords: ["exam", "study tip", "revision", "memorize", "test"],
    reply:
      "Here are 4 proven exam study tips:\n1. Start early with short daily sessions instead of cramming.\n2. Use active recall (quiz yourself without looking at notes).\n3. Teach the topic out loud in simple words.\n4. Get 7–8 hours of sleep before exam day!",
  },
  {
    keywords: ["time", "schedule", "procrastinat", "pomodoro", "focus", "routine"],
    reply:
      "Try this simple time-management routine:\n• Write your top 3 tasks in the Study Planner below.\n• Study in 25-minute Pomodoro blocks with 5-minute breaks.\n• Silence phone notifications while studying.\n• Finish the hardest task first when your energy is high!",
  },
  {
    keywords: ["html", "css", "javascript", "js", "web"],
    reply:
      "Think of a website like a house:\n• HTML = the walls and rooms (structure).\n• CSS = the paint and furniture (colors, layout, style).\n• JavaScript = the electricity and buttons (interactivity & logic).\nTogether, they power every modern website!",
  },
  {
    keywords: ["note", "cornell", "summary"],
    reply:
      "Tips for writing better study notes:\n• Keep sentences short and use bullet points.\n• Write key terms and formulas in your own words.\n• Try the Cornell method: cues on the left, notes on the right, summary at the bottom.\n• Save your best summaries in the Notes section below!",
  },
  {
    keywords: ["loop", "variable", "function", "array", "coding", "program", "python"],
    reply:
      "Quick programming refresher:\n• Variable: stores a value (like a labeled box).\n• Loop: repeats code automatically until a condition ends.\n• Function: a reusable block of code that does one job.\n• Array: an ordered list of values.\nPractice by building small mini-projects!",
  },
  {
    keywords: ["math", "calculus", "algebra", "equation", "derivative"],
    reply:
      "Math gets much easier with daily practice:\n• Solve 3–5 problems every day instead of only reading solutions.\n• Write down every step neatly to avoid sign mistakes.\n• Review formulas before starting homework.\nTry saving key formulas inside the Notes section!",
  },
  {
    keywords: ["stress", "tired", "anxious", "overwhelm", "break", "burnout"],
    reply:
      "It's completely normal to feel overwhelmed during college! 💙\nTake a 5-minute stretch, drink some water, and break your work into one tiny step. Progress beats perfection every time.",
  },
  {
    keywords: ["thank", "awesome", "great", "helpful", "cool"],
    reply:
      "You're very welcome! Keep up the great work — you've got this! Let me know if you have another question.",
  },
];

// ---------- 2. App State ----------
let tasks = [];
let notes = [];
let chatHistory = [];
let quizStats = { quizzesTaken: 0, bestPercent: null };
let currentFilter = "all";

// Quiz session state
let currentQuestionIndex = 0;
let quizScore = 0;
let userQuizAnswers = [];

// ---------- 3. Helper Functions ----------
function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage quota issues gracefully in demo mode
  }
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function getCurrentTimeLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatReadableDate(dateStr) {
  if (!dateStr) return "No due date";
  const parsed = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString([], { month: "short", day: "numeric" });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ---------- 4. Navigation & Scroll Highlight ----------
function setupNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a link is clicked
  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Highlight active navigation item on scroll
  window.addEventListener("scroll", () => {
    let currentId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        currentId = section.getAttribute("id");
      }
    });

    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  });
}

// ---------- 5. Dashboard Updater ----------
function updateDashboard() {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const percent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  document.getElementById("statTasks").textContent = `${completedTasks} / ${totalTasks}`;
  document.getElementById("taskProgressBar").style.width = `${percent}%`;
  document.getElementById("statNotes").textContent = String(notes.length);
  document.getElementById("statQuizzes").textContent = String(quizStats.quizzesTaken);
  document.getElementById("statBestScore").textContent =
    quizStats.bestPercent === null ? "—" : `${quizStats.bestPercent}%`;
}

// ---------- 6. AI Chat Assistant ----------
function getBotReply(question) {
  const cleaned = question.toLowerCase().trim();

  for (const item of AI_RESPONSES) {
    if (item.keywords.some((keyword) => cleaned.includes(keyword))) {
      return item.reply;
    }
  }

  return (
    `Great question about "${question}"!\n` +
    "Here is a quick way to tackle it:\n" +
    "1. Break the topic into 2–3 smaller concepts.\n" +
    "2. Write down what you already know in your Notes.\n" +
    "3. Practice with one example problem or self-quiz.\n\n" +
    "Try asking me about exams, time management, HTML/CSS/JS, math, or note-taking!"
  );
}

function renderChat() {
  const chatMessages = document.getElementById("chatMessages");
  chatMessages.innerHTML = "";

  chatHistory.forEach((msg) => {
    const wrapper = document.createElement("div");
    wrapper.className = `message ${msg.sender}`;

    const avatar = msg.sender === "user" ? "🎓" : "🤖";
    wrapper.innerHTML = `
      <div class="message-avatar" aria-hidden="true">${avatar}</div>
      <div class="message-bubble">
        <div class="message-text">${escapeHTML(msg.text)}</div>
        <span class="message-time">${escapeHTML(msg.time)}</span>
      </div>
    `;
    chatMessages.appendChild(wrapper);
  });

  // Scroll to the newest message
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendChatMessage(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  chatHistory.push({
    sender: "user",
    text: trimmed,
    time: getCurrentTimeLabel(),
  });
  saveToStorage(STORAGE_KEYS.chat, chatHistory);
  renderChat();

  // Short delay so the bot reply feels natural
  setTimeout(() => {
    chatHistory.push({
      sender: "bot",
      text: getBotReply(trimmed),
      time: getCurrentTimeLabel(),
    });
    saveToStorage(STORAGE_KEYS.chat, chatHistory);
    renderChat();
  }, 400);
}

function setupChat() {
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const clearChatBtn = document.getElementById("clearChatBtn");
  const promptChips = document.querySelectorAll(".prompt-chip");

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendChatMessage(chatInput.value);
    chatInput.value = "";
  });

  promptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      sendChatMessage(chip.dataset.prompt);
    });
  });

  clearChatBtn.addEventListener("click", () => {
    chatHistory = structuredClone(DEFAULT_CHAT);
    saveToStorage(STORAGE_KEYS.chat, chatHistory);
    renderChat();
    showToast("Chat history cleared");
  });

  renderChat();
}

// ---------- 7. Study Planner ----------
function renderTasks() {
  const taskList = document.getElementById("taskList");
  const pendingCount = tasks.filter((t) => !t.completed).length;
  document.getElementById("pendingCount").textContent =
    `${pendingCount} pending ${pendingCount === 1 ? "task" : "tasks"}`;

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "pending") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `
      <li class="empty-state">
        No tasks found in this view. Add a new study task to get started!
      </li>
    `;
    updateDashboard();
    return;
  }

  taskList.innerHTML = "";
  filteredTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item ${task.completed ? "completed" : ""}`;

    const priorityClass = `priority-${task.priority.toLowerCase()}`;
    item.innerHTML = `
      <div class="task-left">
        <input
          type="checkbox"
          class="task-checkbox"
          data-id="${task.id}"
          ${task.completed ? "checked" : ""}
          aria-label="Mark ${escapeHTML(task.title)} as completed"
        />
        <div class="task-content">
          <div class="task-title">${escapeHTML(task.title)}</div>
          <div class="task-meta">
            <span class="subject-badge">${escapeHTML(task.subject)}</span>
            <span class="priority-badge ${priorityClass}">${escapeHTML(task.priority)}</span>
            <span class="task-due">📅 ${escapeHTML(formatReadableDate(task.due))}</span>
          </div>
        </div>
      </div>
      <button type="button" class="icon-btn delete" data-delete-id="${task.id}" aria-label="Delete task">
        Delete
      </button>
    `;

    taskList.appendChild(item);
  });

  updateDashboard();
}

function setupPlanner() {
  const taskForm = document.getElementById("taskForm");
  const taskTitle = document.getElementById("taskTitle");
  const taskSubject = document.getElementById("taskSubject");
  const taskPriority = document.getElementById("taskPriority");
  const taskDue = document.getElementById("taskDue");
  const taskList = document.getElementById("taskList");
  const filterButtons = document.querySelectorAll(".filter-btn");

  // Default date input to today
  taskDue.value = getOffsetDate(0);

  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = taskTitle.value.trim();
    if (!title) return;

    const newTask = {
      id: Date.now(),
      title,
      subject: taskSubject.value,
      priority: taskPriority.value,
      due: taskDue.value,
      completed: false,
    };

    tasks.unshift(newTask);
    saveToStorage(STORAGE_KEYS.tasks, tasks);
    taskTitle.value = "";
    taskDue.value = getOffsetDate(0);
    renderTasks();
    showToast("Task added to your planner!");
  });

  // Toggle completed status or delete task using event delegation
  taskList.addEventListener("change", (event) => {
    if (!event.target.matches(".task-checkbox")) return;
    const id = Number(event.target.dataset.id);
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    task.completed = event.target.checked;
    saveToStorage(STORAGE_KEYS.tasks, tasks);
    renderTasks();
    showToast(task.completed ? "Task completed! Great job 🎉" : "Task marked as pending");
  });

  taskList.addEventListener("click", (event) => {
    const deleteBtn = event.target.closest("[data-delete-id]");
    if (!deleteBtn) return;
    const id = Number(deleteBtn.dataset.deleteId);

    tasks = tasks.filter((t) => t.id !== id);
    saveToStorage(STORAGE_KEYS.tasks, tasks);
    renderTasks();
    showToast("Task deleted");
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderTasks();
    });
  });

  renderTasks();
}

// ---------- 8. Notes Section ----------
function renderNotes(searchQuery = "") {
  const notesGrid = document.getElementById("notesGrid");
  const query = searchQuery.toLowerCase().trim();

  const filteredNotes = notes.filter((note) => {
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query) ||
      note.subject.toLowerCase().includes(query)
    );
  });

  document.getElementById("notesCount").textContent =
    `${notes.length} ${notes.length === 1 ? "note" : "notes"}`;

  if (filteredNotes.length === 0) {
    notesGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        No notes match your search. Write a new note to save your ideas!
      </div>
    `;
    updateDashboard();
    return;
  }

  notesGrid.innerHTML = "";
  filteredNotes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "note-card";
    card.innerHTML = `
      <div class="note-card-top">
        <span class="subject-badge">${escapeHTML(note.subject)}</span>
        <span class="note-date">${escapeHTML(note.date)}</span>
      </div>
      <h4 class="note-title">${escapeHTML(note.title)}</h4>
      <p class="note-body">${escapeHTML(note.content)}</p>
      <div class="note-actions">
        <button type="button" class="icon-btn" data-edit-note="${note.id}">Edit</button>
        <button type="button" class="icon-btn delete" data-delete-note="${note.id}">Delete</button>
      </div>
    `;
    notesGrid.appendChild(card);
  });

  updateDashboard();
}

function setupNotes() {
  const noteForm = document.getElementById("noteForm");
  const noteEditId = document.getElementById("noteEditId");
  const noteTitle = document.getElementById("noteTitle");
  const noteSubject = document.getElementById("noteSubject");
  const noteContent = document.getElementById("noteContent");
  const noteFormTitle = document.getElementById("noteFormTitle");
  const saveNoteBtn = document.getElementById("saveNoteBtn");
  const cancelEditBtn = document.getElementById("cancelEditBtn");
  const noteSearch = document.getElementById("noteSearch");
  const notesGrid = document.getElementById("notesGrid");

  function resetNoteForm() {
    noteEditId.value = "";
    noteForm.reset();
    noteFormTitle.textContent = "Write a New Note";
    saveNoteBtn.textContent = "Save Note";
    cancelEditBtn.classList.add("hidden");
  }

  noteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();
    if (!title || !content) return;

    const todayLabel = new Date().toLocaleDateString([], { month: "short", day: "numeric" });

    if (noteEditId.value) {
      const id = Number(noteEditId.value);
      const existing = notes.find((n) => n.id === id);
      if (existing) {
        existing.title = title;
        existing.subject = noteSubject.value;
        existing.content = content;
        existing.date = `Updated ${todayLabel}`;
      }
      showToast("Note updated!");
    } else {
      notes.unshift({
        id: Date.now(),
        title,
        subject: noteSubject.value,
        content,
        date: todayLabel,
      });
      showToast("Note saved successfully!");
    }

    saveToStorage(STORAGE_KEYS.notes, notes);
    resetNoteForm();
    renderNotes(noteSearch.value);
  });

  cancelEditBtn.addEventListener("click", resetNoteForm);

  noteSearch.addEventListener("input", () => {
    renderNotes(noteSearch.value);
  });

  notesGrid.addEventListener("click", (event) => {
    const editBtn = event.target.closest("[data-edit-note]");
    const deleteBtn = event.target.closest("[data-delete-note]");

    if (editBtn) {
      const id = Number(editBtn.dataset.editNote);
      const note = notes.find((n) => n.id === id);
      if (!note) return;

      noteEditId.value = String(note.id);
      noteTitle.value = note.title;
      noteSubject.value = note.subject;
      noteContent.value = note.content;
      noteFormTitle.textContent = "Edit Note";
      saveNoteBtn.textContent = "Update Note";
      cancelEditBtn.classList.remove("hidden");
      noteTitle.focus();
      return;
    }

    if (deleteBtn) {
      const id = Number(deleteBtn.dataset.deleteNote);
      notes = notes.filter((n) => n.id !== id);
      saveToStorage(STORAGE_KEYS.notes, notes);
      if (Number(noteEditId.value) === id) {
        resetNoteForm();
      }
      renderNotes(noteSearch.value);
      showToast("Note deleted");
    }
  });

  renderNotes();
}

// ---------- 9. Quiz Section ----------
function loadQuestion() {
  const q = QUIZ_QUESTIONS[currentQuestionIndex];
  const letters = ["A", "B", "C", "D"];

  document.getElementById("quizProgressText").textContent =
    `Question ${currentQuestionIndex + 1} of ${QUIZ_QUESTIONS.length}`;
  document.getElementById("quizCurrentScore").textContent = String(quizScore);
  document.getElementById("quizProgressBar").style.width =
    `${((currentQuestionIndex) / QUIZ_QUESTIONS.length) * 100}%`;
  document.getElementById("quizCategory").textContent = q.category;
  document.getElementById("quizQuestion").textContent = q.question;

  const feedback = document.getElementById("quizFeedback");
  feedback.className = "quiz-feedback hidden";
  feedback.textContent = "";

  const nextBtn = document.getElementById("nextQuestionBtn");
  nextBtn.disabled = true;
  nextBtn.textContent =
    currentQuestionIndex === QUIZ_QUESTIONS.length - 1 ? "See Final Score" : "Next Question";

  const optionsContainer = document.getElementById("quizOptions");
  optionsContainer.innerHTML = "";

  q.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-option";
    button.innerHTML = `
      <span class="option-letter">${letters[index]}</span>
      <span>${escapeHTML(optionText)}</span>
    `;
    button.addEventListener("click", () => handleAnswerSelection(index));
    optionsContainer.appendChild(button);
  });
}

function handleAnswerSelection(selectedIndex) {
  const q = QUIZ_QUESTIONS[currentQuestionIndex];
  const optionButtons = document.querySelectorAll(".quiz-option");
  const feedback = document.getElementById("quizFeedback");
  const isCorrect = selectedIndex === q.answer;

  // Disable all buttons after choosing
  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex && !isCorrect) {
      btn.classList.add("wrong");
    }
  });

  if (isCorrect) {
    quizScore += 1;
    feedback.className = "quiz-feedback correct";
    feedback.textContent = `✅ Correct! ${q.explanation}`;
  } else {
    feedback.className = "quiz-feedback wrong";
    feedback.textContent = `❌ Not quite. Correct answer: "${q.options[q.answer]}". ${q.explanation}`;
  }

  userQuizAnswers.push({
    question: q.question,
    selected: q.options[selectedIndex],
    correct: q.options[q.answer],
    isCorrect,
  });

  document.getElementById("quizCurrentScore").textContent = String(quizScore);
  document.getElementById("quizProgressBar").style.width =
    `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`;
  document.getElementById("nextQuestionBtn").disabled = false;
}

function showQuizResults() {
  const total = QUIZ_QUESTIONS.length;
  const percent = Math.round((quizScore / total) * 100);

  // Update persisted quiz statistics
  quizStats.quizzesTaken += 1;
  if (quizStats.bestPercent === null || percent > quizStats.bestPercent) {
    quizStats.bestPercent = percent;
  }
  saveToStorage(STORAGE_KEYS.quizStats, quizStats);
  updateDashboard();

  document.getElementById("quizActive").classList.add("hidden");
  document.getElementById("quizResult").classList.remove("hidden");

  document.getElementById("finalScore").textContent = `${quizScore} / ${total}`;
  document.getElementById("finalPercent").textContent = `${percent}%`;

  let message = "Keep practicing — every attempt helps you learn more!";
  if (percent === 100) {
    message = "Perfect score! You nailed every single question! 🌟";
  } else if (percent >= 70) {
    message = "Awesome work! You have a solid grasp of these topics.";
  } else if (percent >= 50) {
    message = "Good effort! Review the answers below and try again.";
  }
  document.getElementById("resultMessage").textContent = message;

  const reviewBox = document.getElementById("quizReview");
  reviewBox.innerHTML = "";
  userQuizAnswers.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = `review-item ${item.isCorrect ? "ok" : "bad"}`;
    div.innerHTML = `
      <strong>Q${idx + 1}:</strong> ${escapeHTML(item.question)}<br />
      <span>Your answer: ${escapeHTML(item.selected)} ${item.isCorrect ? "✅" : `❌ (Correct: ${escapeHTML(item.correct)})`}</span>
    `;
    reviewBox.appendChild(div);
  });
}

function setupQuiz() {
  const nextBtn = document.getElementById("nextQuestionBtn");
  const restartBtn = document.getElementById("restartQuizBtn");

  nextBtn.addEventListener("click", () => {
    currentQuestionIndex += 1;
    if (currentQuestionIndex < QUIZ_QUESTIONS.length) {
      loadQuestion();
    } else {
      showQuizResults();
    }
  });

  restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    quizScore = 0;
    userQuizAnswers = [];
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizActive").classList.remove("hidden");
    loadQuestion();
  });

  loadQuestion();
}

// ---------- 10. Initialize Application ----------
function initApp() {
  tasks = loadFromStorage(STORAGE_KEYS.tasks, DEFAULT_TASKS);
  notes = loadFromStorage(STORAGE_KEYS.notes, DEFAULT_NOTES);
  chatHistory = loadFromStorage(STORAGE_KEYS.chat, DEFAULT_CHAT);
  quizStats = loadFromStorage(STORAGE_KEYS.quizStats, { quizzesTaken: 0, bestPercent: null });

  setupNavigation();
  setupChat();
  setupPlanner();
  setupNotes();
  setupQuiz();
  updateDashboard();
}

document.addEventListener("DOMContentLoaded", initApp);
