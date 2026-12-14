<script setup>

import CategoryCard from '@/components/CategoryCard.vue'

import { categories } from '@/data/categories.js'

</script>

<template>
  <main>
    <section class="featured-products">
      <h1>Categories</h1>
      <div class="categories-grid">
        <CategoryCard
          v-for="category in categories"
          :key="category.link"
          :title="category.title"
          :link="category.link"
          :image-src="category.imageSrc"
        />
      </div>
    </section>

    <section class="search">
      <h1>Search</h1>
    </section>
  </main>
</template>

<style scoped>

section {
  text-align: center;
}

.categories-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 20px;
}

</style>