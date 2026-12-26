/*
  lessons.js — lesson list, category filter, and single-lesson page.
  Data lives in data/lessons.json so adding a lesson never means editing HTML.
*/

const CATEGORY_LABELS = {
  english: "English",
  dutch: "Dutch",
  programming: "Programming",
  "software-testing": "Software Testing",
};

/** Load lessons once. Returns an empty array if the file cannot be read. */
async function loadLessons() {
  try {
    const response = await fetch("data/lessons.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Could not load lessons:", error);
    return [];
  }
}

/** Build one lesson card with DOM methods (safe: no innerHTML with data). */
function createLessonCard(lesson) {
  const card = document.createElement("article");
  card.className = "card";

  const tag = document.createElement("span");
  tag.className = "card__tag";
  tag.textContent = CATEGORY_LABELS[lesson.category] || lesson.category;

  const title = document.createElement("h3");
  const link = document.createElement("a");
  link.href = `lesson.html?id=${encodeURIComponent(lesson.id)}`;
  link.textContent = lesson.title;
  title.append(link);

  const summary = document.createElement("p");
  summary.textContent = lesson.summary;

  const meta = document.createElement("p");
  meta.className = "lesson-meta";
  meta.textContent = [
    lesson.level,
    lesson.durationMinutes ? `${lesson.durationMinutes} min` : null,
    lesson.youtubeId ? "Video available" : "Video coming soon",
  ].filter(Boolean).join(" • ");

  card.append(tag, title, summary, meta);
  return card;
}

function renderLessons(container, lessons) {
  container.replaceChildren();

  if (lessons.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No lessons in this category yet. The first lessons are coming soon.";
    container.append(empty);
    return;
  }

  lessons.forEach((lesson) => container.append(createLessonCard(lesson)));
}

/** learn.html + homepage "latest lessons" section. */
async function initLessonList() {
  const container = document.querySelector("[data-lesson-list]");
  if (!container) return;

  const lessons = await loadLessons();
  const limit = Number(container.dataset.limit || lessons.length);
  renderLessons(container, lessons.slice(0, limit));

  const filterButtons = document.querySelectorAll("[data-filter]");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");

      const category = button.dataset.filter;
      const visible = category === "all"
        ? lessons
        : lessons.filter((lesson) => lesson.category === category);
      renderLessons(container, visible);
    });
  });
}

/** lesson.html?id=... — one template for every lesson. */
async function initLessonPage() {
  const root = document.querySelector("[data-lesson-page]");
  if (!root) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const lessons = await loadLessons();
  const lesson = lessons.find((item) => item.id === id);

  const title = root.querySelector("[data-lesson-title]");
  const meta = root.querySelector("[data-lesson-meta]");
  const summary = root.querySelector("[data-lesson-summary]");
  const videoWrap = root.querySelector("[data-lesson-video]");

  if (!lesson) {
    title.textContent = "Lesson not found";
    summary.textContent = "This lesson may have moved. Please choose another lesson from the Learn page.";
    return;
  }

  document.title = `${lesson.title} | Learn with Majed Abakr`;
  title.textContent = lesson.title;
  meta.textContent = `${CATEGORY_LABELS[lesson.category] || lesson.category} • ${lesson.level}`;
  summary.textContent = lesson.summary;

  if (lesson.youtubeId) {
    const iframe = document.createElement("iframe");
    iframe.className = "video-frame";
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(lesson.youtubeId)}`;
    iframe.title = lesson.title;
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    videoWrap.replaceChildren(iframe);
  } else {
    videoWrap.innerHTML = '<div class="empty-state">Video coming soon. The lesson notes will appear here with the video.</div>';
  }
}

initLessonList();
initLessonPage();
