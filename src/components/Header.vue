<script setup>
import logo from '@/assets/logo.png'

</script>

<template>
  <header>
    <img alt="Furniture House Logo" class="logo" :src="logo" width="80" height="80" />

    <nav>
      <ul class="navbar">
        <li><RouterLink :to="{ name: 'home' }">Home</RouterLink></li>
        <li><RouterLink :to="{ name: 'products' }">Products</RouterLink></li>
        <li><RouterLink to="/about">About Us</RouterLink></li>
        <li><RouterLink to="/contact">Contact</RouterLink></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: var(--color-heading) solid;
  padding-left: 20px;
  padding-right: 20px;
}

header a {
  font-size: 22px;
  font-weight: 700;
}

.navbar {
  display: flex;
  flex-direction: row;
  justify-content: space-around;
}
nav {
  width: 100%;
}
</style>