document.getElementById("sendBtn").addEventListener("click", sendMessage);

async function sendMessage() {
    const input = document.getElementById("userInput").value;
    if (!input) return;

    addMessage("คุณ", input);

    try {
        const response = await fetch("https://voxtekaichat.sreethongkumk.workers.dev/api", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: input })
        });

        if (!response.ok) {
            addMessage("VoxTek AI", "❌ ERROR: OpenAI No Response (" + response.status + ")");
            return;
        }

        const data = await response.json();
        addMessage("VoxTek AI", data.reply || "❌ ERROR: No reply received");

    } catch (err) {
        addMessage("VoxTek AI", "❌ ERROR: " + err.message);
    }
}

function addMessage(sender, text) {
    const box = document.getElementById("chatBox");
    const div = document.createElement("div");
    div.innerHTML = `<b>${sender}:</b> ${text}`;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}
