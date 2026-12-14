<script setup>
import { computed, ref } from 'vue'

import ProductCard from '@/components/ProductCard.vue'

import modernSleeperSofa from '@/assets/products/ModernSleeperHandTuftedSofa.avif'
import modernVShapeCouch from '@/assets/products/ModernVShapeCouch.webp'
import uShapedCloudCouch from '@/assets/products/UShapedCloudCouch.avif'
import modernModularSectionalSofa from '@/assets/products/ModernModularSectionalSofa.avif'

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
  <main>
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
  </main>
</template>

<style scoped>

section {
  text-align: center;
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