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
  // Email: stored in reversed pieces and put together only when someone taps "Show email", so bots can't read it from the page.
  const EMAIL = ["moc.liamg", "etisbew+hcnylhp"];
  const addr = () => EMAIL.map(p => p.split("").reverse().join("")).reverse().join("@");
  const showEmail = focus => {
    const a0 = addr();
    document.querySelectorAll("[data-email]").forEach((b, i) => {
      const a = document.createElement("a");
      a.className = b.className.replace("reveal", "").trim() || "";
      a.href = "mailto:" + a0;
      const icon = b.querySelector("svg");
      a.textContent = a0;
      if (icon) a.prepend(icon);
      b.replaceWith(a);
      if (focus === b) a.focus();
    });
  };
  document.querySelectorAll("[data-email]").forEach(b => b.addEventListener("click", () => showEmail(b)));
  addEventListener("beforeprint", () => showEmail());
  const y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
}
