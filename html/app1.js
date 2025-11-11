const video = document.getElementById('video');
const captureBtn = document.getElementById('captureBtn');
const canvas = document.getElementById('canvas');
const capturedImage = document.getElementById('capturedImage');
const resultDiv = document.getElementById('result');

// Access camera
navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        video.srcObject = stream;
    })
    .catch(err => {
        console.error("Error accessing camera:", err);
        alert("Camera access denied or not found");
    });

// Capture photo
captureBtn.addEventListener('click', () => {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataURL = canvas.toDataURL('image/png');
    capturedImage.src = dataURL;

    // 🔹 Mock medicine info (replace with AI/backend later)
    resultDiv.innerText =
        "Name: Paracetamol 500mg\n" +
        "Manufacturer: ABC Pharma\n" +
        "Expiry: 12/2026\n" +
        "Uses: Pain relief, fever reduction";
});