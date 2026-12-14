<script setup>
import { computed, ref } from 'vue'

import Header from './components/Header.vue'
import ProductCard from './components/ProductCard.vue'
import heroImage from './assets/hero-image.webp'
import modernSleeperSofa from './assets/products/ModernSleeperHandTuftedSofa.avif'
import modernVShapeCouch from './assets/products/ModernVShapeCouch.webp'
import uShapedCloudCouch from './assets/products/UShapedCloudCouch.avif'
import modernModularSectionalSofa from './assets/products/ModernModularSectionalSofa.avif'
import ourStory from './assets/OurStory.avif'
import ourMission from './assets/ourMission.jpg'
//import aboutUsImage from './assets/about-us-image.webp'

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
          <img :src="heroImage" alt="Furniture House Hero Image" class="hero-image">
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
      <p class="italic">At <strong>Furniture House</strong>, we believe that furniture is more than just something you put in a room — it's what makes a house feel like home.</p>

      <div class="story-and-mission-container">
        <div class="about-us-container">
          <div class="about-us-img-container">
            <img :src="ourStory" alt="Furniture House Hero Image" class="about-us-img">
          </div>
          <div class="about-us-text">
            <h2>Our Story</h2>
            <p>
              <strong>Furniture House</strong> was created with one simple goal: 
              to make stylish, comfortable, and affordable furniture accessible to everyone.
            </p>
          </div>
        </div>

        <div class="about-us-container">
          <div class="about-us-img-container">
            <img :src="ourMission" alt="Furniture House Hero Image" class="about-us-img">
          </div>
          <div class="about-us-text">
            <h2>Our Mission</h2>
            <p>
              <strong>Our mission</strong> is to help people create comfortable, 
              beautiful spaces where they can relax, work, and enjoy life.
            </p>
          </div>
        </div>
      </div>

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

.story-and-mission-container {
  display: flex;
  gap: 30px;
}

.about-us-container {
  width: 100%;
}

.about-us-img-container {
  width: 100%;
}

.about-us-img {
  width: 100%;
  height: 600px;
  object-fit: cover;
  border-radius: 20px;
}

.about-us-text {
  text-align: left;
}

</style>