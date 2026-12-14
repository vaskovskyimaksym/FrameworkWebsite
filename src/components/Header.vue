<script setup>
import logo from '@/assets/logo.png'

</script>

<template>
  <header>
    <img alt="Furniture House Logo" class="logo" :src="logo" />

    <nav>
      <ul class="navbar">
        <li><RouterLink :to="{ name: 'home' }">Home</RouterLink></li>
        <li><RouterLink to="/products">Products</RouterLink></li>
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

nav {
  width: 100%;
}

.navbar {
  display: flex;
  flex-direction: row;
  justify-content: space-around;
}

.logo {
  width: 80px;
  height: 80px;
}

@media screen and (max-width: 768px) {
  header {
    flex-direction: column;
    padding-bottom: 0;
  }

  header a {
    font-size: 15px;
  }

  .logo {
    width: 40px;
    height: 40px;
  }
}


</style>