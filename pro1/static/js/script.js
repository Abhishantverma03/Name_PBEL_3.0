const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");

function addMessage(message, sender) {

    const messageDiv = document.createElement("div");
    messageDiv.className = "message " + sender;

    const avatar = document.createElement("div");
    avatar.className = "avatar";

    if (sender === "user") {
        avatar.textContent = "👤";
    } else {
        avatar.textContent = "🤖";
    }

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    bubble.innerHTML = message.replace(/\n/g, "<br>");

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(bubble);

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {

    const message = input.value.trim();

    if (message === "") return;

    addMessage(message, "user");

    input.value = "";

    const response = await fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    });

    const data = await response.json();

    addMessage(data.reply, "bot");
}

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});