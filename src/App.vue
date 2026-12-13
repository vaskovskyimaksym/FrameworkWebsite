<script setup>
import Header from './components/Header.vue'
</script>

<template>
  <Header title="Furniture House"></Header>
  <main>
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text-container">
          <div class="hero-text">
            <h1>Welcome to Furniture House</h1>
            <p>Your one-stop destination for quality furniture.</p>
          </div>
          <a href="#" class="btn">Shop Now</a>
        </div>
        <div class="hero-image-container">
          <img src="./assets/hero-image.webp" alt="Furniture House Hero Image" class="hero-image" />
        </div>
      </div>
    </section>

    <section class="featured-products">
      <h2>Featured Products</h2>
      <div class="product-grid">
        <!-- Product items will go here -->
      </div>
    </section>

    <section class="about-us">
      <h2>About Us</h2>
      <p>We are dedicated to providing the best furniture for your home and office.</p>
    </section>

    <section class="contact">
      <h2>Contact Us</h2>
      <form>
        <!-- Contact form fields will go here -->
      </form>
    </section>
  </main>
</template>

<style scoped>

.hero {
  text-align: center;
  padding: 50px 150px;
}

.hero-content {
  display: flex;
  justify-content: space-between;
}

.hero-text-container {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
}

.hero-image-container {
  padding: 20px;
}

.hero-image {
  max-width: 1000px;
}

</style>