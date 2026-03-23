<template>
  <header id="header">
    <div class="inner">
      <div id="brand">
        <router-link to="/" class="logo" rel="start">
          <h1 class="title">Mondy</h1>
        </router-link>
      </div>
      <nav id="nav">
        <div class="inner">
          <ul class="menu">
            <li class="item title">
              <router-link to="/" rel="start">Mondy</router-link>
            </li>
          </ul>
          <ul class="right">
            <li class="item theme" @click="toggleTheme">
              <i class="ic i-sun"></i>
            </li>
          </ul>
        </div>
      </nav>
    </div>
    <div id="waves">
      <svg class="waves" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
        <defs>
          <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
        </defs>
        <g class="parallax">
          <use xlink:href="#gentle-wave" x="48" y="0" />
          <use xlink:href="#gentle-wave" x="48" y="3" />
          <use xlink:href="#gentle-wave" x="48" y="5" />
          <use xlink:href="#gentle-wave" x="48" y="7" />
        </g>
      </svg>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { headerImages } from '@/data/posts'

const currentBgIndex = ref(0)

const toggleTheme = () => {
  document.documentElement.classList.toggle('dark')
}

onMounted(() => {
  setInterval(() => {
    currentBgIndex.value = (currentBgIndex.value + 1) % headerImages.length
  }, 5000)
})
</script>

<style scoped>
#header {
  position: relative;
  width: 100%;
  height: 300px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-size: cover;
  background-position: center;
  transition: background-image 1s ease-in-out;
}

#header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
}

.inner {
  position: relative;
  z-index: 2;
}

#brand {
  text-align: center;
  padding-top: 60px;
}

.logo {
  text-decoration: none;
  color: #fff;
}

.title {
  font-size: 3rem;
  font-weight: 300;
  letter-spacing: 0.1em;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

#nav {
  position: absolute;
  top: 20px;
  left: 0;
  right: 0;
}

#nav .inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.menu {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  gap: 30px;
}

.menu a {
  color: #fff;
  text-decoration: none;
  font-size: 1.1rem;
  transition: opacity 0.3s;
}

.menu a:hover {
  opacity: 0.8;
}

.right {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  gap: 20px;
}

.right .item {
  color: #fff;
  cursor: pointer;
  font-size: 1.2rem;
  transition: transform 0.3s;
}

.right .item:hover {
  transform: scale(1.2);
}

#waves {
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  overflow: hidden;
  line-height: 0;
}

.waves {
  position: relative;
  width: 100%;
  height: 60px;
  fill: var(--background-color);
}

.ic {
  display: inline-block;
  font-style: normal;
  font-size: 1.4rem;
}

.ic-sun::before {
  content: '☀️';
}

:deep(.ic-sun)::before {
  content: '🌙';
}

html.dark :deep(.ic-sun)::before {
  content: '☀️';
}

@media (max-width: 768px) {
  .title {
    font-size: 2rem;
  }
  
  .menu {
    gap: 15px;
  }
  
  .menu a {
    font-size: 1rem;
  }
}
</style>
