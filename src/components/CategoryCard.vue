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
  filterCategory: {
    type: String,
    default: ''
  },
})

defineEmits(['select'])
</script>

<template>
  <div class="category-card">
    <button type="button" @click="$emit('select', filterCategory)">
      <img class="category-img" :src="imageSrc" :alt="title"/>
      <div class="category-info">
        <h2>{{ title }}</h2>
      </div>
    </button>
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

.category-card > button {
  display: flex;
  height: 100%;
  width: 100%;
  flex-direction: column;
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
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

@media screen and (max-width: 768px) {
  .category-card {
    height: 300px;
  }
}

</style>