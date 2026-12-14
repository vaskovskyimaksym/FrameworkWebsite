<script setup>

defineProps({
  title: {
    type: String,
    default: 'Default Title'
  },
  category: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    default: 0.00
  },
  imageSrc: {
    type: String,
    default: ''
  },
  materials: {
    type: Array,
    default: () => []
  },
  length: {
    type: Number,
    default: 0
  },
  width: {
    type: Number,
    default: 0
  },
  color: {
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
      <div class="product-description">
        <p class="product-details">
          <span>{{ category }}</span>
          <span>{{ materials.join(', ') }}</span>
          <span>{{ color }}</span>
          <span>{{ length }} x {{ width }} cm</span>
        </p>
        <div class="price-container">
          <p class="product-price">${{ Number(price).toFixed(2) }}</p>
          <button class="btn add" type="button">Add to Cart</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

p {
  margin: 0;
}

h2 {
  font-size: 25px;
  height: 75px;
}

.product-card {
  border: 3px solid var(--color-border);
  padding: 20px;
  text-align: center;
  border-radius: 30px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 500px;
  justify-content: space-between;
}

.product-img {
  width: 100%;
  height: 70%;
  object-fit: cover;
  border-radius: 30px;
}

.product-description {
  gap: 10px;
  display: flex;
  flex-direction: column;
}

.product-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.price-container {
  display: flex;
  justify-content: space-between;
  padding: 0 20px;
  align-items: center;
}

.product-price {
  font-size: 18px;
  font-weight: 700;
  margin: 0;
}

.product-details {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 0 20px;
}



@media (max-width: 768px) {
  span {
    font-size: 12px;
  }

  .product-img {
    height: 60%;
  }

  .product-info {
    height: 40%;
  }

  .product-card {
    height: 450px;
  }
}

</style>