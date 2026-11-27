
"use strict";

// Переключение темы
const themeToggle = document.querySelector("#themeToggle");
const savedTheme = localStorage.getItem("bullying-theme");

if (savedTheme === "light") {
  document.documentElement.dataset.theme = "light";
  themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", () => {
  const isLight = document.documentElement.dataset.theme !== "light";

  if (isLight) {
    document.documentElement.dataset.theme = "light";
    themeToggle.textContent = "☾";
    localStorage.setItem("bullying-theme", "light");
  } else {
    delete document.documentElement.dataset.theme;
    themeToggle.textContent = "☼";
    localStorage.setItem("bullying-theme", "dark");
  }
});

// Мобильное меню
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Интерактивные советы по ситуации
const roleData = {
  victim: {
    label: "ТЫ НЕ ВИНОВАТ",
    title: "Если травят тебя",
    text: "Никто не заслуживает унижения. Тебе не нужно терпеть или доказывать, что ты достаточно сильный.",
    items: [
      "Расскажи взрослому, которому доверяешь.",
      "Сохраняй сообщения и другие доказательства травли.",
      "Не оставайся один на один с теми, кто угрожает.",
      "Обратись к школьному психологу или близким."
    ],
    tip: "Помни: просить о помощи — не слабость, а важный шаг к безопасности."
  },
  witness: {
    label: "ТВОЯ ПОДДЕРЖКА ВАЖНА",
    title: "Если ты стал свидетелем",
    text: "Даже если травят не тебя, твоя реакция может повлиять на ситуацию. Не поддерживай агрессора молчанием.",
    items: [
      "Не смейся и не распространяй унизительные материалы.",
      "Поддержи человека лично, спроси, всё ли с ним хорошо.",
      "Если безопасно, спокойно обозначь, что такое поведение недопустимо.",
      "Расскажи взрослому, которому доверяешь."
    ],
    tip: "Не подвергай себя опасности. Иногда самый правильный шаг — обратиться за помощью."
  },
  aggressor: {
    label: "ЕСТЬ ВОЗМОЖНОСТЬ ИЗМЕНИТЬСЯ",
    title: "Если ты обижаешь других",
    text: "Признать своё поведение непросто, но это первый шаг к изменениям. Ты можешь остановиться и исправить ситуацию.",
    items: [
      "Прекрати оскорбления и действия, причиняющие вред.",
      "Попробуй понять, что чувствует другой человек.",
      "Извинись искренне, не оправдывая свои действия.",
      "Обратись к взрослому или психологу, чтобы разобраться в причинах."
    ],
    tip: "Прошлые поступки не обязаны определять твоё будущее. Важно то, что ты делаешь сейчас."
  }
};

const roleContent = document.querySelector("#roleContent");

function renderRole(role) {
  const data = roleData[role];
  if (!data) return;

  const label = document.createElement("span");
  label.className = "eyebrow red";
  label.textContent = data.label;

  const title = document.createElement("h3");
  title.textContent = data.title;

  const description = document.createElement("p");
  description.textContent = data.text;

  const list = document.createElement("ul");
  data.items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.append(li);
  });

  const tip = document.createElement("div");
  tip.className = "role-tip";
  tip.textContent = data.tip;

  roleContent.replaceChildren(label, title, description, list, tip);
}

document.querySelectorAll(".role-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".role-tab").forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderRole(tab.dataset.role);
  });
});

// Сценарии с выбором
const scenarios = [
  {
    question: "В общем чате одноклассники публикуют унизительную фотографию ученика и смеются над ним. Как ты поступишь?",
    options: [
      "Поддержу насмешки, чтобы не выделяться",
      "Напишу, что это неприятно, и поддержу человека",
      "Сохраню доказательства и сообщу взрослому"
    ],
    correct: [1, 2],
    feedback: [
      "Поддержка насмешек усиливает травлю и делает пострадавшему ещё больнее.",
      "Хороший шаг. Дай понять человеку, что он не один, и не поддерживай унижение.",
      "Верно. Сохранение доказательств и обращение за помощью могут помочь остановить травлю."
    ]
  },
  {
    question: "Ты замечаешь, что нового ученика постоянно исключают из общих дел. Что можно сделать?",
    options: [
      "Познакомиться с ним и пригласить присоединиться",
      "Не вмешиваться, это не моё дело",
      "Обсудить ситуацию с педагогом, если травля продолжается"
    ],
    correct: [0, 2],
    feedback: [
      "Отличный выбор. Простое дружелюбное действие может помочь человеку почувствовать себя частью коллектива.",
      "Игнорирование может усилить чувство одиночества. Даже небольшая поддержка имеет значение.",
      "Верно. Если ситуация повторяется, важно подключить взрослого."
    ]
  },
  {
    question: "Тебе присылают оскорбительные сообщения и угрозы в интернете. Как поступить?",
    options: [
      "Ответить угрозами",
      "Сохранить сообщения, заблокировать отправителя и рассказать взрослому",
      "Переслать сообщения друзьям ради шутки"
    ],
    correct: [1],
    feedback: [
      "Ответная агрессия может усилить конфликт и не решает проблему.",
      "Правильно. Сохрани доказательства, используй инструменты жалобы и блокировки, расскажи взрослому.",
      "Распространение сообщений может увеличить вред для пострадавшего."
    ]
  }
];

let scenarioIndex = 0;
const scenarioQuestion = document.querySelector("#scenarioQuestion");
const scenarioOptions = document.querySelector("#scenarioOptions");
const scenarioFeedback = document.querySelector("#scenarioFeedback");
const nextScenario = document.querySelector("#nextScenario");

function renderScenario() {
  const scenario = scenarios[scenarioIndex];
  document.querySelector("#scenarioCounter").textContent =
    `СИТУАЦИЯ 0${scenarioIndex + 1} / 0${scenarios.length}`;

  scenarioQuestion.textContent = scenario.question;
  scenarioFeedback.textContent = "";
  nextScenario.classList.add("hidden");
  scenarioOptions.replaceChildren();

  scenario.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "scenario-option";
    button.dataset.choice = String(index);
    button.append(document.createTextNode(option));

    const arrow = document.createElement("span");
    arrow.textContent = "↗";
    button.append(arrow);

    button.addEventListener("click", () => {
      scenarioOptions.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });

      if (scenario.correct.includes(index)) {
        button.classList.add("correct");
      }

      scenarioFeedback.textContent = scenario.feedback[index];
      nextScenario.classList.remove("hidden");
    });

    scenarioOptions.append(button);
  });
}

nextScenario.addEventListener("click", () => {
  scenarioIndex = (scenarioIndex + 1) % scenarios.length;
  renderScenario();
});

renderScenario();

// Мини-тест
const questions = [
  {
    question: "Что является одним из главных признаков буллинга?",
    answers: ["Единичное разногласие", "Повторяющаяся травля и причинение вреда", "Любая критика"],
    correct: 1
  },
  {
    question: "Что такое кибербуллинг?",
    answers: ["Общение в интернете", "Изучение цифровых технологий", "Травля с использованием интернета и цифровых устройств"],
    correct: 2
  },
  {
    question: "Что лучше сделать, если ты стал свидетелем травли?",
    answers: ["Поддержать пострадавшего и сообщить взрослому", "Снять происходящее ради развлечения", "Присоединиться к большинству"],
    correct: 0
  },
  {
    question: "К кому можно обратиться за помощью?",
    answers: ["Только к друзьям", "К доверенному взрослому, педагогу или психологу", "Ни к кому"],
    correct: 1
  },
  {
    question: "Кто несёт ответственность за буллинг?",
    answers: ["Только тот, кого травят", "Все участники класса одинаково", "Тот, кто совершает травлю"],
    correct: 2
  }
];

let quizIndex = 0;
let quizScore = 0;
let selectedAnswer = null;

const quizQuestion = document.querySelector("#quizQuestion");
const quizAnswers = document.querySelector("#quizAnswers");
const quizNext = document.querySelector("#quizNext");
const quizBox = document.querySelector("#quizBox");
const quizResult = document.querySelector("#quizResult");

function renderQuestion() {
  const question = questions[quizIndex];
  selectedAnswer = null;
  quizNext.disabled = true;

  document.querySelector("#quizStep").textContent =
    `ВОПРОС 0${quizIndex + 1} / 0${questions.length}`;
  document.querySelector("#quizPercent").textContent =
    `${Math.round(((quizIndex + 1) / questions.length) * 100)}%`;
  document.querySelector("#quizProgress").style.width =
    `${((quizIndex + 1) / questions.length) * 100}%`;

  quizQuestion.textContent = question.question;
  quizAnswers.replaceChildren();

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "quiz-answer";
    button.textContent = answer;

    button.addEventListener("click", () => {
      quizAnswers.querySelectorAll("button").forEach(item => {
        item.classList.remove("selected");
      });

      button.classList.add("selected");
      selectedAnswer = index;
      quizNext.disabled = false;
    });

    quizAnswers.append(button);
  });

  quizNext.textContent = quizIndex === questions.length - 1 ? "Результат ↗" : "Далее ↗";
}

function showResult() {
  quizBox.classList.add("hidden");
  quizResult.classList.remove("hidden");

  document.querySelector("#resultScore").textContent =
    `${quizScore}/${questions.length}`;

  let title = "Есть над чем подумать";
  let text = "Попробуй ещё раз изучить материалы проекта. Важно уметь распознавать травлю и знать, как безопасно действовать.";

  if (quizScore >= 4) {
    title = "Отличный результат!";
    text = "Ты хорошо разбираешься в теме буллинга. Продолжай поддерживать уважительное общение и помогать тем, кому это необходимо.";
  } else if (quizScore >= 3) {
    title = "Хорошее начало!";
    text = "Ты уже знаешь основы, но некоторые моменты стоит повторить. Изучи разделы проекта и попробуй снова.";
  }

  document.querySelector("#resultTitle").textContent = title;
  document.querySelector("#resultText").textContent = text;
}

quizNext.addEventListener("click", () => {
  if (selectedAnswer === null) return;

  if (selectedAnswer === questions[quizIndex].correct) {
    quizScore++;
  }

  quizIndex++;

  if (quizIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
});

document.querySelector("#restartQuiz").addEventListener("click", () => {
  quizIndex = 0;
  quizScore = 0;
  quizResult.classList.add("hidden");
  quizBox.classList.remove("hidden");
  renderQuestion();
});

renderQuestion();

// Чек-лист личных действий
const pledgeChecks = document.querySelectorAll(".pledge-check");
const pledgeProgress = document.querySelector("#pledgeProgress");
const pledgeCount = document.querySelector("#pledgeCount");
const pledgeComplete = document.querySelector("#pledgeComplete");

function updatePledge() {
  const checked = [...pledgeChecks].filter(input => input.checked).length;
  const total = pledgeChecks.length;

  pledgeProgress.style.width = `${(checked / total) * 100}%`;
  pledgeCount.textContent = `${checked} / ${total}`;
  pledgeComplete.classList.toggle("hidden", checked !== total);
}

pledgeChecks.forEach(input => {
  input.addEventListener("change", updatePledge);
});

// Плавное появление секций при прокрутке
const animatedElements = document.querySelectorAll(
  ".type-card, .resource-grid article, .role-content, .scenario-box"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "appear .55s both";
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  animatedElements.forEach(element => observer.observe(element));
}
