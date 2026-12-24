const tabs = document.querySelectorAll('[role="tab"]');
const panels = document.querySelectorAll('[role="tabpanel"]');

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.setAttribute("aria-hidden", "true"));
        panels.forEach(p => p.hidden = true);
        panels.forEach(p => p.style.display = "none");

        tab.setAttribute("aria-hidden", "false");
        const associatedPanel = tab.getAttribute("aria-controls");
        const panel = document.getElementById(associatedPanel);
        panel.hidden = false;
        panel.style.display = "flex";
        panel.scrollIntoView(true);
    });
});
