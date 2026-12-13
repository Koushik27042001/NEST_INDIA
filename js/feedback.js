(() => {
  const form = document.getElementById("review-form");
  if (!form) return;

  const employeeSelect = document.getElementById("employee");
  const status = document.getElementById("feedback-status");
  const button = form.querySelector('button[type="submit"]');

  function showStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state || "";
  }

  async function loadEmployees() {
    try {
      const employees = await window.NestBackend.getEmployees();
      employeeSelect.replaceChildren(new Option("Choose an employee", ""));
      employees.forEach((employee) => {
        employeeSelect.add(new Option(employee.display_name, employee.id));
      });
      if (!window.NestBackend.isConfigured()) {
        showStatus("Reviews are temporarily unavailable while the security check is being set up.", "error");
        button.disabled = true;
      } else if (!employees.length) {
        showStatus("There are no employees available for review right now.", "error");
        button.disabled = true;
      }
    } catch (error) {
      employeeSelect.replaceChildren(new Option("Employee list unavailable", ""));
      showStatus(error.message, "error");
      button.disabled = true;
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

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
