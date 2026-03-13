document.addEventListener("DOMContentLoaded", () => {
  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  const navToggle = document.querySelector(".nav-toggle");
  const primaryNavigation = document.getElementById("primary-navigation");
  const closeMobileNav = () => {
    document.body.classList.remove("nav-open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  };
  if (navToggle && primaryNavigation) {
    navToggle.addEventListener("click", () => {
      const isOpen = document.body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    primaryNavigation.addEventListener("click", (e) => {
      const target = e.target;
      if (target && target.tagName === "A") closeMobileNav();
    });
    document.addEventListener("pointerdown", (e) => {
      if (!document.body.classList.contains("nav-open")) return;
      const target = e.target;
      if (!target) return;
      if (navToggle.contains(target) || primaryNavigation.contains(target))
        return;
      closeMobileNav();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMobileNav();
    });
  }

  // Hero Reveal animations on load
  const heroTl = gsap.timeline();
  heroTl.to(".hero .reveal", {
    opacity: 1,
    y: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: "power4.out",
    delay: 0.5,
  });

  // About & Project section reveal on scroll
  gsap.utils
    .toArray(".reveal")
    .filter((el) => !el.closest(".hero"))
    .forEach((el) => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: 50,
          scale: 0.95,
        },
        {
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
        },
      );
    });

  // Three.js Border Animation
  initThreeBorder();

  // p5.js Background Particles
  initP5Background();

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
        });
      }
      closeMobileNav();
    });
  });
});

function initP5Background() {
  new p5((p) => {
    let particles = [];
    const count = 80;

    p.setup = () => {
      const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
      canvas.parent("p5-background");
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(p));
      }
    };

    p.draw = () => {
      p.clear();
      for (let particle of particles) {
        particle.update();
        particle.draw();
      }
    };

    p.windowResized = () => {
      p.resizeCanvas(p.windowWidth, p.windowHeight);
    };

    class Particle {
      constructor(p) {
        this.p = p;
        this.reset();
      }

      reset() {
        this.x = this.p.random(this.p.width);
        this.y = this.p.random(this.p.height);
        this.size = this.p.random(1, 4);
        this.speedX = this.p.random(-0.5, 0.5);
        this.speedY = this.p.random(-0.5, 0.5);
        this.alpha = this.p.random(50, 150);
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (
          this.x < 0 ||
          this.x > this.p.width ||
          this.y < 0 ||
          this.y > this.p.height
        ) {
          this.reset();
        }
      }

      draw() {
        this.p.noStroke();
        this.p.fill(56, 189, 248, this.alpha);
        this.p.circle(this.x, this.y, this.size);
      }
    }
  });
}

function initThreeBorder() {
  const container = document.getElementById("three-border-canvas");
  if (!container) return;

  const width = 260;
  const height = 260;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);

  // Create a glowing ring
  const geometry = new THREE.TorusGeometry(3.0, 0.08, 16, 100);
  const material = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.8,
    side: THREE.DoubleSide,
  });
  const torus = new THREE.Mesh(geometry, material);
  scene.add(torus);

  // Add a second, thinner glowing ring for complexity
  const geometry2 = new THREE.TorusGeometry(3.2, 0.03, 16, 100);
  const material2 = new THREE.MeshBasicMaterial({
    color: 0x66e0ff,
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide,
  });
  const torus2 = new THREE.Mesh(geometry2, material2);
  scene.add(torus2);

  // Animation loop
  function animate() {
    requestAnimationFrame(animate);

    torus.rotation.x += 0.01;
    torus.rotation.y += 0.005;
    torus.rotation.z += 0.01;

    torus2.rotation.x -= 0.005;
    torus2.rotation.y -= 0.01;
    torus2.rotation.z += 0.015;

    // Pulsing opacity and scale
    const time = Date.now() * 0.002;
    material.opacity = 0.5 + Math.sin(time) * 0.3;
    material2.opacity = 0.3 + Math.cos(time * 1.5) * 0.2;

    const scale = 1 + Math.sin(time * 0.5) * 0.05;
    torus.scale.set(scale, scale, scale);

    renderer.render(scene, camera);
  }

  animate();
}
