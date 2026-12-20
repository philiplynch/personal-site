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
  const y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
}
