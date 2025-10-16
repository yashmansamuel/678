// Redirect to Chat Page
function goChat() {
  window.location.href = "chat.html";
}

// Optional subtle motion effect for 3D feel
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelector(".profile-card").style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});
