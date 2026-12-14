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
      <div class="price-container">
        <p class="product-price">${{ Number(price).toFixed(2) }}</p>
        <RouterLink to="/products#categories" class="btn add">Add to Cart</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-card {
  border: 3px solid var(--color-border);
  padding: 20px;
  text-align: center;
  border-radius: 30px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 530px;
}

.product-img {
  width: 100%;
  height: 75%;
  object-fit: cover;
  border-radius: 30px;
}

.product-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
}

.price-container {
  display: flex;
  justify-content: space-between;
  padding: 0 20px;
  align-items: center;
}

.product-price {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
}

.add {
  width: 125px;
  height: 40px;
}

@media screen and (max-width: 768px) { 
  .product-card {
    height: 330px;
    width: 75vw;
  }

  .add {
    width: 60px;
    height: 20px;
    font-size: 10px;
  }

  .product-img {
    height: 60%;
  }

  .product-info {
    height: 40%;
  }

}

</style>