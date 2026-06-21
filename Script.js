const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

function sendMessage() {

  const text = userInput.value.trim();

  if(text === "") return;

  // User Message
  const userMessage = document.createElement("div");
  userMessage.classList.add("message", "user");
  userMessage.innerText = text;

  chatBox.appendChild(userMessage);

  // Auto Scroll
  chatBox.scrollTop = chatBox.scrollHeight;

  // Bot Reply
  setTimeout(() => {

    const botMessage = document.createElement("div");
    botMessage.classList.add("message", "bot");

    botMessage.innerText = getBotReply(text);

    chatBox.appendChild(botMessage);

    // Auto Scroll
    chatBox.scrollTop = chatBox.scrollHeight;

  }, 700);

  userInput.value = "";
}

function getBotReply(message) {

  message = message.toLowerCase();

  if(message.includes("hello") || message.includes("hi")){
    return "Hello 👋";
  }

  else if(message.includes("how are you")){
    return "I'm doing great!";
  }

  else if(message.includes("name")){
    return "I am your AI Chat Bot.";
  }

  else if(message.includes("bye")){
    return "Goodbye 😊";
  }

  else{
    return "Sorry, I don't understand that.";
  }
}

// Button Click
sendBtn.addEventListener("click", sendMessage);

// Enter Key Support
userInput.addEventListener("keypress", function(event){
  if(event.key === "Enter"){
    sendMessage();
  }
}); 