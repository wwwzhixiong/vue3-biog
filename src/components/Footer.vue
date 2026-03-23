<template>
  <footer id="footer">
    <div class="inner">
      <div class="widgets">
        <div class="rpost pjax">
          <h2>随机文章</h2>
          <ul>
            <li class="item" v-for="post in randomPosts" :key="post.slug">
              <router-link :to="getPostPath(post)" :title="post.title">{{ post.title }}</router-link>
            </li>
          </ul>
        </div>
      </div>
      <div class="status">
        <div class="copyright">
          &copy; {{ siteInfo.since }} – <span class="with-love">❤</span>
          <span class="author">{{ siteInfo.author }} @ {{ siteInfo.title }}</span>
        </div>
        <div class="count">
          <span title="站点总字数">{{ siteInfo.wordsCount }} 字</span>
          <span class="divider">|</span>
          <span title="站点阅读时长">{{ siteInfo.readingTime }}</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { posts, siteInfo } from '@/data/posts'

const randomPosts = computed(() => {
  const shuffled = [...posts].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, 6)
})

const getPostPath = (post) => {
  return `/${post.year}/${post.month}/${post.day}/${post.slug}`
}
</script>

<style scoped>
#footer {
  background: var(--card-bg);
  padding: 40px 20px;
  margin-top: 60px;
  border-top: 1px solid var(--border-color);
}

.inner {
  max-width: 1200px;
  margin: 0 auto;
}

.widgets {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.rpost h2 {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 15px;
  color: var(--text-color);
}

.rpost ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.rpost li {
  padding: 8px 0;
  border-bottom: 1px dashed var(--border-color);
}

.rpost a {
  color: var(--link-color);
  text-decoration: none;
  transition: color 0.3s;
}

.rpost a:hover {
  color: var(--primary-color);
}

.status {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.copyright {
  margin-bottom: 10px;
  color: var(--text-color);
}

.with-love {
  color: #ff6b6b;
  animation: heartbeat 1.5s ease-in-out infinite;
}

@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.author {
  font-weight: 600;
}

.count {
  font-size: 0.9rem;
  color: var(--text-light);
}

.divider {
  margin: 0 10px;
}
</style>
