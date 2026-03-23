<template>
  <div class="layout">
    <Header />
    <main>
      <div class="inner">
        <div class="main-content">
          <article v-if="post" class="post wrap">
            <header class="post-header">
              <div class="cover">
                <img :src="post.cover" :alt="post.title">
              </div>
              <h1 class="title">{{ post.title }}</h1>
              <div class="meta">
                <span class="item">
                  <i class="ic ic-calendar"></i>
                  <time>{{ post.date }}</time>
                </span>
                <span class="item">
                  <i class="ic ic-pen"></i>
                  <span>{{ post.words }}</span>
                </span>
                <span class="item">
                  <i class="ic ic-clock"></i>
                  <span>{{ post.readingTime }}</span>
                </span>
              </div>
              <div class="tags">
                <router-link 
                  v-for="tag in post.tags" 
                  :key="tag" 
                  :to="`/tags/${tag}`"
                  class="tag">
                  {{ tag }}
                </router-link>
              </div>
            </header>
            <div class="post-content markdown-body" v-html="renderedContent"></div>
            <footer class="post-footer">
              <div class="copyright">
                复制成功，转载须注明出处
              </div>
            </footer>
          </article>
          <div v-else class="not-found">
            <h2>文章未找到</h2>
            <router-link to="/" class="btn">返回首页</router-link>
          </div>
        </div>
        <Sidebar />
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { marked } from 'marked'
import Header from '@/components/Header.vue'
import Sidebar from '@/components/Sidebar.vue'
import Footer from '@/components/Footer.vue'
import { posts } from '@/data/posts'

const route = useRoute()

const post = computed(() => {
  const { year, month, day, slug } = route.params
  return posts.find(p => 
    p.year === year && 
    p.month === month && 
    p.day === day && 
    p.slug === slug
  )
})

const renderedContent = computed(() => {
  if (!post.value) return ''
  return marked(post.value.content)
})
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

.post.wrap {
  padding: 0;
}

.post-header {
  margin-bottom: 40px;
}

.cover {
  width: 100%;
  height: 400px;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 30px;
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.title {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-color);
  margin-bottom: 20px;
  line-height: 1.3;
}

.meta {
  display: flex;
  gap: 25px;
  margin-bottom: 15px;
  color: var(--text-light);
  font-size: 0.95rem;
}

.meta .item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.tag {
  padding: 5px 15px;
  background: var(--card-bg);
  color: var(--primary-color);
  text-decoration: none;
  border-radius: 15px;
  font-size: 0.9rem;
  transition: all 0.3s;
  border: 1px solid var(--primary-color);
}

.tag:hover {
  background: var(--primary-color);
  color: #fff;
}

.post-content {
  line-height: 1.9;
  font-size: 1.05rem;
}

.post-footer {
  margin-top: 60px;
  padding-top: 30px;
  border-top: 1px solid var(--border-color);
}

.copyright {
  padding: 20px;
  background: var(--card-bg);
  border-radius: 8px;
  text-align: center;
  color: var(--text-light);
}

.not-found {
  text-align: center;
  padding: 100px 0;
}

.not-found h2 {
  font-size: 2rem;
  margin-bottom: 30px;
  color: var(--text-color);
}

.btn {
  display: inline-block;
  padding: 12px 30px;
  background: var(--primary-color);
  color: #fff;
  text-decoration: none;
  border-radius: 25px;
  transition: all 0.3s;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

:deep(.markdown-body) {
  color: var(--text-color);
}

:deep(.markdown-body h1) {
  font-size: 2rem;
  font-weight: 700;
  margin: 30px 0 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid var(--primary-color);
}

:deep(.markdown-body h2) {
  font-size: 1.6rem;
  font-weight: 600;
  margin: 25px 0 15px;
}

:deep(.markdown-body h3) {
  font-size: 1.3rem;
  font-weight: 600;
  margin: 20px 0 10px;
}

:deep(.markdown-body p) {
  margin: 15px 0;
}

:deep(.markdown-body ul),
:deep(.markdown-body ol) {
  padding-left: 25px;
  margin: 15px 0;
}

:deep(.markdown-body li) {
  margin: 8px 0;
}

:deep(.markdown-body code) {
  background: var(--card-bg);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Fira Code', monospace;
  font-size: 0.9em;
}

:deep(.markdown-body pre) {
  background: #1e1e1e;
  padding: 20px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 20px 0;
}

:deep(.markdown-body pre code) {
  background: none;
  padding: 0;
  color: #d4d4d4;
}

:deep(.markdown-body blockquote) {
  border-left: 4px solid var(--primary-color);
  padding: 10px 20px;
  margin: 20px 0;
  background: var(--card-bg);
  color: var(--text-light);
}

:deep(.markdown-body a) {
  color: var(--primary-color);
  text-decoration: none;
}

:deep(.markdown-body a:hover) {
  text-decoration: underline;
}

:deep(.markdown-body hr) {
  border: none;
  border-top: 1px solid var(--border-color);
  margin: 30px 0;
}

:deep(.markdown-body table) {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
}

:deep(.markdown-body th),
:deep(.markdown-body td) {
  border: 1px solid var(--border-color);
  padding: 10px 15px;
  text-align: left;
}

:deep(.markdown-body th) {
  background: var(--card-bg);
  font-weight: 600;
}

@media (max-width: 768px) {
  main {
    padding: 20px 15px;
  }
  
  .inner {
    flex-direction: column;
  }
  
  .cover {
    height: 250px;
  }
  
  .title {
    font-size: 1.8rem;
  }
  
  .meta {
    flex-wrap: wrap;
    gap: 15px;
  }
  
  :deep(.markdown-body h1) {
    font-size: 1.6rem;
  }
  
  :deep(.markdown-body h2) {
    font-size: 1.3rem;
  }
}
</style>
