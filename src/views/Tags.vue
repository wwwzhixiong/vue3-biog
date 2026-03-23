<template>
  <div class="layout">
    <Header />
    <main>
      <div class="inner">
        <div class="main-content">
          <div class="tags wrap">
            <h2 class="divider">标签</h2>
            <div class="tag-cloud">
              <router-link 
                v-for="tag in tags" 
                :key="tag.name" 
                :to="`/tags/${tag.name}`"
                class="tag-item">
                <span class="tag-name">{{ tag.name }}</span>
                <span class="tag-count">{{ tag.count }}</span>
              </router-link>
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
import { tags } from '@/data/posts'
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

.tags.wrap {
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

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.tag-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--card-bg);
  border-radius: 25px;
  text-decoration: none;
  transition: all 0.3s;
  border: 1px solid var(--border-color);
}

.tag-item:hover {
  background: var(--primary-color);
  color: #fff;
  transform: translateY(-3px);
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.3);
}

.tag-name {
  color: var(--text-color);
  font-weight: 500;
}

.tag-count {
  font-size: 0.85rem;
  color: var(--text-light);
  background: var(--background-color);
  padding: 2px 8px;
  border-radius: 10px;
}

.tag-item:hover .tag-name {
  color: #fff;
}

.tag-item:hover .tag-count {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

@media (max-width: 768px) {
  main {
    padding: 20px 15px;
  }
  
  .inner {
    flex-direction: column;
  }
  
  .tag-cloud {
    gap: 10px;
  }
  
  .tag-item {
    padding: 8px 15px;
  }
}
</style>
