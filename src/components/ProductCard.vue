<script setup>

defineProps({
  title: {
    type: String,
    default: 'Default Title'
  },
  price: {
    type: Number,
    default: 0.00
  },
  imageSrc: {
        type: String,
        default: ''
    },
})
</script>

<template>
  <div class="product-card">
    <img class="product-img" :src="imageSrc" :alt="title"/>
    <div class="product-info">
      <h2>{{ title }}</h2>
      <p class="product-price">${{ Number(price).toFixed(2) }}</p>
    </div>
    <button class="btn add" type="button">Add to Cart</button>
  </div>
</template>

<style scoped>
.product-card {
  position: relative;
  border: 3px solid var(--color-border);
  padding: 20px;
  text-align: center;
  border-radius: 30px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 700px;
}

.product-img {
  width: 100%;
  border-radius: 30px;
  object-fit: cover;
}

.product-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
}

.product-price {
  font-size: 18px;
  font-weight: 700;
  margin: 0;
}

.add {
  position: absolute;
  bottom: 20px;
  right: 20px;
}

</style>