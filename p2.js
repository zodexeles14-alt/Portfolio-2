document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. ACTIVE NAVIGATION ON SCROLL
  // ==========================================
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".headerLinks .one a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active-link");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active-link");
      }
    });
  });

  // ==========================================
  // 2. INTERACTIVE TERMINAL LOGIC
  // ==========================================
  const terminalBody = document.querySelector(".terminal-body");

  if (terminalBody) {
    // Add input prompt line
    const inputLine = document.createElement("div");
    inputLine.className = "terminal-input-line";
    inputLine.innerHTML = `
      <span class="prompt">$</span>
      <input type="text" id="cli-input" placeholder="type 'help'..." autofocus autocomplete="off" />
    `;
    terminalBody.appendChild(inputLine);

    const inputField = document.getElementById("cli-input");

    inputField.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const command = inputField.value.trim().toLowerCase();
        inputField.value = "";

        // Create log of command
        const cmdLog = document.createElement("p");
        cmdLog.innerHTML = `<span class="prompt">$</span> ${command}`;
        terminalBody.insertBefore(cmdLog, inputLine);

        // Process response
        let responseText = "";
        switch (command) {
          case "help":
            responseText = "Available commands: <b>skills</b>, <b>about</b>, <b>projects</b>, <b>clear</b>, <b>contact</b>";
            break;
          case "skills":
            responseText = "Languages: Java, C, JavaScript, Python, SQL";
            break;
          case "about":
            responseText = "Kiwalabye Emmanuel — Full-Stack Software Engineer.";
            break;
          case "projects":
            responseText = "1. System Architecture (Java/SQL Server)<br>2. Responsive UI Web App";
            break;
          case "contact":
            responseText = "Email: your-email@example.com | Location: Kampala, Uganda";
            break;
          case "clear":
            // Remove previous logs
            const logs = terminalBody.querySelectorAll("p");
            logs.forEach((log) => log.remove());
            return;
          default:
            responseText = command ? `Command not found: '${command}'. Type 'help' for available commands.` : "";
        }

        if (responseText) {
          const respLog = document.createElement("p");
          respLog.className = "response";
          respLog.innerHTML = responseText;
          terminalBody.insertBefore(respLog, inputLine);
        }

        // Auto-scroll terminal to bottom
        terminalBody.scrollTop = terminalBody.scrollHeight;
      }
    });
  }
});

//live bg
// ==========================================
// LIVE ANIMATED BACKGROUND CANVAS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("bg-canvas");
 
  if (canvas) {
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Adjust canvas resolution dynamically on window resize
    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    // Particle nodes setup
    const particleCount = 50;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1,
      });
    }

    function render() {
      ctx.clearRect(0, 0, width, height);

      // Draw dynamic connecting lines between close particles
      for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.18 - dist / 800})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Update particle positions and draw glowing dots
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off screen borders
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.5)";
        ctx.fill();
      });

      requestAnimationFrame(render);
    }

    render();
  }
});
