let drugs = {};

fetch("drugs.json")
    .then(res => res.json())
    .then(data => {
        drugs = data;
        addBotMessage("سلام 👋\nمن چت‌بات دارویی هستم.\nنام یک دارو رو بنویس تا توضیحش رو بگم 💊");
    });

function sendMessage() {
    const input = document.getElementById("userInput");
    const text = input.value.trim();
    if (!text) return;

    addUserMessage(text);

    const drug = drugs[text];
    if (drug) {
        addBotMessage(`📌 ${drug.name}\n\n🩺 کاربرد: ${drug.usage}`);
    } else {
        addBotMessage("❌ متأسفم، این دارو در لیست من نیست.");
    }

    input.value = "";
}

function addUserMessage(text) {
    addMessage(text, "user");
}

function addBotMessage(text) {
    addMessage(text, "bot");
}

function addMessage(text, type) {
    const box = document.getElementById("chat-box");
    const div = document.createElement("div");
    div.className = `message ${type}`;
    div.innerText = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}