(() => {
  const { api, siteKey } = window.NestConfig;
  const form = document.querySelector("#review-form, #form, #application form");
  let widget;
  let verificationError = "";
  function init() {
    if (!form || !siteKey) return;
    // Start verification on first interaction, including keyboard navigation.
    const events = ["focusin", "input", "submit"];
    const controller = new AbortController();
    function start() {
      controller.abort();
      loadVerification();
    }
    for (const event of events) form.addEventListener(event, start, { capture: true, signal: controller.signal });
    if (form.contains(document.activeElement)) start();
  }
  function loadVerification() {
    const slot = document.createElement("div");
    const status = document.createElement("div");
    status.setAttribute("role", "status");
    status.textContent = "Loading security check…";
    const container = document.createElement("div");
    container.append(slot, status);
    form.querySelector('[type="submit"]').before(container);
    function failed() {
      verificationError = "The security check failed. Check your connection and reload the page if this continues.";
      status.textContent = verificationError;
    }
    function clearStatus() {
      verificationError = "";
      status.textContent = "";
    }
    function render() {
      window.turnstile.ready(() => {
        if (!slot.isConnected || widget !== undefined) return;
        const options = { sitekey: siteKey, callback: clearStatus, "error-callback": failed };
        if (form.id === "review-form") options.size = "flexible";
        if (form.id === "form") options.size = slot.clientWidth < 300 ? "compact" : "flexible";
        try {
          clearStatus();
          widget = window.turnstile.render(slot, options);
        } catch {
          failed();
        }
      });
    }
    if (window.turnstile?.ready) return render();
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.onload = () => window.turnstile?.ready ? render() : failed();
    script.onerror = failed;
    document.head.append(script);
  }
  async function request(kind, fields) {
    const options = { credentials: "omit" };
    if (fields) {
      if (verificationError) throw Error(verificationError);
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

  function addJobSharing(post, title, id) {
    if (!/^[a-f0-9]{24}$/i.test(id)) return;
    post.id = "job-" + id;
    const url = new URL(document.querySelector('link[rel="canonical"]').href);
    url.hash = post.id;
    const header = document.createElement("div");
    header.className = "job-header";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.textContent = "Share job";
    button.setAttribute("aria-label", "Share job: " + title.textContent);
    const status = document.createElement("div");
    status.className = "job-share-status";
    status.setAttribute("role", "status");
    header.append(title, button);
    post.prepend(header, status);
    button.onclick = async () => {
      status.replaceChildren();
      if (navigator.share) {
        try {
          await navigator.share({ title: title.textContent + " | NEST India", url: url.href });
          return;
        } catch (error) {
          if (error.name === "AbortError") return;
        }
      }
      try {
        await navigator.clipboard.writeText(url.href);
        status.textContent = "Job link copied.";
      } catch {
        const input = document.createElement("input");
        input.readOnly = true;
        input.value = url.href;
        input.setAttribute("aria-label", "Job link");
        status.append("Copy this job link", input);
        input.select();
      }
    };
  }

  document.querySelectorAll("[data-feed]").forEach(async section => {
    const kind = section.dataset.feed;
    try {
      const items = await request(kind);
      if (!items.length) {
        if (kind === 'vacancies') document.querySelector('#openings .open p').textContent =
          'There are no published vacancies right now. You can still submit a general application.';
        return;
      }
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
        post.append(title, body);
        if (kind === "vacancies") {
          addJobSharing(post, title, _id);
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
      if (kind === "vacancies" && location.hash.startsWith("#job-")) {
        const target = document.getElementById(location.hash.slice(1));
        if (section.contains(target)) target.scrollIntoView({ behavior: "instant" });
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
