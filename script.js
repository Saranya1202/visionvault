let stream;

const cloudName = "dttjfc16y"; // your cloud name
const uploadPreset = "student_image_upload";

document.getElementById("imageInput").addEventListener("change", function () {
  if (this.files[0]) {
    uploadToCloudinary(this.files[0]);
  }
});

function openCamera() {
  const video = document.getElementById("video");
  const captureBtn = document.getElementById("captureBtn");

  navigator.mediaDevices.getUserMedia({ video: true })
    .then(s => {
      stream = s;
      video.srcObject = s;
      video.style.display = "block";
      captureBtn.style.display = "block";
      setStatus("Camera opened");
    })
    .catch(() => alert("Camera access denied"));
}

function captureImage() {
  const video = document.getElementById("video");
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0);

  canvas.toBlob(blob => uploadToCloudinary(blob), "image/jpeg");

  stream.getTracks().forEach(track => track.stop());
  video.style.display = "none";
  document.getElementById("captureBtn").style.display = "none";
}

function uploadToCloudinary(file) {
  setStatus("Uploading image...");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: formData
  })
  .then(res => res.json())
  .then(data => {
    const img = document.getElementById("previewImg");
    img.src = data.secure_url;
    img.style.display = "block";
    setStatus("✔ Image uploaded successfully");
  })
  .catch(() => setStatus("Upload failed"));
}

function setStatus(msg) {
  document.getElementById("status").innerText = msg;
}
