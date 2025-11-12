'use client';

import { useEffect } from "react";

const timelineItems = [
  {
    year: "2021",
    title: "수능 생명과학 백분위 100",
    description: "생명과학 과목에서 백분위 100을 달성했습니다.",
    link: {
      href: "https://youtu.be/VbDtv0SZ2Vg?si=nNS_SCVAoqNW3QtF",
      label: "영상 보기",
    },
    tags: ["학업"],
  },
  {
    year: "2022",
    title: "옷 색깔 매칭 웹사이트 제작",
    description: "색 조합 추천 기능을 갖춘 웹사이트를 제작했습니다.",
    link: {
      href: "https://comgung.github.io/cloth-color-matching/",
      label: "프로젝트 바로가기",
    },
    tags: ["프로젝트"],
  },
  {
    year: "2023",
    title: "나라 지키기",
    description: "국가의 부름을 받아 헌신한 한 해였습니다.",
    tags: ["병역"],
  },
  {
    year: "2024",
    title: "나라 지키기",
    description: "매일을 성실하게 보내며 책임감을 키웠습니다.",
    tags: ["병역"],
  },
  {
    year: "2025",
    title: "3계층 MLP 모델 가중치 업데이트 최적화",
    description: "모델 학습 효율을 높이는 알고리즘을 연구하고 개선했습니다.",
    tags: ["연구"],
  },
];

const projectCards = [
  {
    title: "프로젝트 A",
    description:
      "사용자 친화적인 UI를 중점으로 한 웹 앱. React와 Tailwind CSS를 사용했습니다.",
    href: "#",
  },
  {
    title: "프로젝트 B",
    description:
      "REST API와 연동되는 대시보드. 데이터 시각화와 상태 관리에 집중했습니다.",
    href: "#",
  },
  {
    title: "프로젝트 C",
    description:
      "팀 협업으로 진행한 모바일 반응형 페이지. 디자인 시스템을 구축했습니다.",
    href: "#",
  },
];

const filterLabels = [
  { key: "all", label: "전체" },
  { key: "학업", label: "학업" },
  { key: "프로젝트", label: "프로젝트" },
  { key: "병역", label: "병역" },
  { key: "연구", label: "연구" },
];

export default function HomePage() {
  useEffect(() => {
    const cleanupFns = [];

    const heroButton = document.querySelector(".hero__button");
    if (heroButton) {
      const onHeroButtonClick = (event) => {
        const href = heroButton.getAttribute("href");
        if (href && href.startsWith("#")) {
          const target = document.querySelector(href);
          if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
          }
        }
      };
      heroButton.addEventListener("click", onHeroButtonClick);
      cleanupFns.push(() =>
        heroButton.removeEventListener("click", onHeroButtonClick)
      );
    }

    const animateTargets = document.querySelectorAll("[data-animate]");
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
      cleanupFns.push(() => observer.disconnect());
    }

    const filterButtons = document.querySelectorAll(".filter-button");
    const timelineElements = document.querySelectorAll(".timeline__item");
    if (filterButtons.length && timelineElements.length) {
      const onFilterClick = (event) => {
        const button = event.currentTarget;
        const selected = button.getAttribute("data-filter");
        filterButtons.forEach((other) =>
          other.classList.remove("is-active")
        );
        button.classList.add("is-active");

        timelineElements.forEach((item) => {
          const rawTags = item.getAttribute("data-tags");
          const tags = rawTags ? rawTags.split(",") : [];
          if (selected === "all" || tags.includes(selected)) {
            item.classList.remove("is-hidden");
            requestAnimationFrame(() => item.setAttribute("aria-hidden", "false"));
          } else {
            item.classList.add("is-hidden");
            item.setAttribute("aria-hidden", "true");
          }
        });
      };

      filterButtons.forEach((button) => {
        button.addEventListener("click", onFilterClick);
        cleanupFns.push(() =>
          button.removeEventListener("click", onFilterClick)
        );
      });
    }

    const contactStatus = document.querySelector(".contact__status");
    const copyButtons = document.querySelectorAll(".copy-button");
    let statusTimeoutId;

    const setStatusMessage = (message) => {
      if (!contactStatus) return;
      contactStatus.textContent = message;
      contactStatus.classList.add("is-visible");
      if (statusTimeoutId) {
        clearTimeout(statusTimeoutId);
      }
      statusTimeoutId = window.setTimeout(() => {
        contactStatus.classList.remove("is-visible");
        contactStatus.textContent = "";
      }, 2600);
    };

    const pulse = (element) => {
      element.classList.add("is-pulsing");
      window.setTimeout(() => element.classList.remove("is-pulsing"), 600);
    };

    if (copyButtons.length && navigator.clipboard) {
      copyButtons.forEach((button) => {
        const onCopyClick = async () => {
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
        };

        button.addEventListener("click", onCopyClick);
        cleanupFns.push(() => button.removeEventListener("click", onCopyClick));
      });
    }

    const tiltCards = document.querySelectorAll("[data-tilt]");
    if (tiltCards.length) {
      tiltCards.forEach((card) => {
        const maxTilt = 12;

        const resetTilt = () => {
          card.style.transform =
            "perspective(800px) rotateX(0deg) rotateY(0deg)";
        };

        const onMouseMove = (event) => {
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
        };

        const onMouseLeave = () => {
          resetTilt();
        };

        const onMouseEnter = () => {
          card.style.transition = "transform 0.1s ease";
        };

        const onTransitionEnd = () => {
          card.style.transition = "transform 0.3s ease";
        };

        card.addEventListener("mousemove", onMouseMove);
        card.addEventListener("mouseleave", onMouseLeave);
        card.addEventListener("mouseenter", onMouseEnter);
        card.addEventListener("transitionend", onTransitionEnd);
        resetTilt();

        cleanupFns.push(() => {
          card.removeEventListener("mousemove", onMouseMove);
          card.removeEventListener("mouseleave", onMouseLeave);
          card.removeEventListener("mouseenter", onMouseEnter);
          card.removeEventListener("transitionend", onTransitionEnd);
        });
      });
    }

    return () => {
      cleanupFns.forEach((fn) => fn());
      if (contactStatus) {
        contactStatus.classList.remove("is-visible");
        contactStatus.textContent = "";
      }
      if (statusTimeoutId) {
        clearTimeout(statusTimeoutId);
      }
    };
  }, []);

  return (
    <>
      <header className="hero">
        <div className="hero__content">
          <h1>진혁이의 성장 일지</h1>
          <p>배움과 도전을 통해 성장해 온 기록을 담았습니다.</p>
          <a className="hero__button" href="#timeline">
            타임라인 보기
          </a>
        </div>
      </header>

      <main>
        <section className="intro" id="about">
          <div className="section-header" data-animate>
            <span className="eyebrow">소개</span>
            <h2>About Me</h2>
            <p className="section-subtitle">
              꾸준한 학습과 기록으로 성장하는 백엔드 &amp; AI 개발자 지망생
            </p>
          </div>
          <div className="intro__flex" data-animate>
            <img
              src="/images/profile.jpg"
              alt="프로필 사진"
              className="intro__photo"
              width={400}
              height={400}
            />
            <div>
              <p>안녕하세요! 새로운 것을 배우고 공유하는 것을 좋아하는 진혁입니다.</p>
              <p>
                백엔드 개발과 인공지능 분야에 관심이 많고, 꾸준한 기록을 통해 스스로의 성장을 확인하고 있습니다.
              </p>
              <ul className="intro__chips">
                <li>Python &amp; Java</li>
                <li>ML Research</li>
              </ul>
              <div className="intro__meta">
                <div className="intro__meta-item">
                  <span className="intro__meta-label">MBTI</span>
                  <span className="intro__meta-value">ISTJ</span>
                </div>
                <div className="intro__meta-item">
                  <span className="intro__meta-label">취미</span>
                  <span className="intro__meta-value">헬스, 풋살</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="timeline" id="timeline">
          <div className="section-header" data-animate>
            <span className="eyebrow">연혁</span>
            <h2>성장 타임라인</h2>
            <p className="section-subtitle">
              시간이 지날수록 더욱 깊어진 도전과 경험을 살펴보세요.
            </p>
          </div>
          <div className="timeline__filters" data-animate>
            {filterLabels.map((filter) => (
              <button
                key={filter.key}
                className={`filter-button${filter.key === "all" ? " is-active" : ""}`}
                data-filter={filter.key}
                type="button"
              >
                {filter.label}
              </button>
            ))}
          </div>
          <ol className="timeline__list">
            {timelineItems.map((item) => (
              <li
                key={item.title}
                className="timeline__item"
                data-tags={item.tags.join(",")}
                data-animate
              >
                <span className="timeline__date">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.description}{" "}
                    {item.link ? (
                      <a href={item.link.href} target="_blank" rel="noreferrer">
                        {item.link.label}
                      </a>
                    ) : null}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="projects" id="projects">
          <div className="section-header" data-animate>
            <span className="eyebrow">작업물</span>
            <h2>대표 프로젝트</h2>
            <p className="section-subtitle">
              기술적 호기심을 바탕으로 만든 프로젝트들을 소개합니다.
            </p>
          </div>
          <div className="projects__grid" data-animate>
            {projectCards.map((project) => (
              <article key={project.title} className="project-card" data-tilt>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.href} className="projects__link">
                  자세히 보기
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="section-header" data-animate>
            <span className="eyebrow">연락하기</span>
            <h2>Contact</h2>
            <p className="section-subtitle">
              협업이나 질문이 있다면 언제든 연락 주세요.
            </p>
          </div>
          <div className="contact__grid" data-animate>
            <div className="contact__card">
              <h3>이메일</h3>
              <button className="copy-button" data-copy="jinhyeok@example.com" type="button">
                <span className="copy-button__icon" aria-hidden="true">
                  📧
                </span>
                <span className="copy-button__label">jinhyeok@example.com</span>
              </button>
            </div>
            <div className="contact__card">
              <h3>GitHub</h3>
              <a
                href="https://github.com/username"
                target="_blank"
                rel="noreferrer"
                className="contact__link"
              >
                github.com/username
              </a>
            </div>
          </div>
          <p className="contact__status" role="status" aria-live="polite"></p>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2025 진혁이의 성장 일지. All rights reserved.</p>
      </footer>
    </>
  );
}


