<script setup>
import { computed, ref } from 'vue'

import ProductCardBig from '@/components/ProductCardBig.vue'

import heroImage from '@/assets/hero-image.webp'
import { products } from '@/data/products.js'

const currentProductIndex = ref(0)

const shownProducts = computed(() => 
  [
    products[currentProductIndex.value], 
    products[(currentProductIndex.value + 1) % products.length], 
    products[(currentProductIndex.value + 2) % products.length]
  ]
)  

function showPreviousProducts() {
  currentProductIndex.value = (currentProductIndex.value - 1 + products.length) % products.length
}

function showNextProducts() {
  currentProductIndex.value = (currentProductIndex.value + 1) % products.length
}

</script>

<template>
  <main>
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text-container">
          <div class="hero-text">
            <h1>Welcome to <span class="highlight">Furniture House</span></h1>
            <p class="quote">Your one-stop destination for quality furniture.</p>
          </div>
          <RouterLink to="/products" class="btn shop">Shop Now</RouterLink>
        </div>
        <div class="hero-image-container">
          <img :src="heroImage" alt="Furniture House Hero Image" class="hero-image"/>
        </div>
      </div>
    </section>

    <section class="featured-products">
      <h1>Featured Products</h1>
      <div class="product-grid">
        <ProductCardBig
          v-for="product in shownProducts"
          :title="product.title"
          :price="product.price"
          :image-src="product.imageSrc"
        />
        <button class="pagination-button pagination-button-prev" type="button" @click="showPreviousProducts" aria-label="Previous products">
          <
        </button>
        <button class="pagination-button pagination-button-next" type="button" @click="showNextProducts" aria-label="Next products">
          >
        </button>
      </div>
    </section>

  </main>
</template>

<style scoped>

.hero-text h1 {
  width: 500px;
}

section {
  text-align: center;
}

.hero {
  padding: 50px 120px;
}

.hero-content {
  display: flex;
  justify-content: center;
  gap: 50px;
  flex-direction: row;
  align-items: center;
}

.hero-text-container {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}

.shop {
  width: 500px;
}

.quote {
  font-style: italic;
  text-decoration: overline;
}

.hero-image-container {
  padding: 20px;
}

.hero-image {
  width: 1000px;
  border-radius: 20px;
}

.product-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 20px;
  grid-auto-flow: column;
  overflow-x: hidden;
}

.pagination-button {
  position: absolute;
  width: 80px;
  height: 80px;
  border: 0;
  border-radius: 50%;
  top: 50%;
  font-size: 40px;
  background-color: var(--color-border);
}

.pagination-button-prev {
  left: 0;
}

.pagination-button-next {
  right: 0;
}

@media screen and (max-width: 768px) {
  h1 {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .hero {
    padding: 0;
  }

  .hero-content {
    flex-direction: column;
  }

  .hero-image {
    width: 100vw;
  }

  .shop {
    width: 300px;
  }

  .product-grid {
    grid-template-columns: repeat(1, 1fr);
  }
}

</style>