<script setup>
import logo from '@/assets/logo.png'

defineProps({
  title: {
    type: String,
    default: 'My Website'
  }
})
</script>

<template>
  <header>
    <img alt="Furniture House Logo" class="logo" :src="logo" width="100" height="100" />

    <nav>
      <ul class="navbar">
        <li><a href="#">Home</a></li>
        <li><a href="#">Products</a></li>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Contact</a></li>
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