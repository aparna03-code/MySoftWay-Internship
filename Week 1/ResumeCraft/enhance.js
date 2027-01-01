// Load this after script.js
(() => {
    // Download PDF button
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-primary";
    btn.textContent = "Download PDF";
    btn.addEventListener("click", () => window.print());
    document.querySelector(".nav-buttons").appendChild(btn);

    // Slide an entry out before removing it
    document.addEventListener("click", event => {
        if (!event.target.classList.contains("remove-btn")) return;
        event.stopPropagation();
        const entry = event.target.closest(".repeat-entry");
        entry.classList.add("leaving");
        setTimeout(() => {
            entry.remove();
            document.getElementById("resumeForm").dispatchEvent(new Event("input"));
        }, 250);
    }, true);

    // Animate the resume when the template changes
    document.querySelectorAll(".template-card").forEach(card => {
        card.addEventListener("click", () => {
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            document.getElementById("resumePreview").animate(
                [{ opacity: 0, transform: "scale(.97)" }, { opacity: 1, transform: "scale(1)" }],
                { duration: 350, easing: "ease-out" }
            );
        });
    });

    // Reveal lower sections on scroll
    const observer = new IntersectionObserver(items => items.forEach(item => {
        if (!item.isIntersecting) return;
        item.target.classList.add("in");
        observer.unobserve(item.target);
    }));
    document.querySelectorAll(".design-section, .preview-section").forEach(el => {
        el.classList.add("reveal");
        observer.observe(el);
    });
})();
