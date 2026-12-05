<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData, useRoute } from 'vitepress'
import { ref, watch, onMounted, onUnmounted } from 'vue'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
const route = useRoute()

const isCourseSidebarOpen = ref(false)

function syncHtmlClass(open) {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('course-sidebar-open', open)
  }
}

function toggleCourseSidebar() {
  isCourseSidebarOpen.value = !isCourseSidebarOpen.value
}

function handleDocumentClick(e) {
  if (!isCourseSidebarOpen.value) return
  if (e.target instanceof Element && e.target.closest('.VPSidebar a')) {
    isCourseSidebarOpen.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape' && isCourseSidebarOpen.value) {
    isCourseSidebarOpen.value = false
  }
}

watch(isCourseSidebarOpen, (open) => {
  syncHtmlClass(open)
})

watch(
  () => route.path,
  () => {
    isCourseSidebarOpen.value = false
  }
)

onMounted(() => {
  syncHtmlClass(false)
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  syncHtmlClass(false)
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Layout>
    <template #nav-bar-content-before>
      <button
        v-if="frontmatter.layout !== 'home'"
        type="button"
        class="course-sidebar-toggle"
        :class="{ active: isCourseSidebarOpen }"
        :aria-expanded="isCourseSidebarOpen"
        aria-label="فهرست کل تمرین‌ها"
        @click="toggleCourseSidebar"
      >
        <svg
          v-if="!isCourseSidebarOpen"
          xmlns="http://www.w3.org/2000/svg"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M15 3v18" />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
        <span>{{ isCourseSidebarOpen ? 'بستن فهرست' : 'فهرست تمرین‌ها' }}</span>
      </button>
    </template>
  </Layout>
</template>
