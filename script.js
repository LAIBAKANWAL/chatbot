// Attach an event listener to detect Enter key press
document.getElementById("user-input").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      sendMessage(); // Trigger the sendMessage function
    }
  });
  
  function sendMessage() {
    const userInput = document.getElementById("user-input").value;
    if (!userInput) return;
  
    // Add user message to chat
    addMessageToChat(userInput, "user-message");
  
    // Generate bot response
    const botResponse = generateBotResponse(userInput);
    setTimeout(() => addMessageToChat(botResponse, "bot-message"), 500);
  
    // Clear input field
    document.getElementById("user-input").value = "";
  }
  
  function addMessageToChat(message, className) {
    const chatMessages = document.getElementById("chat-messages");
  
    const messageElement = document.createElement("div");
    messageElement.classList.add("chat-message", className);
    messageElement.innerHTML = `<div>${message}</div>`;
  
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight; // Scroll to the bottom
  }
  
  function generateBotResponse(userInput) {
    const lowerCaseInput = userInput.toLowerCase();
    if (lowerCaseInput.includes("laptop")) {
      return "What is your budget for the laptop?";
    } else if (lowerCaseInput.includes("budget")) {
      return 'I recommend considering a "ABC Laptop" model.';
    } else if (lowerCaseInput.includes("hello") || lowerCaseInput.includes("hi")) {
      return "Hi there 👋 How can I help you today?";
    } else {
      return "I'm sorry, I didn't understand that. Can you rephrase?";
    }
  }
  