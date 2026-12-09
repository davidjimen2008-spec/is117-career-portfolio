<script setup lang="ts">
import { useRoute } from 'vitepress'
import { ref, computed } from 'vue'
import DefaultTheme from 'vitepress/theme'

const { Layout } = DefaultTheme
const route = useRoute()
const sidebarOpen = ref(true)

const isHomepage = computed(() => route.path === '/' || route.path === '/is117-career-portfolio/')
const shouldHideSidebar = computed(() => isHomepage.value)
const sidebarHidden = computed(() => !sidebarOpen.value && !isHomepage.value)
</script>

<template>
  <Layout :class="{ 'sidebar-hidden': sidebarHidden, 'sidebar-disabled-homepage': shouldHideSidebar }">
    <template #nav-bar-title-before v-if="!shouldHideSidebar">
      <button 
        @click="sidebarOpen = !sidebarOpen"
        class="sidebar-toggle-btn"
        :title="sidebarOpen ? 'Hide sidebar' : 'Show sidebar'"
        aria-label="Toggle sidebar">
        <svg v-if="sidebarOpen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="21" y1="6" x2="3" y2="6"></line>
          <line x1="21" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="18" x2="3" y2="18"></line>
        </svg>
      </button>
    </template>
    <template #layout-bottom>
      <footer class="portfolio-footer-unified">
        <div class="portfolio-footer-top">
          <div class="portfolio-footer-branding">
            <h2 class="portfolio-footer-name">David Jimenez<span class="portfolio-footer-period">.</span></h2>
            <p class="portfolio-footer-subtitle">Enterprise AI Student at NJIT</p>
          </div>
          <nav class="portfolio-footer-links">
            <a href="/is117-career-portfolio/portfolio/layout-b">Site notes</a>
            <a href="https://github.com/davidjimen2008-spec" class="portfolio-footer-icon-link">
              <svg class="portfolio-footer-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/david-jimenez-1674173b7" class="portfolio-footer-icon-link">
              <svg class="portfolio-footer-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.728-2.004 1.431-.103.25-.129.598-.129.946v5.428h-3.554s.05-8.814 0-9.737h3.554v1.375c.427-.659 1.191-1.597 2.898-1.597 2.117 0 3.705 1.384 3.705 4.359v5.6zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.958-1.71 1.187 0 1.914.755 1.948 1.71 0 .951-.761 1.71-1.991 1.71zm1.959 11.597H3.278V9.671h3.018v10.781zM22.224 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.224 0z"/></svg>
              LinkedIn
            </a>
            <a href="/is117-career-portfolio/portfolio/layout-b">Résumé</a>
            <a href="javascript:void(0);" class="portfolio-footer-back-to-top" @click="window.scrollTo({top: 0, behavior: 'smooth'})">Back to top <span aria-hidden="true">↑</span></a>
          </nav>
        </div>
      </footer>
    </template>
  </Layout>
</template>
