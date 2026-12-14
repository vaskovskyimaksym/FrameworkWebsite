<script setup>
import logo from '@/assets/logo.png'

</script>

<template>
  <footer>
    <div class="footer-container">
      <img alt="Furniture House Logo" class="logo" :src="logo" width="50" height="50" />

      <nav>
        <ul class="navbar">
          <li><RouterLink :to="{ name: 'home' }">Home</RouterLink></li>
          <li><RouterLink to="/products">Products</RouterLink></li>
          <li><RouterLink to="/about">About Us</RouterLink></li>
          <li><RouterLink to="/contact">Contact</RouterLink></li>
        </ul>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 50px;
  padding-top: 20px;
  border-top: var(--color-heading) solid;
  padding-left: 20px;
  padding-right: 20px;
}

footer a {
  font-size: 15px;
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

.footer-container {
  width: 500px;
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 20px;
}

@media screen and (max-width: 768px) { 
  .footer-container {
    width: 300px;
  }
}

</style>