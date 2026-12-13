<script setup>
import { computed, ref } from 'vue'

import Header from './components/Header.vue'
import ProductCard from './components/ProductCard.vue'
import heroImage from './assets/hero-image.webp'
import modernSleeperSofa from './assets/products/ModernSleeperHandTuftedSofa.avif'
import modernVShapeCouch from './assets/products/ModernVShapeCouch.webp'
import uShapedCloudCouch from './assets/products/UShapedCloudCouch.avif'
import modernModularSectionalSofa from './assets/products/ModernModularSectionalSofa.avif'

const products = [
  {
    title: 'Modern Sleeper Hand-Tufted Sofa',
    price: 199.99,
    imageSrc: modernSleeperSofa
  },
  {
    title: 'Modern V-Shape Couch',
    price: 299.99,
    imageSrc: modernVShapeCouch
  },
  {
    title: 'U-Shaped Cloud Couch',
    price: 399.99,
    imageSrc: uShapedCloudCouch
  },
  {
    title: 'Modern Modular Sectional Sofa',
    price: 449.99,
    imageSrc: modernModularSectionalSofa
  },
]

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
  <Header title="Furniture House"></Header>
  <main>
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text-container">
          <div class="hero-text">
            <h1>Welcome to <span class="highlight">Furniture House</span></h1>
            <p class="quote">Your one-stop destination for quality furniture.</p>
          </div>
          <a href="#" class="btn">Shop Now</a>
        </div>
        <div class="hero-image-container">
          <img :src="heroImage" alt="Furniture House Hero Image" class="hero-image" />
        </div>
      </div>
    </section>

    <section class="featured-products">
      <h1>Featured Products</h1>
      <div class="product-grid">
        <ProductCard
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

    <section class="about-us">
      <h1>About Us</h1>
      <p>We are dedicated to providing the best furniture for your home and office.</p>
    </section>

    <section class="contact">
      <h1>Contact Us</h1>
      <form>
        <!-- Contact form fields will go here -->
      </form>
    </section>
  </main>
</template>

<style scoped>

section {
  text-align: center;
}

.hero {
  padding: 50px 120px;
}

.hero-content {
  display: flex;
  justify-content: space-between;
  gap: 50px;
}

.hero-text-container {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
}

.quote {
  font-style: italic;
  text-decoration: overline;
}

.hero-image-container {
  padding: 20px;
}

.hero-image {
  max-width: 1000px;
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

</style>