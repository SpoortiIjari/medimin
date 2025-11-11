const video = document.getElementById('video');
const captureBtn = document.getElementById('captureBtn');
const canvas = document.getElementById('canvas');
const capturedImage = document.getElementById('capturedImage');
const resultDiv = document.getElementById('result');

// AI Chatbot elements
const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// Access camera
navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => { video.srcObject = stream; })
    .catch(err => { console.error("Error accessing camera:", err); alert("Camera access denied or not found"); });

// Capture medicine photo
captureBtn.addEventListener('click', () => {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataURL = canvas.toDataURL('image/png');
    capturedImage.src = dataURL;

    // Mock medicine info
    resultDiv.innerText =
        "Name: Paracetamol 500mg\n" +
        "Manufacturer: ABC Pharma\n" +
        "Expiry: 12/2026\n" +
        "Uses: Pain relief, fever reduction";
});

// Simple AI chatbot logic (mock)
sendBtn.addEventListener('click', () => {
    const userText = userInput.value.trim();
    if (!userText) return;

    // Display user message
    const userMsg = document.createElement('div');
    userMsg.textContent = "You: " + userText;
    userMsg.style.fontWeight = "bold";
    chatBox.appendChild(userMsg);

    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;

    // Mock AI response
    const aiMsg = document.createElement('div');
    aiMsg.textContent = "AI: " + getAIResponse(userText);
    chatBox.appendChild(aiMsg);
    chatBox.scrollTop = chatBox.scrollHeight;

    userInput.value = "";
});

// Mock AI response function
function getAIResponse(text) {
    text = text.toLowerCase();
    if (text.includes("paracetamol")) return "Paracetamol is used for pain relief and fever reduction.";
    if (text.includes("expiry")) return "Always check the expiry date before taking any medicine.";
    if (text.includes("dosage")) return "Follow the dosage instructions on the medicine label or as prescribed by your doctor.";
    return "Sorry, I can only answer simple medicine-related questions in this demo.";
}