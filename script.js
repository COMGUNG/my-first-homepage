document.addEventListener("DOMContentLoaded", () => {
  const heroButton = document.querySelector(".hero__button");
  const animateTargets = document.querySelectorAll("[data-animate]");
  const filterButtons = document.querySelectorAll(".filter-button");
  const timelineItems = document.querySelectorAll(".timeline__item");
  const copyButtons = document.querySelectorAll(".copy-button");
  const contactStatus = document.querySelector(".contact__status");
  const tiltCards = document.querySelectorAll("[data-tilt]");

  if (heroButton) {
    heroButton.addEventListener("click", (event) => {
      const href = heroButton.getAttribute("href");
      if (href && href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  }

  if (animateTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -80px 0px",
      }
    );

    animateTargets.forEach((target) => observer.observe(target));
  }

  if (filterButtons.length && timelineItems.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.getAttribute("data-filter");
        filterButtons.forEach((other) => other.classList.remove("is-active"));
        button.classList.add("is-active");

        timelineItems.forEach((item) => {
          const tags = item.getAttribute("data-tags")?.split(",") ?? [];
          if (selected === "all" || tags.includes(selected)) {
            item.classList.remove("is-hidden");
            requestAnimationFrame(() => {
              item.setAttribute("aria-hidden", "false");
            });
          } else {
            item.classList.add("is-hidden");
            item.setAttribute("aria-hidden", "true");
          }
        });
      });
    });
  }

  if (copyButtons.length && navigator.clipboard) {
    copyButtons.forEach((button) => {
      button.addEventListener("click", async () => {
        const value = button.getAttribute("data-copy") ?? "";
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          setStatusMessage(`복사 완료! ${value}`);
          pulse(button);
        } catch (error) {
          console.error(error);
          setStatusMessage("복사 실패! 브라우저 권한을 확인해주세요.");
        }
      });
    });
  }

  if (tiltCards.length) {
    tiltCards.forEach((card) => {
      const maxTilt = 12;
      const resetTilt = () => {
        card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg)";
      };

      card.addEventListener("mousemove", (event) => {
        const bounds = card.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        const centerX = bounds.width / 2;
        const centerY = bounds.height / 2;

        const rotateX = ((y - centerY) / centerY) * -maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;

        card.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(
          2
        )}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      });

      card.addEventListener("mouseleave", () => {
        resetTilt();
      });

      card.addEventListener("mouseenter", () => {
        card.style.transition = "transform 0.1s ease";
      });

      card.addEventListener("transitionend", () => {
        card.style.transition = "transform 0.3s ease";
      });

      resetTilt();
    });
  }

  function setStatusMessage(message) {
    if (!contactStatus) return;
    contactStatus.textContent = message;
    contactStatus.classList.add("is-visible");
    clearTimeout(setStatusMessage.timeoutId);
    setStatusMessage.timeoutId = window.setTimeout(() => {
      contactStatus.classList.remove("is-visible");
      contactStatus.textContent = "";
    }, 2600);
  }

  function pulse(element) {
    element.classList.add("is-pulsing");
    setTimeout(() => element.classList.remove("is-pulsing"), 600);
  }
});

