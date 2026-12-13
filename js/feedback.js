(() => {
  const form = document.getElementById("review-form");
  if (!form) return;

  const status = document.getElementById("feedback-status");
  const button = form.querySelector('button[type="submit"]');

  const count = form.querySelector("output");
  form.elements.comments.addEventListener("input", event => {
    count.value = event.target.value.length + " / 2000";
  });
  form.addEventListener("reset", () => { count.value = "0 / 2000"; });

  function showStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state || "";
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    button.textContent = "Submitting…";
    showStatus("", "");
    try {
      await window.NestBackend.submitReview({
        role: data.role,
        reviewerName: data.reviewerName,
        rating: Number(data.rating),
        comments: data.comments,
        publishConsent: data.consent === "on",
        website: data.website,
      });
      showStatus("Thank you! Your review has been submitted for approval.", "success");
      form.reset();
    } catch (error) {
      showStatus(error.message, "error");
    } finally {
      button.disabled = false;
      button.textContent = "Submit review";
    }
  });

  button.disabled = !window.NestBackend.isConfigured();
  if (button.disabled) showStatus("Reviews are temporarily unavailable.", "error");
})();
