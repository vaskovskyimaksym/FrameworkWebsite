<script setup>

defineProps({
  title: {
    type: String,
    default: 'Default Title'
  },
  imageSrc: {
        type: String,
        default: ''
    },
  link: {
      type: String,
      default: ''
  },
})
</script>

<template>
  <div class="category-card">
    <RouterLink :to="link">
      <img class="category-img" :src="imageSrc" :alt="title"/>
      <div class="category-info">
        <h2>{{ title }}</h2>
      </div>
    </RouterLink>
  </div>
</template>

<style scoped>
.category-card {
  height: 400px;
  border: 3px solid var(--color-border);
  padding: 20px;
  text-align: center;
  border-radius: 30px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.category-card > a {
    display: flex;
    height: 100%;
    flex-direction: column;
}

.category-img {
  width: 100%;
  height: 100%;
  min-height: 0;
  border-radius: 30px;
  object-fit: cover;
}

.category-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 10%;
}

</style>