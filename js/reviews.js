(async () => {
  const grid = document.getElementById("reviews");
  const status = document.getElementById("reviews-status");
  const template = document.getElementById("review-card");
  try {
    const reviews = await window.NestBackend.getReviews();
    for (const { fields } of reviews) {
      const { reviewerName, role, comments, rating } = fields;
      const card = template.content.cloneNode(true);
      card.querySelector("h2").textContent = reviewerName;
      card.querySelector(".avatar").textContent = reviewerName.split(/\s+/).slice(0,2)
        .map(word => Array.from(word)[0]).join("").toUpperCase();
      card.querySelector(".role").textContent = role || "";
      const stars = card.querySelector(".stars");
      stars.setAttribute("aria-label", rating + " out of 5 stars");
      stars.textContent = "\u2605".repeat(rating) + "\u2606".repeat(5 - rating);
      card.querySelector("blockquote").textContent = comments;
      grid.append(card);
    }
    status.hidden = reviews.length > 0;
    status.textContent = "No reviews have been published yet.";
  } catch {
    status.textContent = "Reviews could not be loaded. Please try again later.";
  }
})();
