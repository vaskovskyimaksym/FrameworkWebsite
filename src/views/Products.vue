<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import CategoryCard from '@/components/CategoryCard.vue'
import ProductCard from '@/components/ProductCard.vue'

import { categories } from '@/data/categories.js'
import { products } from '@/data/products.js'

const searchQuery = ref('')
const selectedMaterial = ref('')
const selectedCategory = ref('')
const selectedColor = ref('')
const searchSection = ref(null)
const minLength = ref('')
const maxLength = ref('')
const minWidth = ref('')
const maxWidth = ref('')
const minPrice = ref('')
const maxPrice = ref('')
const route = useRoute()

const materials = computed(() =>
  [...new Set(products.flatMap(product => product.materials))]
)

const productCategories = computed(() =>
  [...new Set(products.map(product => product.category))]
)

const colors = computed(() =>
  [...new Set(products.map(product => product.color))]
)

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return products.filter(product => {
    const matchesSearch = !query || product.title.toLowerCase().includes(query)
    const matchesMaterial = !selectedMaterial.value || product.materials.includes(selectedMaterial.value)
    const matchesMinLength = !minLength.value || product.length >= Number(minLength.value)
    const matchesMaxLength = !maxLength.value || product.length <= Number(maxLength.value)
    const matchesMinWidth = !minWidth.value || product.width >= Number(minWidth.value)
    const matchesMaxWidth = !maxWidth.value || product.width <= Number(maxWidth.value)
    const matchesCategory = !selectedCategory.value || product.category === selectedCategory.value
    const matchesColor = !selectedColor.value || product.color === selectedColor.value

    const matchesMinPrice = !minPrice.value || product.price >= Number(minPrice.value)
    const matchesMaxPrice = !maxPrice.value || product.price <= Number(maxPrice.value)

    return matchesSearch && matchesMaterial && matchesMinLength && matchesMaxLength &&
      matchesMinWidth && matchesMaxWidth && matchesCategory && matchesColor &&
      matchesMinPrice && matchesMaxPrice
  })
})

function resetFilters() {
  searchQuery.value = ''
  selectedMaterial.value = ''
  selectedCategory.value = ''
  selectedColor.value = ''
  minLength.value = ''
  maxLength.value = ''
  minWidth.value = ''
  maxWidth.value = ''
  minPrice.value = ''
  maxPrice.value = ''
}

async function selectCategory(category) {
  selectedCategory.value = category
  await nextTick()
  searchSection.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

watch(
  () => route.query.category,
  async (category) => {
    if (!category) return
    await selectCategory(category)
  },
)

onMounted(() => {
  if (route.query.category) {
    selectCategory(route.query.category)
  }
})

</script>

<template>
  <main>
    <section class="featured-products">
      <h1>Categories</h1>
      <div class="categories-grid">
        <CategoryCard
          v-for="category in categories"
          :key="category.link"
          :title="category.title"
          :link="category.link"
          :filter-category="category.filterCategory"
          :image-src="category.imageSrc"
          @select="selectCategory"
        />
      </div>
    </section>

    <section ref="searchSection" class="search">
      <h1>Search</h1>
      <div class="filters">
        <label class="filter-field">
          <span>Search</span>
          <input v-model="searchQuery" type="search" placeholder="Product">
        </label>

        <label class="filter-field">
          <span>Material</span>
          <select v-model="selectedMaterial">
            <option value="">All materials</option>
            <option v-for="material in materials" :key="material" :value="material">
              {{ material }}
            </option>
          </select>
        </label>

        <label class="filter-field">
          <span>Category</span>
          <select v-model="selectedCategory">
            <option value="">All categories</option>
            <option v-for="category in productCategories" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </label>

        <label class="filter-field">
          <span>Color</span>
          <select v-model="selectedColor">
            <option value="">All colors</option>
            <option v-for="color in colors" :key="color" :value="color">
              {{ color }}
            </option>
          </select>
        </label>

        <label class="filter-field">
          <span>Minimum length (cm)</span>
          <input v-model="minLength" type="number" min="0" step="1" placeholder="Min length">
        </label>

        <label class="filter-field">
          <span>Maximum length (cm)</span>
          <input v-model="maxLength" type="number" min="0" step="1" placeholder="Max length">
        </label>

        <label class="filter-field">
          <span>Minimum width (cm)</span>
          <input v-model="minWidth" type="number" min="0" step="1" placeholder="Min width">
        </label>

        <label class="filter-field">
          <span>Maximum width (cm)</span>
          <input v-model="maxWidth" type="number" min="0" step="1" placeholder="Max width">
        </label>

        <label class="filter-field">
          <span>Minimum price ($)</span>
          <input v-model="minPrice" type="number" min="0" step="1" placeholder="Min price">
        </label>

        <label class="filter-field">
          <span>Maximum price ($)</span>
          <input v-model="maxPrice" type="number" min="0" step="1" placeholder="Max price">
        </label>

        <button class="btn reset-button" type="button" @click="resetFilters">
          Reset
        </button>
      </div>

      <div v-if="filteredProducts.length" class="products-grid">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.title"
          :title="product.title"
          :category="product.category"
          :price="product.price"
          :image-src="product.imageSrc"
          :materials="product.materials"
          :length="product.length"
          :width="product.width"
          :color="product.color"
        />
      </div>
      <p v-else class="no-results">No products found.</p>
    </section>
  </main>
</template>

<style scoped>

section {
  text-align: center;
}

.categories-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 20px;
}

.filters {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: end;
  gap: 20px;
  padding: 20px;
  text-align: left;
}

.filter-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-weight: 700;
}

.filter-field input,
.filter-field select {
  box-sizing: border-box;
  width: 100%;
  height: 48px;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  padding: 0 12px;
  background: var(--color-white);
  color: var(--color-heading);
  font: inherit;
}

.reset-button {
  height: 48px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 20px;
}

.no-results {
  margin: 40px 20px;
  font-size: 20px;
  font-weight: 700;
}

@media (max-width: 1100px) {
  .categories-grid,
  .products-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .filters {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .categories-grid,
  .products-grid,
  .filters {
    grid-template-columns: 1fr;
  }
}

</style>