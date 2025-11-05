const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (data.message) {
      localStorage.setItem("userEmail", email);
      window.location.href = "dashboard.html";
    }
  });
}

const scheduleBtn = document.getElementById("scheduleBtn");
if (scheduleBtn) {
  scheduleBtn.addEventListener("click", async () => {
    const post = document.getElementById("postContent").value;
    const email = localStorage.getItem("userEmail");
    await fetch("/api/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, post: { text: post } }),
    });
    alert("✅ Post scheduled!");
  });
}

const replyBtn = document.getElementById("replyBtn");
if (replyBtn) {
  replyBtn.addEventListener("click", () => {
    alert("💬 Auto-reply activated!");
  });
}

const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    window.location.href = "checkout.html";
  });
}
