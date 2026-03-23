<template>
  <div class="layout">
    <Header />
    <main>
      <div class="inner">
        <div class="main-content">
          <div class="index wrap">
            <h2 class="divider">文章列表</h2>
            <div class="segments posts">
              <article class="item" v-for="post in posts" :key="post.slug">
                <div class="cover">
                  <router-link :to="getPostPath(post)" :title="post.title">
                    <img :src="post.cover" :alt="post.title">
                  </router-link>
                </div>
                <div class="info">
                  <div class="meta">
                    <span class="item" :title="'创建时间：' + post.date">
                      <span class="icon">
                        <i class="ic ic-calendar"></i>
                      </span>
                      <time>{{ post.date }}</time>
                    </span>
                    <span class="item" :title="'本文字数'">
                      <span class="icon">
                        <i class="ic ic-pen"></i>
                      </span>
                      <span>{{ post.words }}</span>
                      <span class="text">字</span>
                    </span>
                    <span class="item" :title="'阅读时长'">
                      <span class="icon">
                        <i class="ic ic-clock"></i>
                      </span>
                      <span>{{ post.readingTime }}</span>
                    </span>
                  </div>
                  <h3>
                    <router-link :to="getPostPath(post)" :title="post.title">{{ post.title }}</router-link>
                  </h3>
                  <div class="excerpt">{{ post.excerpt }}</div>
                  <router-link :to="getPostPath(post)" :title="post.title" class="btn">more...</router-link>
                </div>
              </article>
            </div>
          </div>
        </div>
        <Sidebar />
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Header from '@/components/Header.vue'
import Sidebar from '@/components/Sidebar.vue'
import Footer from '@/components/Footer.vue'
import { posts } from '@/data/posts'

const getPostPath = (post) => {
  return `/${post.year}/${post.month}/${post.day}/${post.slug}`
}
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  padding: 40px 20px;
}

.inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 40px;
}

.main-content {
  flex: 1;
  min-width: 0;
}

.index.wrap {
  padding: 0;
}

.divider {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 2px solid var(--primary-color);
}

.posts .item {
  display: flex;
  gap: 30px;
  padding: 30px 0;
  border-bottom: 1px solid var(--border-color);
}

.cover {
  flex-shrink: 0;
  width: 280px;
  height: 180px;
  border-radius: 12px;
  overflow: hidden;
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.cover:hover img {
  transform: scale(1.1);
}

.info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.meta {
  display: flex;
  gap: 20px;
  margin-bottom: 15px;
  font-size: 0.9rem;
  color: var(--text-light);
}

.meta .item {
  display: flex;
  align-items: center;
  gap: 5px;
}

.meta .icon {
  opacity: 0.7;
}

.meta .text {
  margin-left: 2px;
}

h3 {
  font-size: 1.4rem;
  font-weight: 600;
  margin: 10px 0;
}

h3 a {
  color: var(--text-color);
  text-decoration: none;
  transition: color 0.3s;
}

h3 a:hover {
  color: var(--primary-color);
}

.excerpt {
  color: var(--text-light);
  line-height: 1.8;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.btn {
  display: inline-block;
  padding: 8px 20px;
  background: var(--primary-color);
  color: #fff;
  text-decoration: none;
  border-radius: 20px;
  font-size: 0.9rem;
  transition: all 0.3s;
  width: fit-content;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

@media (max-width: 900px) {
  .posts .item {
    flex-direction: column;
  }
  
  .cover {
    width: 100%;
    height: 200px;
  }
}

@media (max-width: 768px) {
  main {
    padding: 20px 15px;
  }
  
  .inner {
    flex-direction: column;
  }
  
  .meta {
    flex-wrap: wrap;
    gap: 10px;
  }
  
  h3 {
    font-size: 1.2rem;
  }
}
</style>
