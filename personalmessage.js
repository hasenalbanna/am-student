// Load messages from local storage on page load
window.onload = function() {
    loadMessages();
};

function loadMessages() {
    const messagesList = document.getElementById('messagesList');
    messagesList.innerHTML = ''; // Clear existing messages

    const messages = JSON.parse(localStorage.getItem('messages')) || [];
    messages.forEach((message, index) => {
        const listItem = document.createElement('li');
        listItem.textContent = message;
        messagesList.appendChild(listItem);
    });
}

function saveMessage() {
    const messageInput = document.getElementById('personalMessage');
    const message = messageInput.value.trim();

    if (message) {
        const messages = JSON.parse(localStorage.getItem('messages')) || [];
        messages.push(message);
        localStorage.setItem('messages', JSON.stringify(messages));
        messageInput.value = ''; // Clear the input
        loadMessages(); // Reload messages to display the newly added one
    } else {
        alert("Please enter a message before saving.");
    }
}
