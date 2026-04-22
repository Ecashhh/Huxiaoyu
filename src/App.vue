<script setup>
import { ref } from 'vue'
import {
  ArrowRight,
  Code2,
  LineChart,
  Smartphone,
  Sparkles,
  Send,
} from 'lucide-vue-next'
import SiteNav from './components/SiteNav.vue'
import {
  profile,
  jobs,
  projects,
  education,
  skills,
  skillBento,
  socialLinks,
} from './data/resume.js'

const anchors = [
  { id: 'intro', label: '概览' },
  { id: 'jobs', label: '工作经历' },
  { id: 'skills', label: '技能栈' },
  { id: 'projects', label: '项目' },
  { id: 'education', label: '教育' },
  { id: 'contact', label: '联系' },
]

const form = ref({
  name: '',
  email: profile.email,
  subject: '沟通机会',
  message: '',
})

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function submitContact(e) {
  e.preventDefault()
  const sub = encodeURIComponent(
    `[简历站] ${form.value.subject} — ${form.value.name || '访客'}`,
  )
  const body = encodeURIComponent(
    `${form.value.message}\n\n发件人邮箱：${form.value.email}`,
  )
  window.location.href = `mailto:${profile.email}?subject=${sub}&body=${body}`
}

function bentoIcon(title) {
  if (title.includes('可视化')) return LineChart
  if (title.includes('跨端')) return Smartphone
  return Sparkles
}
</script>

<template>
  <SiteNav :brand-name="profile.name" :anchors="anchors" />

  <main class="page">
    <!-- Hero -->
    <section id="intro" class="section hero">
      <div class="hero__grid">
        <div class="hero__copy">
          <p class="badge">求职意向 · {{ profile.city }} · {{ profile.intention }}</p>
          <h1 class="hero__title">
            工程化驱动的
            <span class="hero__accent">前端开发工程师</span>
          </h1>
          <p class="hero__lead">{{ profile.tagline }}</p>
          <div class="hero__actions">
            <button type="button" class="btn btn--primary" @click="scrollTo('projects')">
              查看项目
            </button>
            <button type="button" class="btn btn--ghost" @click="scrollTo('contact')">
              联系我
            </button>
          </div>
          <ul class="meta-chips" aria-label="概要信息">
            <li>从业 {{ profile.experienceYears }}</li>
            <li>{{ profile.city }}</li>
            <li>Vue / 工程化 / 可视化</li>
          </ul>
        </div>

        <div class="hero__visual">
          <div class="hero__blob" aria-hidden="true" />
          <div class="hero__photo card-elevated">
            <span class="hero__initial" aria-hidden="true">{{ profile.name.slice(0, 1) }}</span>
            <span class="sr-only">{{ profile.name }} 头像占位</span>
          </div>
          <div class="hero__float card-elevated">
            <strong>8+</strong>
            <span>年项目经验</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline jobs -->
    <section id="jobs" class="section">
      <header class="section-head">
        <h2 class="section-head__title">工作经历</h2>
        <p class="section-head__sub">时间轴 · 由近及远</p>
      </header>

      <div class="timeline">
        <div class="timeline__rail" aria-hidden="true" />
        <article
          v-for="(job, index) in jobs"
          :key="job.company"
          class="timeline__row"
          :class="index % 2 === 0 ? 'timeline__row--left' : 'timeline__row--right'"
        >
          <div class="timeline__dot-wrap">
            <span
              class="timeline__dot"
              :class="index === 0 ? 'timeline__dot--accent' : 'timeline__dot--warm'"
            />
          </div>
          <div class="timeline__card card-elevated">
            <div class="timeline__meta">
              <time>{{ job.period }}</time>
              <span v-if="index === 0" class="pill">当前</span>
            </div>
            <h3 class="timeline__company">{{ job.company }}</h3>
            <p class="timeline__role">{{ job.role }}</p>
            <ul class="bullet-list">
              <li v-for="(line, i) in job.highlights" :key="i">{{ line }}</li>
            </ul>
            <div class="tag-row">
              <span v-for="(a, i) in job.achievements" :key="i" class="tag">{{ a }}</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Bento skills -->
    <section id="skills" class="section">
      <header class="section-head section-head--row">
        <div>
          <h2 class="section-head__title">技能栈</h2>
          <p class="section-head__sub">工程 · 可视化 · 跨端</p>
        </div>
      </header>

      <div class="bento">
        <article class="bento__featured card-elevated">
          <div class="bento__icon-wrap">
            <Code2 :size="26" stroke-width="1.75" />
          </div>
          <h3>{{ skillBento.featured.title }}</h3>
          <p>{{ skillBento.featured.body }}</p>
          <div class="pill-row">
            <span v-for="t in skillBento.featured.tags" :key="t" class="pill-tag">{{ t }}</span>
          </div>
        </article>

        <article
          v-for="tile in skillBento.tiles"
          :key="tile.title"
          class="bento__tile card-elevated"
          :data-variant="tile.variant"
        >
          <div class="bento__icon-wrap bento__icon-wrap--sm">
            <component :is="bentoIcon(tile.title)" :size="22" stroke-width="1.75" />
          </div>
          <h3>{{ tile.title }}</h3>
          <p>{{ tile.body }}</p>
          <div class="pill-row pill-row--compact">
            <span v-for="t in tile.tags" :key="t" class="pill-tag pill-tag--dark">{{ t }}</span>
          </div>
        </article>
      </div>

      <details class="details card-elevated">
        <summary>展开完整专业技能（与简历 PDF 一致）</summary>
        <ol class="skills-long">
          <li v-for="(s, i) in skills" :key="i">{{ s }}</li>
        </ol>
      </details>
    </section>

    <!-- Projects -->
    <section id="projects" class="section">
      <header class="section-head section-head--row">
        <div>
          <h2 class="section-head__title">精选项目</h2>
          <p class="section-head__sub">近期交付与代表性作品</p>
        </div>
        <button type="button" class="link-arrow" @click="scrollTo('contact')">
          有合作意向
          <ArrowRight :size="18" stroke-width="2" />
        </button>
      </header>

      <div class="project-grid">
        <article v-for="(p, idx) in projects" :key="p.name" class="project-card card-elevated">
          <div class="project-card__mock" :class="idx % 2 === 0 ? 'is-dark' : 'is-light'">
            <div class="mock__top">
              <span /><span /><span />
            </div>
            <div class="mock__body">
              <div class="mock__side" />
              <div class="mock__main">
                <div class="mock__bar" />
                <div class="mock__bar mock__bar--short" />
                <div class="mock__chart">
                  <span v-for="n in 6" :key="n" class="mock__col" />
                </div>
              </div>
            </div>
          </div>
          <div class="project-card__body">
            <div class="project-card__head">
              <h3>{{ p.name }}</h3>
              <span class="project-card__time">{{ p.period }}</span>
            </div>
            <p v-if="p.role" class="project-card__role">{{ p.role }}</p>
            <p class="project-card__stack">{{ p.stack }}</p>
            <p class="project-card__summary">{{ p.summary }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- Education -->
    <section id="education" class="section section--tight">
      <header class="section-head">
        <h2 class="section-head__title">教育经历</h2>
      </header>
      <article class="edu-strip card-elevated">
        <div>
          <h3>{{ education.school }}</h3>
          <p>{{ education.major }} · {{ education.degree }}</p>
        </div>
        <time>{{ education.period }}</time>
      </article>
    </section>

    <!-- Contact -->
    <section id="contact" class="section">
      <div class="contact card-elevated">
        <header class="contact__head">
          <h2>一起把产品做好</h2>
          <p>留下你的信息与需求，我会通过邮件尽快回复。</p>
        </header>
        <form class="contact__form" @submit="submitContact">
          <div class="form__row">
            <label class="field">
              <span>姓名</span>
              <input v-model="form.name" type="text" name="name" autocomplete="name" placeholder="怎么称呼您" />
            </label>
            <label class="field">
              <span>邮箱</span>
              <input v-model="form.email" type="email" name="email" autocomplete="email" required />
            </label>
          </div>
          <label class="field">
            <span>主题</span>
            <select v-model="form.subject" name="subject">
              <option>沟通机会</option>
              <option>项目合作</option>
              <option>其他</option>
            </select>
          </label>
          <label class="field">
            <span>留言</span>
            <textarea
              v-model="form.message"
              name="message"
              rows="4"
              placeholder="简单介绍背景、时间节点与期望…"
              required
            />
          </label>
          <button type="submit" class="btn btn--primary btn--block">
            <Send :size="18" stroke-width="2" class="btn__icon" />
            发送邮件
          </button>
        </form>
      </div>
    </section>

    <footer class="footer">
      <span class="footer__brand">{{ profile.name }}</span>
      <span class="footer__copy">© {{ new Date().getFullYear() }} · 前端开发</span>
      <nav class="footer__social" aria-label="社交与联系方式">
        <a v-for="s in socialLinks" :key="s.label" :href="s.href">{{ s.label }}</a>
      </nav>
    </footer>
  </main>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.page {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 1.35rem 4.5rem;
}

.section {
  padding-top: 4.5rem;
  scroll-margin-top: 100px;
}

.section--tight {
  padding-top: 2.5rem;
}

.card-elevated {
  background: var(--bg-elevated);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  border: 1px solid var(--border);
}

.section-head {
  margin-bottom: 1.75rem;
}

.section-head--row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.section-head__title {
  margin: 0;
  font-size: clamp(1.35rem, 2.2vw, 1.6rem);
  font-weight: 700;
  color: var(--text-heading);
  letter-spacing: -0.02em;
}

.section-head__sub {
  margin: 0.35rem 0 0;
  color: var(--text-muted);
  font-size: 0.95rem;
}

.link-arrow {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  border: none;
  background: none;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--accent);
  padding: 0.35rem 0;
}

.link-arrow:hover {
  text-decoration: underline;
}

/* Hero */
.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(260px, 0.95fr);
  gap: 2.5rem;
  align-items: center;
  padding-top: 1rem;
}

@media (max-width: 900px) {
  .hero__grid {
    grid-template-columns: 1fr;
  }
}

.badge {
  display: inline-block;
  margin: 0 0 1rem;
  padding: 0.35rem 0.9rem;
  border-radius: var(--radius-pill);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
}

.hero__title {
  margin: 0;
  font-size: clamp(2rem, 4.6vw, 3rem);
  line-height: 1.12;
  font-weight: 700;
  color: var(--text-heading);
  letter-spacing: -0.03em;
}

.hero__accent {
  display: block;
  color: var(--accent);
}

.hero__lead {
  margin: 1.15rem 0 0;
  max-width: 46ch;
  color: var(--text-muted);
  font-size: 1.02rem;
}

.hero__actions {
  margin-top: 1.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.btn {
  border: none;
  cursor: pointer;
  font-weight: 600;
  border-radius: var(--radius-pill);
  font-size: 0.95rem;
  padding: 0.75rem 1.5rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  transition:
    background 0.2s,
    color 0.2s,
    transform 0.15s;
}

.btn:active {
  transform: scale(0.98);
}

.btn--primary {
  background: var(--accent);
  color: #fff;
  box-shadow: 0 14px 32px rgba(123, 161, 132, 0.38);
}

.btn--primary:hover {
  background: var(--accent-hover);
}

.btn--ghost {
  background: #fff;
  color: var(--text-heading);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
}

.btn--ghost:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.btn--block {
  width: 100%;
  padding: 0.95rem 1.25rem;
  margin-top: 0.25rem;
}

.btn__icon {
  flex-shrink: 0;
}

.meta-chips {
  list-style: none;
  margin: 1.75rem 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.meta-chips li {
  padding: 0.4rem 0.85rem;
  border-radius: var(--radius-pill);
  font-size: 0.85rem;
  color: var(--text-muted);
  background: #fff;
  border: 1px solid var(--border);
}

.hero__visual {
  position: relative;
  justify-self: end;
  width: min(100%, 380px);
}

.hero__blob {
  position: absolute;
  inset: 8% -6% auto -10%;
  height: 88%;
  border-radius: 40% 60% 55% 45% / 45% 50% 50% 55%;
  background: linear-gradient(145deg, var(--sage), #c5dfc9);
  opacity: 0.85;
  filter: blur(0px);
}

.hero__photo {
  position: relative;
  aspect-ratio: 4 / 5;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: var(--radius-lg);
}

.hero__initial {
  font-size: clamp(4rem, 14vw, 6rem);
  font-weight: 700;
  color: var(--accent);
  user-select: none;
}

.hero__float {
  position: absolute;
  left: 0.85rem;
  bottom: 0.85rem;
  padding: 0.65rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  font-size: 0.78rem;
  color: var(--text-muted);
}

.hero__float strong {
  font-size: 1.35rem;
  color: var(--text-heading);
}

@media (max-width: 900px) {
  .hero__visual {
    justify-self: center;
  }
}

/* Timeline */
.timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0.5rem 0 0;
}

.timeline__rail {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(
    180deg,
    transparent,
    rgba(123, 161, 132, 0.35) 8%,
    rgba(123, 161, 132, 0.35) 92%,
    transparent
  );
  transform: translateX(-50%);
}

.timeline__row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: start;
  gap: 0.5rem 1.25rem;
}

.timeline__dot-wrap {
  grid-column: 2;
  display: flex;
  justify-content: center;
  padding-top: 1.25rem;
}

.timeline__dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 3px solid #fff;
  box-shadow: var(--shadow-sm);
}

.timeline__dot--accent {
  background: var(--accent);
}

.timeline__dot--warm {
  background: #e8a598;
}

.timeline__card {
  max-width: 460px;
  padding: 1.35rem 1.5rem;
}

.timeline__row--left .timeline__card {
  grid-column: 1;
  justify-self: end;
  text-align: right;
}

.timeline__row--left .bullet-list,
.timeline__row--left .tag-row {
  text-align: left;
}

.timeline__row--right .timeline__card {
  grid-column: 3;
  justify-self: start;
}

@media (max-width: 820px) {
  .timeline__rail {
    left: 18px;
    transform: none;
  }

  .timeline__row {
    grid-template-columns: auto 1fr;
    gap: 0.75rem 1rem;
  }

  .timeline__dot-wrap {
    grid-column: 1;
    padding-top: 0.5rem;
  }

  .timeline__card {
    grid-column: 2 !important;
    justify-self: stretch !important;
    max-width: none;
    text-align: left !important;
  }
}

.timeline__meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  color: var(--text-muted);
  font-size: 0.88rem;
  font-variant-numeric: tabular-nums;
}

.timeline__row--left .timeline__meta {
  justify-content: flex-end;
}

.pill {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.2rem 0.55rem;
  border-radius: var(--radius-pill);
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid var(--accent-border);
}

.timeline__company {
  margin: 0.4rem 0 0;
  font-size: 1.12rem;
  color: var(--text-heading);
}

.timeline__role {
  margin: 0.25rem 0 0.75rem;
  color: var(--text-muted);
  font-size: 0.92rem;
}

.bullet-list {
  margin: 0;
  padding-left: 1.1rem;
  color: var(--text);
  line-height: 1.65;
  font-size: 0.92rem;
}

.bullet-list li + li {
  margin-top: 0.4rem;
}

.tag-row {
  margin-top: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.tag {
  font-size: 0.78rem;
  padding: 0.28rem 0.55rem;
  border-radius: 10px;
  background: var(--bg);
  border: 1px solid var(--border);
  color: var(--text-muted);
}

/* Bento */
.bento {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  grid-template-rows: auto auto;
  gap: 1rem;
}

.bento__featured {
  grid-row: span 2;
  padding: 1.75rem 1.6rem;
}

.bento__featured h3 {
  margin: 1rem 0 0.5rem;
  font-size: 1.25rem;
  color: var(--text-heading);
}

.bento__featured p {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.95rem;
  max-width: 42ch;
}

.bento__tile {
  padding: 1.25rem 1.35rem;
}

.bento__tile h3 {
  margin: 0.65rem 0 0.35rem;
  font-size: 1.05rem;
  color: var(--text-heading);
}

.bento__tile p {
  margin: 0 0 0.75rem;
  font-size: 0.88rem;
  color: var(--text-muted);
}

.bento__icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  background: var(--accent-soft);
  color: var(--accent);
}

.bento__icon-wrap--sm {
  width: 42px;
  height: 42px;
  border-radius: 14px;
}

.bento__tile[data-variant='peach'] {
  background: linear-gradient(180deg, #fff 0%, var(--peach) 100%);
}

.bento__tile[data-variant='sage'] {
  background: linear-gradient(180deg, #fff 0%, var(--sage) 100%);
}

.bento__tile[data-variant='mist'] {
  background: linear-gradient(180deg, #fff 0%, var(--mist) 100%);
}

.bento__tile[data-variant='peach'] .bento__icon-wrap,
.bento__tile[data-variant='sage'] .bento__icon-wrap,
.bento__tile[data-variant='mist'] .bento__icon-wrap {
  background: rgba(255, 255, 255, 0.75);
  color: var(--text-heading);
}

@media (max-width: 860px) {
  .bento {
    grid-template-columns: 1fr;
  }

  .bento__featured {
    grid-row: auto;
  }
}

.pill-row {
  margin-top: 1.25rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.pill-row--compact {
  margin-top: 0.65rem;
}

.pill-tag {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.35rem 0.65rem;
  border-radius: var(--radius-pill);
  background: var(--sage);
  color: var(--text-heading);
}

.pill-tag--dark {
  background: rgba(28, 25, 23, 0.06);
}

.details {
  margin-top: 1.25rem;
  padding: 1rem 1.25rem;
}

.details summary {
  cursor: pointer;
  font-weight: 600;
  color: var(--text-heading);
  list-style: none;
}

.details summary::-webkit-details-marker {
  display: none;
}

.skills-long {
  margin: 1rem 0 0;
  padding-left: 1.2rem;
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.7;
}

.skills-long li + li {
  margin-top: 0.45rem;
}

/* Projects */
.project-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

@media (max-width: 820px) {
  .project-grid {
    grid-template-columns: 1fr;
  }
}

.project-card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.project-card__mock {
  aspect-ratio: 16 / 10;
  padding: 0.85rem 1rem;
}

.project-card__mock.is-dark {
  background: linear-gradient(160deg, #1a1d24, #2a3140);
}

.project-card__mock.is-light {
  background: linear-gradient(160deg, #fff7f2, #fde8df);
}

.mock__top {
  display: flex;
  gap: 5px;
  margin-bottom: 0.65rem;
}

.mock__top span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
}

.is-light .mock__top span {
  background: rgba(61, 58, 54, 0.18);
}

.mock__body {
  display: flex;
  gap: 0.65rem;
  height: calc(100% - 1.2rem);
}

.mock__side {
  width: 22%;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
}

.is-light .mock__side {
  background: rgba(255, 255, 255, 0.65);
}

.mock__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.mock__bar {
  height: 8px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.12);
  width: 70%;
}

.mock__bar--short {
  width: 42%;
}

.is-light .mock__bar,
.is-light .mock__bar--short {
  background: rgba(61, 58, 54, 0.12);
}

.mock__chart {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 6px;
  padding-top: 0.5rem;
}

.mock__col {
  flex: 1;
  border-radius: 6px 6px 2px 2px;
  background: rgba(123, 161, 132, 0.55);
  height: 35%;
}

.mock__col:nth-child(2) {
  height: 55%;
}
.mock__col:nth-child(3) {
  height: 70%;
}
.mock__col:nth-child(4) {
  height: 48%;
}
.mock__col:nth-child(5) {
  height: 62%;
}
.mock__col:nth-child(6) {
  height: 40%;
}

.is-light .mock__col {
  background: rgba(232, 165, 152, 0.85);
}

.project-card__body {
  padding: 1.2rem 1.35rem 1.35rem;
}

.project-card__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.project-card__head h3 {
  margin: 0;
  font-size: 1.05rem;
  color: var(--text-heading);
}

.project-card__time {
  font-size: 0.82rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.project-card__role {
  margin: 0.35rem 0 0;
  font-size: 0.88rem;
  color: var(--accent);
  font-weight: 600;
}

.project-card__stack {
  margin: 0.45rem 0 0;
  font-size: 0.78rem;
  font-family: var(--mono);
  color: var(--text-muted);
}

.project-card__summary {
  margin: 0.65rem 0 0;
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.6;
}

/* Education */
.edu-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  padding: 1.15rem 1.35rem;
}

.edu-strip h3 {
  margin: 0;
  font-size: 1.05rem;
  color: var(--text-heading);
}

.edu-strip p {
  margin: 0.25rem 0 0;
  color: var(--text-muted);
  font-size: 0.92rem;
}

.edu-strip time {
  font-variant-numeric: tabular-nums;
  color: var(--text-muted);
  font-weight: 600;
}

/* Contact */
.contact {
  max-width: 720px;
  margin: 0 auto;
  padding: 2rem 1.75rem 2.25rem;
}

.contact__head h2 {
  margin: 0;
  font-size: clamp(1.35rem, 2.4vw, 1.65rem);
  color: var(--text-heading);
}

.contact__head p {
  margin: 0.5rem 0 0;
  color: var(--text-muted);
}

.contact__form {
  margin-top: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

@media (max-width: 560px) {
  .form__row {
    grid-template-columns: 1fr;
  }
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-size: 0.88rem;
  color: var(--text-muted);
}

.field input,
.field select,
.field textarea {
  border: none;
  border-radius: 16px;
  padding: 0.85rem 1rem;
  font: inherit;
  color: var(--text-heading);
  background: #f3f1ea;
  box-shadow: inset 0 0 0 1px transparent;
  transition: box-shadow 0.2s;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  box-shadow: inset 0 0 0 1px var(--accent-border);
  background: #fff;
}

.field textarea {
  resize: vertical;
  min-height: 120px;
}

/* Footer */
.footer {
  margin-top: 3.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  font-size: 0.88rem;
  color: var(--text-muted);
}

.footer__brand {
  font-weight: 700;
  color: var(--text-heading);
}

.footer__social {
  display: flex;
  gap: 1rem;
}

.footer__social a {
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 500;
}

.footer__social a:hover {
  color: var(--accent);
}
</style>
