(() => {
  const dashboard = document.querySelector(".module-dashboard");
  const cards = [...document.querySelectorAll("#modules .module-card")];
  const dialog = document.querySelector("#module-detail");
  const preview = dialog.querySelector(".detail-preview");
  const tasks = dialog.querySelector(".detail-tasks");
  const search = dashboard.querySelector("input");
  const links = dashboard.querySelector(".dashboard-links");
  const panels = dashboard.querySelector(".dashboard-panels");
  const fallback = document.querySelector("#modules .dashboard-fallback");
  const source = fallback.src;

  // Pixel bounds in the original 1671 x 941 dashboard. Each crop scales with its column.
  const columns = [[24, 549], [566, 1105], [1121, 1648]];
  const rows = [[144, 394], [406, 642], [655, 910]];
  const labels = ["HRMS", "CRM", "Payroll", "Attendance", "Leave", "Self-service", "Performance", "Reports", "Workflows"];
  const actions = [
    ["Onboarding", 0, 48, 200, 534, 293, "Follow a new hire from profile verification and document checks through IT setup and orientation."],
    ["Active onboardings", 0, 48, 304, 283, 376, "42 employees are in the sample onboarding pipeline."],
    ["Pending onboarding", 0, 298, 304, 532, 376, "8 onboarding records are waiting for the next step."],
    ["Sales follow-ups", 1, 832, 294, 1090, 376, "The sample pipeline has 248 leads and 86 opportunities. Review upcoming follow-ups before moving a deal to the next stage."],
    ["Payroll approval", 2, 1145, 308, 1382, 378, "The December payroll run is marked approved in this example."],
    ["Generate payslip", 2, 1392, 308, 1628, 378, "An approved payroll run provides the earnings, deductions and net pay for each employee’s payslip. This preview does not issue a payslip."],
    ["Attendance calendar", 3, 359, 458, 539, 632, "Review recorded attendance by date alongside working hours and shift information."],
    ["Leave approvals", 4, 585, 461, 832, 545, "Two sample requests are awaiting approval. Managers can check balances and dates before reviewing a request."],
    ["View payslip", 5, 1147, 485, 1382, 543, "Employees can review their earnings, deductions and net pay for a selected month."],
    ["Request leave", 5, 1394, 485, 1628, 543, "Choose a leave type and dates, check the available balance and send the request to a manager for review."],
    ["Update profile", 5, 1147, 554, 1382, 613, "Employees can review their contact details and request changes to their records."],
    ["Submit expenses", 5, 1394, 554, 1628, 613, "A sample expense request includes a date, category, receipt and amount for approval."],
    ["Review process", 6, 296, 807, 532, 891, "Review goal completion and KPI progress before recording feedback and development goals."],
    ["Export reports", 7, 983, 660, 1091, 708, "The report export includes selected workforce metrics for the reporting period. This dashboard shows illustrative data."],
    ["Report insights", 7, 919, 810, 1088, 893, "Compare workforce distribution and productivity across the selected months."],
    ["Leave approved", 8, 1142, 704, 1633, 758, "The employee receives confirmation after the manager approves the leave request."],
    ["Payroll confirmed", 8, 1142, 764, 1633, 822, "The payroll team receives confirmation when a pay run is approved."],
    ["IT asset assigned", 8, 1142, 826, 1633, 888, "An asset assignment notification confirms that equipment has been allocated to an employee."]
  ];

  function showDetail(title, copy, index) {
    dialog.querySelector("h3").textContent = title;
    dialog.querySelector(".detail-copy").textContent = copy;
    preview.replaceChildren();
    tasks.hidden = index !== undefined;
    if (index !== undefined) {
      preview.append(panels.children[index].firstElementChild.cloneNode(true));
    }
    dialog.showModal();
    if (!tasks.hidden) tasks.querySelector("input").focus();
  }

  function makeButton(parent, name, open) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", name);
    button.setAttribute("aria-haspopup", "dialog");
    button.title = name;
    button.addEventListener("click", open);
    parent.append(button);
    return button;
  }

  cards.forEach((card, index) => {
    const title = card.querySelector("h3").textContent;
    const open = () => showDetail(title, card.querySelector("p").textContent, index);
    makeButton(links, title, open).textContent = labels[index];
    makeButton(card, title, open).className = "module-open";

    const [left, right] = columns[index % 3];
    const [top, bottom] = rows[Math.floor(index / 3)];
    const width = right - left;
    const height = bottom - top;
    const tile = document.createElement("div");
    tile.className = "dashboard-tile";
    const crop = document.createElement("div");
    crop.className = "dashboard-crop";
    crop.style.aspectRatio = width + " / " + height;
    const image = new Image();
    image.alt = "";
    image.loading = "lazy";
    image.style.width = 1671 / width * 100 + "%";
    image.style.left = -left / width * 100 + "%";
    image.style.top = -top / height * 100 + "%";
    image.src = source;
    crop.append(image);
    tile.append(crop);
    panels.append(tile);
    makeButton(tile, title, open);
    for (const [name, module, x, y, endX, endY, copy] of actions) {
      if (module !== index) continue;
      const action = makeButton(tile, name, () => showDetail(name, copy, index));
      action.style.inset = [
        (y - top) / height, (right - endX) / width,
        (bottom - endY) / height, (x - left) / width
      ].map(value => value * 100 + "%").join(" ");
    }
  });

  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    cards.forEach((card, index) => {
      const names = [...panels.children[index].querySelectorAll("button")].map(button => button.title);
      const matches = [card.textContent, labels[index], ...names].join(" ").toLowerCase().includes(query);
      panels.children[index].hidden = links.children[index].hidden = card.hidden = !matches;
    });
    dashboard.querySelector("[role=status]").hidden = cards.some(card => !card.hidden);
  });

  dashboard.querySelector("[data-alerts]").onclick = () =>
    showDetail("Notifications", "Three sample updates show an approved leave request, a confirmed payroll run and an assigned IT asset.", 8);
  dashboard.querySelector("[data-profile]").onclick = () =>
    showDetail("Employee profile", "Review your profile, payslips, leave requests and expenses in employee self-service.", 5);
  dashboard.querySelector("[data-task]").onclick = () =>
    showDetail("New task", "Try adding a sample task. Tasks disappear when you reload this page.");
  tasks.querySelector("form").onsubmit = event => {
    event.preventDefault();
    const input = tasks.querySelector("input");
    if (!input.value.trim()) return;
    const item = document.createElement("li");
    item.textContent = input.value.trim();
    tasks.querySelector("ul").append(item);
    input.value = "";
    input.focus();
  };
  dialog.querySelector("[data-close]").onclick = dialog.querySelector("a").onclick = () => dialog.close();
  dashboard.hidden = false;
  fallback.hidden = true;
})();
