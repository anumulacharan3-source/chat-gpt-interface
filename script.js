const chatWindow = document.getElementById('chatWindow');
const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');

const botResponses = [
  "Hello! How can I help you today?",
  "That sounds interesting. Can you tell me more?",
  "I understand. Let me think...",
  "Here's a suggestion: try breaking the problem into smaller steps.",
  "Thanks for sharing! I can help with that.",
  "I'm a demo interface, so I simulate a ChatGPT-style response.",
];

function appendMessage(text, sender) {
  const message = document.createElement('div');
  message.className = `message ${sender}`;
  message.textContent = text;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getBotReply(userText) {
  if (!userText.trim()) {
    return "Please type a message so I can respond.";
  }

  const lower = userText.toLowerCase();
  if (lower.includes('hello') || lower.includes('hi')) {
    return "Hi there! What would you like to talk about?";
  }
  if (lower.includes('help')) {
    return "Sure! I can answer questions, explain code, or chat about ideas.";
  }
  if (lower.includes('code') || lower.includes('javascript') || lower.includes('html')) {
    return "I can help with web development concepts, including HTML, CSS, and JavaScript.";
  }

  return botResponses[Math.floor(Math.random() * botResponses.length)];
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const userText = messageInput.value.trim();
  if (!userText) {
    return;
  }

  appendMessage(userText, 'user');
  messageInput.value = '';
  messageInput.focus();

  appendMessage('Typing...', 'bot');

  setTimeout(() => {
    const botMessage = chatWindow.querySelector('.message.bot:last-child');
    if (botMessage) {
      botMessage.textContent = getBotReply(userText);
    }
  }, 900);
});

messageInput.focus();
