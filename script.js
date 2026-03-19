// 🎤 Voice Input
function startVoiceInput(fieldId) {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = function (event) {
    const speechText = event.results[0][0].transcript;
    document.getElementById(fieldId).value = speechText;
  };
}

// 🔊 Voice Output
function speakText(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);
}

// ✨ Typing Animation
function typeText(element, text) {
  element.innerText = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      element.innerText += text.charAt(i);
      i++;
      setTimeout(typing, 20);
    }
  }

  typing();
}

async function getExplanation() {
  const topic = document.getElementById("topic").value;
  const output = document.getElementById("output");

  output.innerText = "Thinking...";

  const res = await fetch("http://localhost:3000/explain", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic })
  });

  const data = await res.json();

  output.innerText = data.result;

  // 🔊 ADD BUTTON ONLY (NOT AUTO SPEAK)
  const btn = document.createElement("button");
  btn.innerText = "🔊 Listen";
  btn.onclick = () => speakText(data.result);

  output.appendChild(document.createElement("br"));
  output.appendChild(btn);
}

async function solveDoubt() {
  const doubt = document.getElementById("doubt").value;
  const output = document.getElementById("doubtOutput");

  output.innerText = "Thinking...";

  const res = await fetch("http://localhost:3000/doubt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ doubt })
  });

  const data = await res.json();

  output.innerText = data.result;

  // 🔊 ADD BUTTON ONLY
  const btn = document.createElement("button");
  btn.innerText = "🔊 Listen";
  btn.onclick = () => speakText(data.result);

  output.appendChild(document.createElement("br"));
  output.appendChild(btn);
}

