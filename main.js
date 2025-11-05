const form = document.getElementById("captionForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const topic = document.getElementById("topic").value;
    const tone = document.getElementById("tone").value;
    const platform = document.getElementById("platform").value;

    const res = await fetch("/ai/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, tone, platform }),
    });
    const data = await res.json();
    document.getElementById("captionResult").innerText = data.caption;
  });
}
