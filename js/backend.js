(() => {
  const { api, siteKey } = window.NestConfig;
  const form = document.querySelector("#review-form, #form, #application form");
  let widget;
  function init() {
    if (!form || !siteKey) return;
    const slot = document.createElement("div");
    form.querySelector('[type="submit"]').before(slot);
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.onload = () => {
      const options = { sitekey: siteKey };
      if (form.id === "review-form") options.size = "flexible";
      if (form.id === "form") options.size = slot.clientWidth < 300 ? "compact" : "flexible";
      widget = window.turnstile.render(slot, options);
    };
    document.head.append(script);
  }
  async function request(kind, fields) {
    const options = { credentials: "omit" };
    if (fields) {
      const captcha = widget !== undefined && window.turnstile.getResponse(widget);
      if (!captcha) throw Error(siteKey ? "Please complete the security check." : "Submissions are temporarily unavailable.");
      const { website, ...data } = fields;
      Object.assign(options, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fields: data, website, captcha }) });
    }
    try {
      const response = await fetch(api + "/api/v1/website/public/" + kind, options);
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.data) throw Error(result.error?.message || "Unable to process the request. Please try again.");
      return result.data;
    } finally {
      if (fields) window.turnstile.reset(widget);
    }
  }
  window.NestBackend = {
    isConfigured: () => Boolean(siteKey),
    getBlogs: () => request("blogs"),
    getReviews: () => request("testimonials"),
    submitInquiry: fields => request("enquiries", fields),
    submitReview: fields => request("testimonials", fields),
  };
  init();

  document.querySelectorAll("[data-feed]").forEach(async section => {
    const kind = section.dataset.feed;
    try {
      const items = await request(kind);
      if (!items.length) return;
      section.hidden = false;
      if (kind === "vacancies") document.querySelector("#openings .open").style.display = "none";
      for (const { _id, fields } of items) {
        const post = document.createElement("article");
        const title = document.createElement("h3");
        title.textContent = fields.title;
        const body = document.createElement("p");
        body.style.whiteSpace = "pre-wrap";
        body.textContent = fields.body;
        post.style.cssText = "margin:1rem auto;padding:1rem;border:1px solid #8794aa66;border-radius:12px;overflow-wrap:anywhere";
        if (kind === "blogs" && _id === "6b27db50f5aba9d7216a29b9") {
          const link = document.createElement("a");
          link.href = "blog/how-bpo-services-reduce-operational-costs/";
          const thumbnail = new Image(1200, 630);
          thumbnail.src = "assets/blog/bpo-operational-cost-reduction.webp";
          thumbnail.alt = "BPO services reducing business operational costs";
          thumbnail.loading = "lazy";
          thumbnail.style.cssText = "display:block;width:100%;height:auto;max-width:34rem;margin-bottom:1rem";
          link.append(thumbnail, title);
          body.textContent = fields.body.split("\n")[0];
          post.append(link, body);
        } else {
          post.append(title, body);
        }
        if (kind === "vacancies") {
          const select = form.elements.vacancy;
          select.add(new Option(fields.title, fields.title));
          const link = document.createElement("a");
          link.href = "#application";
          link.textContent = "Apply or register for an interview";
          link.onclick = () => { select.value = fields.title; };
          post.append(link);
        }
        section.append(post);
      }
    } catch {
      if (kind === "vacancies") document.querySelector("#openings .open p").textContent = "Vacancies could not be loaded.";
    }
  });

  if (!form?.closest("#application")) return;
  if (siteKey) form.querySelector("fieldset").disabled = false;
  else document.querySelector("#submission-status").textContent = "Online submissions are temporarily unavailable.";
  const { mode, availability } = form.elements;
  function toggle() {
    availability.disabled = mode.value !== "interviews";
    availability.closest("label").style.display = availability.disabled ? "none" : "";
  }
  mode.onchange = toggle;
  toggle();
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const status = document.querySelector("#submission-status");
    const button = form.querySelector("button");
    button.disabled = true;
    try {
      const { mode, resume, ...fields } = Object.fromEntries(new FormData(form));
      delete fields["cf-turnstile-response"];
      fields.consent = fields.consent === "on";
      if (resume.size) {
        if (resume.size > 2097152 || resume.type !== "application/pdf") throw Error("Choose a PDF up to 2 MB.");
        fields.resume = await new Promise((resolve,reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result.split(",")[1]);
          reader.onerror = () => reject(Error("Unable to read the resume."));
          reader.readAsDataURL(resume);
        });
      }
      status.textContent = (await request(mode, fields)).message;
      form.reset();
      toggle();
    } catch (error) { status.textContent = error.message; }
    finally { button.disabled = false; status.scrollIntoView({ block: "nearest" }); }
  });
})();
