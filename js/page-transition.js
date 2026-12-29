(() => {
    "use strict";

    const STORAGE_KEY = "nest-india-transition";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let navigating = false;

    function saveTransition() {
        try {
            sessionStorage.setItem(STORAGE_KEY, String(Date.now()));
        } catch (error) {}
    }

    function clearTransition() {
        try {
            sessionStorage.removeItem(STORAGE_KEY);
        } catch (error) {}
    }

    const transition = document.createElement("div");
    transition.id = "ni-page-transition";
    transition.className = "ni-transition";
    transition.setAttribute("aria-hidden", "true");
    transition.innerHTML = `
        <div class="ni-transition-content">
            <div class="ni-logo-container">
                <div class="ni-orbit ni-orbit-one"></div>
                <div class="ni-orbit ni-orbit-two"></div>
                <div class="ni-orbit ni-orbit-three"></div>
                <div class="ni-logo">NI</div>
            </div>
            <div class="ni-brand-name">NEST INDIA</div>
            <div class="ni-tagline">Connecting Technology.<br>Empowering Possibilities.</div>
            <div class="ni-progress"><span></span></div>
        </div>
    `;
    document.body.appendChild(transition);

    function resetTransition() {
        navigating = false;
        transition.className = "ni-transition";
        document.documentElement.classList.remove("ni-transition-active");
        clearTransition();
    }

    function startTransition(destination) {
        if (navigating) return;
        if (reducedMotion || !window.NestPrivacy?.allowsTransition()) {
            window.location.assign(destination);
            return;
        }
        navigating = true;
        document.documentElement.classList.add("ni-transition-active");
        transition.className = "ni-transition is-entering";
        setTimeout(() => {
            if (window.NestPrivacy?.allowsTransition()) saveTransition();
            window.location.assign(destination);
        }, 1400);
    }

    document.addEventListener("click", event => {
        const link = event.target.closest("a[data-ni-transition]");
        if (!link || event.defaultPrevented) return;
        if (
            event.button !== 0 ||
            event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
            link.hasAttribute("download") ||
            (link.target && link.target !== "_self")
        ) return;

        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin) return;
        event.preventDefault();
        startTransition(destination.href);
    });

    let arriving = false;
    if (window.NestPrivacy?.allowsTransition()) {
        try {
            const age = Date.now() - Number(sessionStorage.getItem(STORAGE_KEY));
            arriving = age >= 0 && age < 15000;
        } catch {}
    }
    if (arriving && !reducedMotion) {
        transition.className = "ni-transition is-arriving";
        document.documentElement.classList.add("ni-transition-active");
        clearTransition();

        let revealed = false;
        function revealHome() {
            if (revealed) return;
            revealed = true;
            setTimeout(() => {
                transition.className = "ni-transition is-leaving";
                document.body.classList.add("ni-home-ready");
                setTimeout(resetTransition, 780);
            }, 180);
        }

        if (document.readyState === "complete") {
            revealHome();
        } else {
            window.addEventListener("load", revealHome, { once: true });
            setTimeout(revealHome, 2500);
        }
    } else {
        resetTransition();
    }

    window.addEventListener("pageshow", event => {
        if (event.persisted) resetTransition();
    });
})();
