document.getElementsByTagName("h1")[0].style.fontSize = "3vw";
document.querySelectorAll('.carousel').forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const images = track.querySelectorAll('img');
    const prevBtn = carousel.querySelector('.prev');
    const nextBtn = carousel.querySelector('.next');

    let index = 0;

    function updateCarousel() {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    nextBtn.addEventListener('click', e => {
        e.preventDefault();
        index = (index + 1) % images.length;
        updateCarousel();
    });

    prevBtn.addEventListener('click', e => {
        e.preventDefault();
        index = (index - 1 + images.length) % images.length;
        updateCarousel();
    });
});

document.querySelectorAll('.property-carousel').forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const images = track.querySelectorAll('img');
    const prev = carousel.querySelector('.prev');
    const next = carousel.querySelector('.next');

    let index = 0;

    function update() {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    next.addEventListener('click', () => {
        index++;
        if (index >= images.length) index = 0;
        update();
    });

    prev.addEventListener('click', () => {
        index--;
        if (index < 0) index = images.length - 1;
        update();
    });
});

// =========================
// CHATBOX FUNCTIONALITY
// =========================

const chatForm = document.querySelector(".chat-input");
const chatInput = chatForm.querySelector("input");
const chatMessages = document.querySelector(".chat-messages");

// Fake agent responses
function getAgentReply(message) {
    message = message.toLowerCase();

    if (message.includes("pet")) {
        return "Pets are allowed with a small monthly fee. Cats and small dogs are welcome!";
    }

    if (message.includes("showing") || message.includes("available")) {
        return "Yes! This apartment is currently available. Would you like to schedule a showing?";
    }

    if (message.includes("price") || message.includes("rent")) {
        return "The rent varies depending on lease length. I can share current pricing if you'd like!";
    }

    if (message.includes("location")) {
        return "The apartment is located in a quiet Brooklyn neighborhood near public transit.";
    }

    return "Great question! Let me know if you'd like more details.";
}

// Add a message bubble
function addMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", sender);
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Typing indicator
function showTypingIndicator() {
    const typingDiv = document.createElement("div");
    typingDiv.classList.add("message", "agent");
    typingDiv.textContent = "Agent is typing...";
    typingDiv.id = "typing-indicator";
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const typingDiv = document.getElementById("typing-indicator");
    if (typingDiv) typingDiv.remove();
}

// Handle sending messages
chatForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const userMessage = chatInput.value.trim();
    if (!userMessage) return;

    addMessage(userMessage, "user");
    chatInput.value = "";

    showTypingIndicator();

    setTimeout(() => {
        removeTypingIndicator();
        const reply = getAgentReply(userMessage);
        addMessage(reply, "agent");
    }, 1500);
});
