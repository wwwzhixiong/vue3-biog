<template>
  <div class="layout">
    <Header />
    <main>
      <div class="inner">
        <div class="main-content">
          <div class="categories wrap">
            <h2 class="divider">分类</h2>
            <div class="category-list">
              <router-link 
                v-for="category in categories" 
                :key="category.name" 
                :to="`/categories/${category.name}`"
                class="category-item">
                <span class="category-name">{{ category.name }}</span>
                <span class="category-count">{{ category.count }} 篇</span>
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
import { categories } from '@/data/posts'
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

.categories.wrap {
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

.category-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.category-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 25px;
  background: var(--card-bg);
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.3s;
  border: 1px solid var(--border-color);
}

.category-item:hover {
  background: var(--primary-color);
  transform: translateX(10px);
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.3);
}

.category-name {
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-color);
}

.category-count {
  font-size: 0.9rem;
  color: var(--text-light);
  background: var(--background-color);
  padding: 5px 15px;
  border-radius: 15px;
}

.category-item:hover .category-name,
.category-item:hover .category-count {
  color: #fff;
}

.category-item:hover .category-count {
  background: rgba(255, 255, 255, 0.2);
}

@media (max-width: 768px) {
  main {
    padding: 20px 15px;
  }
  
  .inner {
    flex-direction: column;
  }
  
  .category-item {
    padding: 15px 20px;
  }
  
  .category-name {
    font-size: 1rem;
  }
}
</style>
