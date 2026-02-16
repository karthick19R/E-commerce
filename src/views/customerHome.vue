<script setup>
import { ref, computed } from "vue"
import { useProducts } from "@/stores/products"
import { useCart } from "@/stores/cart"
import { useRouter } from "vue-router"
import ProductCard from "@/components/productcard.vue"
import { useOrders } from "@/stores/orders"

const productsStore = useProducts()
const cartStore = useCart()
const router = useRouter()
const orderstore = useOrders()
const selectedCategory = ref("All")

const categories = computed(() => {
  const cats = productsStore.products.map(p => p.category)
  return ["All", ...new Set(cats)]
})

const filteredProducts = computed(() => {
  if (selectedCategory.value === "All") {
    return productsStore.products
  }

  return productsStore.products.filter(
    p => p.category === selectedCategory.value
  )
})
</script>
<template>
<v-container class="py-10">
  <div class="header mb-6">
    <div>
      <div class="text-h4 font-weight-bold">
        SuperMarket
      </div>
      <div class="text-grey">
        Fresh products at best prices
      </div>
    </div>

    <div class="d-flex align-center ga-4">
      <v-select
        v-model="selectedCategory"
        :items="categories"
        label="Filter by Category"
        variant="outlined"
        density="compact"
        style="width:200px"
      />
      <v-btn
        color="primary"
        @click="router.push('/admin')"
      >
        Admin 
      </v-btn>
      <v-btn
        color="primary"
        @click="router.push('/orders')"
      >
        Orders 
      </v-btn>
      <v-btn
        color="primary"
        @click="router.push('/cart')"
      >
        Cart ({{ cartStore.cart.length }})
      </v-btn>
    </div>
  </div>

  <v-row justify="center">
    <v-col
      v-for="product in filteredProducts"
      :key="product.id"
      cols="12"
      sm="6"
      md="6"
      lg="3"
    >
      <ProductCard :product="product" />
    </v-col>
  </v-row>

</v-container>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
