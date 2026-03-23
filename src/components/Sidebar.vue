<template>
  <aside id="sidebar">
    <div class="inner">
      <div class="panels">
        <div class="overview panel" data-title="站点概览">
          <div class="author">
            <img class="image" src="/avatar.svg" alt="zhixiong">
            <p class="name">zhixiong</p>
            <div class="description"></div>
          </div>

          <nav class="state">
            <div class="item posts">
              <router-link to="/archives/">
                <span class="count">{{ siteInfo.postsCount }}</span>
                <span class="name">文章</span>
              </router-link>
            </div>
          </nav>

          <div class="social">
            <a v-for="link in socialLinks" 
               :key="link.name"
               :href="link.url" 
               class="item" 
               target="_blank" 
               rel="noopener noreferrer">
              <span class="ic" :class="'ic-' + link.icon"></span>
            </a>
          </div>

          <ul class="menu">
            <li class="item">
              <router-link to="/" rel="section">
                <span class="ic ic-home"></span>首页
              </router-link>
            </li>
            <li class="item">
              <router-link to="/archives/" rel="section">
                <span class="ic ic-archive"></span>归档
              </router-link>
            </li>
            <li class="item">
              <router-link to="/tags/" rel="section">
                <span class="ic ic-tag"></span>标签
              </router-link>
            </li>
            <li class="item">
              <router-link to="/categories/" rel="section">
                <span class="ic ic-folder"></span>分类
              </router-link>
            </li>
          </ul>
        </div>
      </div>

      <ul id="quick">
        <li class="up" @click="scrollToTop">
          <span class="ic ic-arrow-up"></span>
        </li>
        <li class="down" @click="scrollToBottom">
          <span class="ic ic-arrow-down"></span>
        </li>
      </ul>
    </div>
  </aside>
</template>

<script setup>
import { siteInfo, socialLinks } from '@/data/posts'

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const scrollToBottom = () => {
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
}
</script>

<style scoped>
#sidebar {
  width: 260px;
  padding: 20px;
  background: var(--card-bg);
  border-radius: 8px;
  margin-top: 20px;
}

.author {
  text-align: center;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-color);
}

.author .image {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin-bottom: 15px;
  object-fit: cover;
}

.author .name {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 10px 0;
  color: var(--text-color);
}

.author .description {
  font-size: 0.9rem;
  color: var(--text-light);
}

.state {
  display: flex;
  justify-content: center;
  padding: 20px 0;
  border-bottom: 1px solid var(--border-color);
}

.state .item a {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: var(--text-color);
}

.state .count {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
}

.state .name {
  font-size: 0.9rem;
  color: var(--text-light);
}

.social {
  display: flex;
  justify-content: center;
  gap: 15px;
  padding: 20px 0;
  border-bottom: 1px solid var(--border-color);
}

.social .item {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--background-color);
  color: var(--text-color);
  text-decoration: none;
  transition: all 0.3s;
}

.social .item:hover {
  background: var(--primary-color);
  color: #fff;
  transform: translateY(-3px);
}

.menu {
  list-style: none;
  padding: 0;
  margin: 0;
  padding-top: 20px;
}

.menu .item a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 15px;
  color: var(--text-color);
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.3s;
}

.menu .item a:hover {
  background: var(--primary-color);
  color: #fff;
}

.menu .item .ic {
  font-size: 1.1rem;
}

#quick {
  position: fixed;
  right: 30px;
  bottom: 100px;
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

#quick li {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--card-bg);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
}

#quick li:hover {
  background: var(--primary-color);
  color: #fff;
  transform: scale(1.1);
}

.ic {
  font-style: normal;
}

@media (max-width: 1024px) {
  #sidebar {
    display: none;
  }
}
</style>
