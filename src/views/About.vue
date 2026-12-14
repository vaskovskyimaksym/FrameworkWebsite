<script setup>
import ourStory from '@/assets/ourStory.avif'
import ourMission from '@/assets/ourMission.jpg'

</script>

<template>
  <main class="about-page">
    <section class="about-hero">
      <div class="about-hero-text">
        <h1>About <span class="highlight">Furniture House</span></h1>
        <p class="intro">
          Furniture is more than something that fills a room. It creates comfort,
          supports everyday life, and makes a house feel like home.
        </p>
        <RouterLink to="/products" class="btn">Explore Products</RouterLink>
      </div>
    </section>

    <section class="story-and-mission">
      <div class="about-card">
        <img class="about-image" :src="ourStory" alt="Our story"/>
        <div class="about-text">
          <h2>Our Story</h2>
          <p>
            Furniture House was created with one simple goal: to make stylish,
            comfortable, and affordable furniture accessible to everyone.
          </p>
          <p>
            We bring together timeless shapes, practical materials, and thoughtful
            details to help every customer create a space that feels personal.
          </p>
        </div>
      </div>

      <div class="about-card about-card-reversed">
        <img class="about-image" :src="ourMission" alt="Our mission"/>
        <div class="about-text">
          <h2>Our Mission</h2>
          <p>
            Our mission is to help people create comfortable, beautiful spaces
            where they can relax, work, and enjoy life.
          </p>
          <p>
            We focus on clear choices, reliable quality, and furniture that combines
            everyday functionality with a distinctive style.
          </p>
        </div>
      </div>
    </section>

    <section class="values">
      <h2>What Matters to Us</h2>
      <div class="values-grid">
        <article class="value-card">
          <h3>Comfort</h3>
          <p>Furniture should feel as good as it looks.</p>
        </article>
        <article class="value-card">
          <h3>Quality</h3>
          <p>We choose materials and designs made for everyday use.</p>
        </article>
        <article class="value-card">
          <h3>Style</h3>
          <p>Simple, warm interiors help every room feel welcoming.</p>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.about-page {
  text-align: center;
}

.about-hero {
  position: relative;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 70px 20px;
  background-color: rgba(0, 0, 0, 0.45);
  background-image: url('@/assets/header.jpg');
  background-position: center;
  background-size: cover;
  background-blend-mode: darken;
  border-radius: 30px;
}

.about-hero-text {
  position: relative;
  max-width: 760px;
  color: var(--color-white);
}

.about-hero h1 {
  color: var(--color-white);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.intro {
  margin: 0 auto 30px;
  font-size: 20px;
  font-weight: 600;
}

.story-and-mission {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding-top: 50px;
}

.about-card {
  display: flex;
  align-items: center;
  gap: 40px;
  text-align: left;
  justify-content: space-between;
}

.about-card-reversed {
  flex-direction: row-reverse;
}

.about-text {
  width: 50%;
}

.about-image {
  width: 50%;
  object-fit: cover;
  height: 420px;
  border: 3px solid var(--color-border);
  border-radius: 30px;
}

.about-text h2 {
  margin-bottom: 20px;
  text-align: left;
}

.values {
  padding: 50px 20px 20px;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.value-card {
  min-height: 160px;
  border: 3px solid var(--color-border);
  border-radius: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.value-card h3 {
  margin: 0 0 10px;
  font-size: 26px;
}



@media (max-width: 768px) {
  .values-grid {
    grid-template-columns: none;
  }
}

</style>
