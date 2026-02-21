async function sendMessage() {

    const message = document.getElementById("userInput").value;
    const chatBox = document.getElementById("chatBox");

    if (!message) return;

    // Show user message
    chatBox.innerHTML += `<div class="user-message">${message}</div>`;
    document.getElementById("userInput").value = "";

    try {

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAk3_iqZTbaZosLvvRI6NW7gi8agoHMUfg",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: message }]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        const reply = data.candidates[0].content.parts[0].text;

        // Show bot message
        chatBox.innerHTML += `<div class="bot-message">${reply}</div>`;

    } catch (error) {
        chatBox.innerHTML += `<div class="bot-message">Error getting response</div>`;
        console.log(error);
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}