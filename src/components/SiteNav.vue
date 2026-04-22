<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  brandName: {
    type: String,
    default: '胡小玉',
  },
  anchors: {
    type: Array,
    default: () => [],
  },
  ctaTargetId: {
    type: String,
    default: 'contact',
  },
})

const open = ref(false)
const active = ref('intro')

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  open.value = false
}

function onScroll() {
  const y = window.scrollY + 140
  for (const { id } of props.anchors) {
    const el = document.getElementById(id)
    if (!el) continue
    const top = el.offsetTop
    const bottom = top + el.offsetHeight
    if (y >= top && y < bottom) {
      active.value = id
      return
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="nav">
    <div class="nav__inner">
      <a class="nav__brand" href="#intro" @click.prevent="scrollTo('intro')">
        <span class="nav__mark" aria-hidden="true" />
        <span>{{ brandName }}</span>
      </a>

      <button
        type="button"
        class="nav__toggle"
        :aria-expanded="open"
        aria-label="菜单"
        @click="open = !open"
      >
        <span />
        <span />
      </button>

      <nav class="nav__center" :class="{ 'nav__center--open': open }">
        <a
          v-for="item in anchors"
          :key="item.id"
          :href="'#' + item.id"
          class="nav__link"
          :class="{ 'nav__link--active': active === item.id }"
          @click.prevent="scrollTo(item.id)"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="nav__cta">
        <button type="button" class="btn btn--primary btn--sm" @click="scrollTo(ctaTargetId)">
          联系我
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: color-mix(in srgb, var(--bg) 88%, white);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
}

.nav__inner {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0.85rem 1.35rem;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1rem;
}

.nav__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--text-heading);
  text-decoration: none;
}

.nav__mark {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px var(--accent-soft);
}

.nav__center {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.15rem 0.25rem;
}

.nav__link {
  padding: 0.5rem 1rem;
  border-radius: var(--radius-pill);
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  transition:
    color 0.2s,
    background 0.2s;
}

.nav__link:hover {
  color: var(--text-heading);
  background: rgba(255, 255, 255, 0.7);
}

.nav__link--active {
  color: var(--text-heading);
  background: #fff;
  box-shadow: var(--shadow-sm);
}

.nav__cta {
  display: flex;
  justify-content: flex-end;
}

.btn {
  border: none;
  cursor: pointer;
  font-weight: 600;
  border-radius: var(--radius-pill);
  transition:
    background 0.2s,
    transform 0.15s;
}

.btn:active {
  transform: scale(0.98);
}

.btn--primary {
  background: var(--accent);
  color: #fff;
  box-shadow: 0 10px 24px rgba(123, 161, 132, 0.35);
}

.btn--primary:hover {
  background: var(--accent-hover);
}

.btn--sm {
  padding: 0.55rem 1.25rem;
  font-size: 0.9rem;
}

.nav__toggle {
  display: none;
  grid-column: 2;
  justify-self: end;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: #fff;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 6px;
  cursor: pointer;
}

.nav__toggle span {
  display: block;
  width: 18px;
  height: 2px;
  background: var(--text-heading);
  border-radius: 2px;
}

@media (max-width: 900px) {
  .nav__inner {
    grid-template-columns: auto auto;
    grid-template-rows: auto auto;
  }

  .nav__toggle {
    display: inline-flex;
  }

  .nav__cta {
    display: none;
  }

  .nav__center {
    grid-column: 1 / -1;
    display: none;
    flex-direction: column;
    align-items: stretch;
    padding: 0.5rem 0 0.75rem;
    gap: 0.25rem;
  }

  .nav__center--open {
    display: flex;
  }

  .nav__link {
    text-align: center;
  }
}

@media (min-width: 901px) {
  .nav__toggle {
    display: none !important;
  }

  .nav__cta {
    display: flex;
  }
}
</style>
