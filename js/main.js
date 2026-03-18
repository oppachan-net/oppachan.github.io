document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  const header = document.querySelector(".header");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = gsap.utils.toArray(".nav-links a");

  tl.from(".header", { y: -50, opacity: 0, duration: 0.7 })
    .to(
      ".reveal",
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.8,
      },
      "-=0.3",
    )
    .from(
      ".hero-image-wrap",
      {
        scale: 0.92,
        opacity: 0,
        duration: 0.9,
      },
      "-=0.75",
    )
    .from(
      ".floating-badge",
      {
        opacity: 0,
        y: 14,
        stagger: 0.16,
        duration: 0.55,
      },
      "-=0.55",
    );

  gsap.to(".floating-badge--one", {
    y: -10,
    duration: 1.9,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });

  gsap.to(".floating-badge--two", {
    y: 10,
    duration: 2.1,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });

  window.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 30;
    const y = (event.clientY / window.innerHeight - 0.5) * 20;

    gsap.to(".bg-orb--one", {
      x: -x,
      y: -y,
      duration: 1.1,
      overwrite: "auto",
    });
    gsap.to(".bg-orb--two", {
      x: x,
      y: y,
      duration: 1.1,
      overwrite: "auto",
    });
  });

  gsap.utils.toArray(".about-reveal").forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 82%",
        once: true,
      },
    });
  });

  gsap.utils.toArray(".project-reveal").forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 84%",
        once: true,
      },
    });
  });

  gsap.utils.toArray(".trust-reveal").forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 84%",
        once: true,
      },
    });
  });

  gsap.utils.toArray(".cta-reveal").forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 86%",
        once: true,
      },
    });
  });

  gsap.utils.toArray(".ai-reveal").forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 86%",
        once: true,
      },
    });
  });

  gsap.utils.toArray("main > section:not(#home)").forEach((section) => {
    gsap.from(section, {
      opacity: 0.22,
      y: 34,
      duration: 0.85,
      ease: "power2.out",
      scrollTrigger: {
        trigger: section,
        start: "top 88%",
        once: true,
      },
    });
  });

  gsap.from(".footer-layout > *", {
    opacity: 0,
    y: 20,
    duration: 0.8,
    stagger: 0.15,
    scrollTrigger: {
      trigger: ".footer",
      start: "top 90%",
      once: true,
    },
  });

  const neonBorders = gsap.utils.toArray(".neon-border");
  const isNeonExtreme = document.body.classList.contains("neon-extreme");
  neonBorders.forEach((el, index) => {
    const isProjectCardBorder = el.classList.contains("project-card");
    const baseRotateDuration = isProjectCardBorder
      ? 3.4
      : 6 + (index % 4) * 0.7;
    const baseShiftDuration = isProjectCardBorder
      ? 1.8
      : 2.8 + (index % 3) * 0.25;
    const rotateTween = gsap.to(el, {
      "--border-angle": "360deg",
      duration: isNeonExtreme ? baseRotateDuration * 0.72 : baseRotateDuration,
      repeat: -1,
      ease: "none",
    });

    const shiftTween = gsap.to(el, {
      "--bg-shift": "100%",
      duration: isNeonExtreme ? baseShiftDuration * 0.72 : baseShiftDuration,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    el.addEventListener("mouseenter", () => {
      const hoverScale = isProjectCardBorder ? 7.2 : 4.8;
      gsap.to([rotateTween, shiftTween], {
        timeScale: isNeonExtreme ? hoverScale * 1.25 : hoverScale,
        duration: 0.16,
      });
    });

    el.addEventListener("mouseleave", () => {
      gsap.to([rotateTween, shiftTween], { timeScale: 1, duration: 0.28 });
    });
  });

  const projectCards = gsap.utils.toArray(".project-card");
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  const resetCardTransform = (card) => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.35,
      ease: "power2.out",
    });
  };

  projectCards.forEach((card) => {
    if (isFinePointer.matches) {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const px = ((event.clientX - rect.left) / rect.width) * 100;
        const py = ((event.clientY - rect.top) / rect.height) * 100;
        const ry = (px - 50) * 0.08;
        const rx = (50 - py) * 0.08;

        card.style.setProperty("--mx", `${px}%`);
        card.style.setProperty("--my", `${py}%`);
        gsap.to(card, {
          rotateX: rx,
          rotateY: ry,
          transformPerspective: 900,
          transformOrigin: "center center",
          duration: 0.22,
          overwrite: "auto",
        });
      });

      card.addEventListener("mouseleave", () => {
        resetCardTransform(card);
      });
    } else {
      const touchActive = () => {
        card.classList.add("is-touch-active");
      };
      const touchInactive = () => {
        card.classList.remove("is-touch-active");
        resetCardTransform(card);
      };

      card.addEventListener("pointerdown", touchActive);
      card.addEventListener("pointerup", touchInactive);
      card.addEventListener("pointercancel", touchInactive);
      card.addEventListener("pointerleave", touchInactive);
    }
  });

  const closeMenu = () => {
    header?.classList.remove("menu-open");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
    }
  };

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const willOpen = !header?.classList.contains("menu-open");
      header?.classList.toggle("menu-open");
      navToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) {
        return;
      }
      const target = document.querySelector(targetId);
      if (!target) {
        return;
      }
      const targetInner = target.querySelector(".container") || target;
      gsap.fromTo(
        targetInner,
        { y: 24, opacity: 0.5 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power2.out", delay: 0.16 },
      );
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeMenu();
    }
  });

  const chatInput =
    document.getElementById("message") || document.getElementById("chatInput");
  const aiResponse = document.getElementById("aiResponse");

  window.sendMessage = async () => {
    if (!chatInput || !aiResponse) {
      return;
    }

    const message = chatInput.value.trim();
    if (!message) {
      aiResponse.innerText = "Silakan tulis pertanyaan terlebih dahulu.";
      return;
    }

    aiResponse.innerText = "AI sedang menyiapkan jawaban...";

    try {
      const webhookUrl = "https://oppachan.app.n8n.cloud/webhook/ai-agent";
      const executionMode = "production";
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          sessionId: "visitor1",
          requestContext: {
            headers: {
              "sec-fetch-user": "?1",
              "upgrade-insecure-requests": "1",
              "x-forwarded-for": "103.159.194.179, 162.158.108.41",
              "x-forwarded-host": "oppachan.app.n8n.cloud",
              "x-forwarded-port": "443",
              "x-forwarded-proto": "https",
              "x-forwarded-server": "traefik-prod-users-gwc-41-5d7cbdb65-ngscg",
              "x-is-trusted": "yes",
              "x-real-ip": "103.159.194.179",
            },
            params: {},
            query: {},
            body: {},
            webhookUrl,
            executionMode,
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal menghubungi AI agent.");
      }

      const data = await response.json();
      console.log(data);
      const normalizedReply =
        data?.reply ||
        data?.output ||
        data?.response ||
        data?.message ||
        (typeof data === "string" ? data : "");
      aiResponse.innerText =
        normalizedReply || "Belum ada jawaban dari AI agent.";
    } catch (error) {
      aiResponse.innerText = "Terjadi kendala. Coba lagi sebentar lagi.";
    }
  };
});
