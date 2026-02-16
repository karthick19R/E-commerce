<script setup>
import { useCart } from "@/stores/cart"

const props = defineProps({
  product: Object
})

const cartStore = useCart()

const colors = [
  "#E3F2FD",
  "#FCE4EC",
  "#E8F5E9",
  "#FFF3E0",
  "#F3E5F5"
]

const bgColor = colors[props.product.id % colors.length]
</script>

<template>
  <v-card
    elevation="3"
    class="product-card"
  >

    <div
      class="placeholder"
      :style="{ backgroundColor: bgColor }"
    >
      {{ product.name.charAt(0) }}
    </div>

    <v-card-text>
      <div class="text-h6 font-weight-bold mb-1">
        {{ product.name }}
      </div>

      <div class="text-caption text-grey mb-2">
        {{ product.category }}
      </div>

      <div class="price">
        ₹ {{ product.price }}
      </div>

      <v-chip
        size="small"
        class="mt-2"
        :color="product.stock > 5 ? 'green' : 'orange'"
        variant="tonal"
      >
        Stock: {{ product.stock }}
      </v-chip>
    </v-card-text>

    <v-card-actions>
      <v-btn
        block
        color="primary"
        :disabled="product.stock === 0"
        @click="cartStore.addToCart(product)"
      >
        Add to Cart
      </v-btn>
    </v-card-actions>

  </v-card>
</template>

<style scoped>
.product-card {
  border-radius: 18px;
  transition: all 0.3s ease;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.08);
}

.placeholder {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: 700;
  border-top-left-radius: 18px;
  border-top-right-radius: 18px;
}

.price {
  font-size: 18px;
  font-weight: 600;
}
</style>
