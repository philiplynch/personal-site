// philiplynch.ca: dark mode switch (shared with /computers/ through the same "mode" key), current page in the menu, footer year.
{
  const root = document.documentElement, btn = document.getElementById("mode");
  if (btn) {
    const label = btn.querySelector("span");
    const set = d => { root.classList.toggle("dark", d); label.textContent = d ? "Light mode" : "Dark mode"; btn.setAttribute("aria-pressed", d); };
    set(root.classList.contains("dark"));
    btn.addEventListener("click", () => {
      const d = !root.classList.contains("dark"); set(d);
      try { localStorage.setItem("mode", d ? "dark" : "light"); } catch (e) {}
    });
  }
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav a").forEach(a => {
    if ((a.getAttribute("href") || "").toLowerCase() === here) a.setAttribute("aria-current", "page");
  });
  document.querySelectorAll("[data-print]").forEach(b => b.addEventListener("click", () => { try { window.print(); } catch (e) {} }));
  // Email: stored in reversed pieces and put together only when someone taps, so bots can't read it from the page.
  // data-email="" (or no value) is the main address; data-email="web" is the web design address.
  const MAIL = { main: ["moc.liamg", "etisbew+hcnylhp"], web: ["ac.hcnylpilihp", "bew"] };
  const addr = k => (MAIL[k] || MAIL.main).map(p => p.split("").reverse().join("")).reverse().join("@");
  const showEmail = (focus, only) => {
    document.querySelectorAll("[data-email]").forEach(b => {
      const k = b.getAttribute("data-email") || "main";
      if (only && k !== only) return;
      const a0 = addr(k), a = document.createElement("a");
      a.className = b.className.replace("reveal", "").trim() || "";
      a.href = "mailto:" + a0;
      const icon = b.querySelector("svg");
      a.textContent = a0;
      if (icon) a.prepend(icon);
      b.replaceWith(a);
      if (focus === b) a.focus();
    });
  };
  document.querySelectorAll("[data-email]").forEach(b => b.addEventListener("click", () => showEmail(b, b.getAttribute("data-email") || "main")));
  // Launch spots left: change this one number as clients sign on.
  const SPOTS_LEFT = 10;
  document.querySelectorAll("[data-spots]").forEach(el => { el.textContent = SPOTS_LEFT; });
  // Free preview form (web design page). Sends to Formspree; set FORM_ENDPOINT to the form link from formspree.io.
  const FORM_ENDPOINT = "https://formspree.io/f/xpprydqv";
  const form = document.getElementById("ask");
  if (form) {
    const $ = id => document.getElementById(id), err = $("f-err");
    document.querySelectorAll("[data-pick]").forEach(a => a.addEventListener("click", () => {
      const r = $("p-" + a.getAttribute("data-pick")); if (r) r.checked = true;
    }));
    const fail = (msg, el) => { err.textContent = msg; err.hidden = false; if (el) el.focus(); };
    const done = () => {
      $("t-name").textContent = $("f-first").value.trim();
      const day = new Date().getDay(), when = $("t-when");
      if (when) when.textContent = day === 0 || day === 6 ? "on Monday" : "today";
      form.hidden = true; const t = $("thanks"); t.hidden = false; t.focus();
    };
    form.addEventListener("submit", async e => {
      e.preventDefault(); err.hidden = true;
      if (form.elements._gotcha.value) return;
      if (!$("f-first").value.trim()) return fail("Please add your first name.", $("f-first"));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("f-email").value.trim())) return fail("Please check your email address.", $("f-email"));
      if (!$("f-biz").value.trim()) return fail("Please add your business name and town.", $("f-biz"));
      const data = new FormData(form);
      data.append("_subject", "Free preview request: " + $("f-biz").value.trim());
      if (form.hasAttribute("data-demo")) return done();
      if (!FORM_ENDPOINT) {
        const body = [...data.entries()].filter(([k]) => k[0] !== "_").map(([k, v]) => k.replace("_", " ") + ": " + v).join("\n");
        location.href = "mailto:" + addr("web") + "?subject=" + encodeURIComponent(data.get("_subject")) + "&body=" + encodeURIComponent(body);
        return done();
      }
      const btn = form.querySelector("[type=submit]"); btn.disabled = true;
      try {
        const r = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!r.ok) throw new Error(r.status);
        done();
      } catch (x) {
        fail("Sorry, that didn't go through. Please try again, or tap Show email address below to email me.");
      } finally { btn.disabled = false; }
    });
  }
  addEventListener("beforeprint", () => showEmail());
  const y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
}
