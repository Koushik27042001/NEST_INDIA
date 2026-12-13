(() => {
  const form = document.getElementById("review-form");
  if (!form) return;

  const team = document.getElementById("employee");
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

  async function loadEmployees() {
    try {
      const employees = await window.NestBackend.getEmployees();
      team.replaceChildren();
      for (const { id, display_name: name } of employees) {
        const card = document.createElement("label");
        const avatar = document.createElement("span");
        avatar.setAttribute("aria-hidden", "true");
        avatar.textContent = name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "employeeId";
        radio.value = id;
        radio.required = true;
        card.append(avatar, name, radio);
        team.append(card);
      }
      if (!employees.length) {
        team.textContent = "No team members are available for review right now.";
      } else if (!window.NestBackend.isConfigured()) {
        showStatus("Reviews are temporarily unavailable while the security check is being set up.", "error");
        button.disabled = true;
      } else {
        button.disabled = false;
      }
    } catch (error) {
      team.textContent = "Team members could not be loaded.";
      showStatus(error.message, "error");
      button.disabled = true;
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    button.textContent = "Submitting…";
    showStatus("", "");
    try {
      const result = await window.NestBackend.submitEmployeeReview({
        employeeId: data.employeeId,
        reviewerName: data.reviewerName,
        rating: Number(data.rating),
        comments: data.comments,
        consent: data.consent === "on",
        website: data.website,
      });
      showStatus(result.message, "success");
      form.reset();
    } catch (error) {
      showStatus(error.message, "error");
    } finally {
      button.disabled = false;
      button.textContent = "Submit private review";
    }
  });

  loadEmployees();
})();
