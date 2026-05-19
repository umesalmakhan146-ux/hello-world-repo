document.addEventListener("DOMContentLoaded", () => {
    const formContainer = document.querySelector(".contact-form-container");
    const terminalText = document.getElementById("terminal-text");
    const inputs = document.querySelectorAll(".input-group input, .input-group textarea");
    const form = document.getElementById("contactForm");

    // ==========================================
    // 1. NEON FLUID GLOW (MOUSE MAGNET EFFECT)
    // ==========================================
    // Form container ke andar ek dynamic glow spot banana
    const glowSpot = document.createElement("div");
    glowSpot.className = "fluid-glow-spot";
    if (formContainer) {
        formContainer.appendChild(glowSpot);

        formContainer.addEventListener("mousemove", (e) => {
            const rect = formContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Glow spot ko mouse ki position par track karna
            glowSpot.style.left = `${x}px`;
            glowSpot.style.top = `${y}px`;
            glowSpot.style.opacity = "1";
        });

        formContainer.addEventListener("mouseleave", () => {
            glowSpot.style.opacity = "0";
        });
    }

    // ==========================================
    // 2. LIVE TERMINAL LOGIC (FEEDBACK EFFECT)
    // ==========================================
    inputs.forEach(input => {
        // Jab user kisi field par click karega
        input.addEventListener("focus", () => {
            const fieldName = input.id.toUpperCase();
            terminalText.innerText = `ACCESSING FIELD [${fieldName}]... AWAITING DATA`;
            terminalText.style.color = "var(--accent-blue)";
        });

        // Jab user type kar raha hoga
        input.addEventListener("input", () => {
            const fieldName = input.id.toUpperCase();
            if (input.value.length > 0) {
                terminalText.innerText = `BUFFERING [${fieldName}]: "${input.value.substring(0, 15)}..."`;
                terminalText.style.color = "#00ffcc"; // Temporary green coding light
            }
        });

        // Jab user field se bahar aayega
        input.addEventListener("blur", () => {
            if (input.value.trim() !== "") {
                terminalText.innerText = `DATA STORED IN TEMP_RAM. READY.`;
                terminalText.style.color = "var(--text-primary)";
            } else {
                terminalText.innerText = `SYSTEM IDLE. AWAITING SIGNALS...`;
                terminalText.style.color = "var(--text-dim)";
            }
        });
    });

    // ==========================================
    // 3. FORM TRANSMISSION SYSTEM
    // ==========================================
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector(".ct-btn-primary");
            
            // Terminal transmission logs simulate karna
            terminalText.innerText = "ENCRYPTING DATA PACKETS... [0%]";
            submitBtn.style.pointerEvents = "none";
            submitBtn.innerText = "CONNECTING...";

            let progress = 0;
            const interval = setInterval(() => {
                progress += 25;
                terminalText.innerText = `UPLOADING TO computribe_server... [${progress}%]`;
                
                if (progress >= 100) {
                    clearInterval(interval);
                    terminalText.innerText = "BROADCAST SUCCESSFUL. LINK STABLE. ✓";
                    terminalText.style.color = "#00ff00";
                    submitBtn.innerText = "SIGNAL SENT";
                    submitBtn.style.background = "#00ffcc";
                    submitBtn.style.color = "#000";

                    // Form reset workflow
                    setTimeout(() => {
                        form.reset();
                        terminalText.innerText = "SYSTEM READY. AWAITING INPUT...";
                        terminalText.style.color = "var(--text-dim)";
                        submitBtn.innerText = "SEND MESSAGE";
                        submitBtn.style.background = "var(--accent-blue)";
                        submitBtn.style.color = "#000";
                        submitBtn.style.pointerEvents = "auto";
                    }, 4000);
                }
            }, 500);
        });
    }
});