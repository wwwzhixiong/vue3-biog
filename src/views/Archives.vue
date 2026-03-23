<template>
  <div class="layout">
    <Header />
    <main>
      <div class="inner">
        <div class="main-content">
          <div class="archives wrap">
            <h2 class="divider">文章归档</h2>
            
            <div v-if="groupedPosts.length === 0" class="empty">
              暂无文章
            </div>
            
            <div v-else class="timeline">
              <div v-for="group in groupedPosts" :key="group.year + '-' + group.month" class="group">
                <div class="timeline-item">
                  <div class="date">
                    <span class="year">{{ group.year }}</span>
                    <span v-if="group.month" class="month">{{ group.month }}</span>
                  </div>
                </div>
                <div class="posts-list">
                  <article class="item" v-for="post in group.posts" :key="post.slug">
                    <span class="day">{{ post.day }}</span>
                    <h3>
                      <router-link :to="getPostPath(post)" :title="post.title">{{ post.title }}</router-link>
                    </h3>
                  </article>
                </div>
              </div>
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
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Header from '@/components/Header.vue'
import Sidebar from '@/components/Sidebar.vue'
import Footer from '@/components/Footer.vue'
import { posts } from '@/data/posts'

const route = useRoute()

const filteredPosts = computed(() => {
  const year = route.params.year
  const month = route.params.month
  
  if (!year) return posts
  
  return posts.filter(post => {
    if (month) {
      return post.year === year && post.month === month
    }
    return post.year === year
  })
})

const groupedPosts = computed(() => {
  const groups = {}
  
  filteredPosts.value.forEach(post => {
    const year = post.year
    const month = post.month
    const key = route.params.year ? `${year}-${month}` : year
    
    if (!groups[key]) {
      groups[key] = {
        year,
        month: route.params.year ? month : null,
        posts: []
      }
    }
    groups[key].posts.push(post)
  })
  
  return Object.values(groups).reverse()
})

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

.archives.wrap {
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

.empty {
  text-align: center;
  padding: 60px 0;
  color: var(--text-light);
  font-size: 1.1rem;
}

.timeline {
  position: relative;
  padding-left: 20px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 80px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--border-color);
}

.group {
  margin-bottom: 40px;
}

.timeline-item {
  position: relative;
  margin-bottom: 20px;
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: -25px;
  top: 5px;
  width: 12px;
  height: 12px;
  background: var(--primary-color);
  border-radius: 50%;
}

.date {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.year {
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary-color);
}

.month {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-color);
}

.posts-list {
  margin-left: 80px;
}

.posts-list .item {
  display: flex;
  align-items: baseline;
  gap: 15px;
  padding: 12px 0;
  border-bottom: 1px dashed var(--border-color);
}

.day {
  font-size: 0.9rem;
  color: var(--text-light);
  min-width: 30px;
}

h3 {
  font-size: 1.1rem;
  font-weight: 500;
  margin: 0;
}

h3 a {
  color: var(--text-color);
  text-decoration: none;
  transition: color 0.3s;
}

h3 a:hover {
  color: var(--primary-color);
}

@media (max-width: 768px) {
  main {
    padding: 20px 15px;
  }
  
  .inner {
    flex-direction: column;
  }
  
  .timeline::before {
    left: 40px;
  }
  
  .posts-list {
    margin-left: 50px;
  }
  
  .year {
    font-size: 1.5rem;
  }
  
  .month {
    font-size: 1.2rem;
  }
}
</style>
