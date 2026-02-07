let drugs = [];

fetch("drugs.json")
    .then(response => response.json())
    .then(data => {
        drugs = data;
        welcomeMessage();
    });

function welcomeMessage() {
    addMessage(
        "سلام 👋<br>به چت‌بات دارویی خوش آمدید 💊<br>نام دارو را وارد کنید تا توضیحات آن نمایش داده شود.<br><small>⚠️ این سامانه جایگزین پزشک یا داروساز نیست.</small>",
        "bot"
    );
}

function sendMessage() {
    let input = document.getElementById("userInput");
    let userText = input.value.trim();
    if (userText === "") return;

    addMessage(userText, "user");

    let normalized = userText.replace(/\s/g, "");

    let found = drugs.find(d =>
        d.name.replace(/\s/g, "") === normalized
    );

    if (found) {
        addMessage(
            `<b>${found.name}</b><br>${found.description}<br>${found.usage}<br><small>⚠️ مصرف بدون نظر پزشک توصیه نمی‌شود.</small>`,
            "bot"
        );
    } else {
        addMessage("❌ اطلاعاتی درباره این دارو موجود نیست.", "bot");
    }

    input.value = "";
}

function addMessage(text, sender) {
    let chatBox = document.getElementById("chat-box");
    let div = document.createElement("div");
    div.className = sender;
    div.innerHTML = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}