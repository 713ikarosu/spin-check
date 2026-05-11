(() => {
  "use strict";

  const QUESTIONS = [
    "権威ある人物（上司・先生など）に対して怖さを感じる",
    "人前で顔が赤くなることが気になる",
    "パーティーや社交的な集まりが怖い",
    "知らない人と話すのを避けている",
    "批判されることをとても恐れている",
    "恥をかくことが怖くて、行動や発言を控えてしまう",
    "人前で汗をかくことに苦痛を感じる",
    "パーティーに行くのを避けている",
    "自分が注目の的になるような場面を避けている",
    "見知らぬ人と話すことが怖い",
    "スピーチをすることを避けている",
    "批判されないためなら何でもするだろう",
    "人がいるところでは動悸が気になる",
    "人に見られているかもしれないとき、何かをするのが怖い",
    "恥をかくこと、馬鹿に見られることが最大の恐怖の一つだ",
    "権威ある人物に話しかけるのを避けている",
    "人前で手足が震えることがつらい",
  ];

  const SCALE = [
    { value: 0, label: "まったく\nない" },
    { value: 1, label: "少し\nある" },
    { value: 2, label: "いくらか\nある" },
    { value: 3, label: "かなり\nある" },
    { value: 4, label: "非常に\nある" },
  ];

  const SEVERITY_LEVELS = [
    {
      level: 0,
      max: 20,
      label: "社会不安は目立たない",
      description:
        "現時点で社会不安の自覚症状はあまり強くないようです。引き続き、ストレスとうまく付き合っていきましょう。",
    },
    {
      level: 1,
      max: 30,
      label: "軽度の社会不安",
      description:
        "軽度の社会不安の傾向が見られます。生活への支障が大きくなければ、セルフケアで様子を見るのも選択肢です。",
    },
    {
      level: 2,
      max: 40,
      label: "中等度の社会不安",
      description:
        "中等度の社会不安の傾向があります。日常生活への影響を感じる場合は、専門家への相談を検討してみてください。",
    },
    {
      level: 3,
      max: 50,
      label: "重度の社会不安",
      description:
        "重度の社会不安の傾向が示唆されます。仕事や対人関係に支障が出ている場合は、医療機関への相談をおすすめします。",
    },
    {
      level: 4,
      max: 68,
      label: "非常に重度の社会不安",
      description:
        "非常に重度の社会不安の傾向が示唆されます。一人で抱え込まず、精神科・心療内科などの専門医にご相談ください。",
    },
  ];

  const MAX_SCORE = 68;

  const answers = new Array(QUESTIONS.length).fill(null);

  const $questions = document.getElementById("questions");
  const $answered = document.getElementById("answered");
  const $total = document.getElementById("total");
  const $progressFill = document.getElementById("progress-fill");
  const $submitBtn = document.getElementById("submit-btn");
  const $resetBtn = document.getElementById("reset-btn");
  const $retakeBtn = document.getElementById("retake-btn");
  const $form = document.getElementById("spin-form");
  const $result = document.getElementById("result");
  const $scoreValue = document.getElementById("score-value");
  const $scoreMeterFill = document.getElementById("score-meter-fill");
  const $severity = document.getElementById("severity");
  const $severityDescription = document.getElementById("severity-description");

  $total.textContent = QUESTIONS.length;

  function renderQuestions() {
    const frag = document.createDocumentFragment();
    QUESTIONS.forEach((text, qIndex) => {
      const li = document.createElement("li");
      li.dataset.index = qIndex;

      const qText = document.createElement("p");
      qText.className = "question-text";
      qText.textContent = text;
      li.appendChild(qText);

      const options = document.createElement("div");
      options.className = "options";
      options.setAttribute("role", "radiogroup");
      options.setAttribute("aria-label", `質問${qIndex + 1}の回答`);

      SCALE.forEach(({ value, label }) => {
        const id = `q${qIndex}-v${value}`;
        const labelEl = document.createElement("label");
        labelEl.setAttribute("for", id);

        const input = document.createElement("input");
        input.type = "radio";
        input.name = `q${qIndex}`;
        input.id = id;
        input.value = String(value);
        input.addEventListener("change", () => handleAnswer(qIndex, value));

        const valSpan = document.createElement("span");
        valSpan.className = "opt-value";
        valSpan.textContent = String(value);

        const labelText = document.createElement("span");
        labelText.className = "opt-label";
        labelText.textContent = label.replace(/\n/g, " ");

        labelEl.appendChild(input);
        labelEl.appendChild(valSpan);
        labelEl.appendChild(labelText);
        options.appendChild(labelEl);
      });

      li.appendChild(options);
      frag.appendChild(li);
    });
    $questions.appendChild(frag);
  }

  function handleAnswer(index, value) {
    answers[index] = value;
    const li = $questions.querySelector(`li[data-index="${index}"]`);
    if (li) li.classList.add("answered");
    updateProgress();
  }

  function updateProgress() {
    const answeredCount = answers.filter((a) => a !== null).length;
    $answered.textContent = answeredCount;
    const pct = (answeredCount / QUESTIONS.length) * 100;
    $progressFill.style.width = `${pct}%`;
    $submitBtn.disabled = answeredCount < QUESTIONS.length;
  }

  function calculateScore() {
    return answers.reduce((sum, v) => sum + (v ?? 0), 0);
  }

  function getSeverity(score) {
    return SEVERITY_LEVELS.find((s) => score <= s.max) ?? SEVERITY_LEVELS[SEVERITY_LEVELS.length - 1];
  }

  function showResult() {
    const score = calculateScore();
    const severity = getSeverity(score);

    $scoreValue.textContent = String(score);
    const pct = Math.min(100, (score / MAX_SCORE) * 100);
    $scoreMeterFill.style.left = `${pct}%`;

    $severity.textContent = severity.label;
    $severity.dataset.level = String(severity.level);
    $severityDescription.textContent = severity.description;

    document.querySelectorAll(".result-table tbody tr").forEach((tr, i) => {
      tr.classList.toggle("current", i === severity.level);
    });

    $result.hidden = false;
    $result.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetAll() {
    answers.fill(null);
    $form.reset();
    $questions.querySelectorAll("li.answered").forEach((li) => li.classList.remove("answered"));
    updateProgress();
    $result.hidden = true;
    document.querySelector(".hero").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (answers.some((a) => a === null)) return;
    showResult();
  });

  $resetBtn.addEventListener("click", resetAll);
  $retakeBtn.addEventListener("click", resetAll);

  renderQuestions();
  updateProgress();
})();
