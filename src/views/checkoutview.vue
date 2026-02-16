<script setup>
import { useCart } from "@/stores/cart"
import { useOrders } from "@/stores/orders"
import { useProducts } from "@/stores/products"
import { useRouter } from "vue-router"

const cart = useCart()
const orders = useOrders()
const products = useProducts()
const router = useRouter()

function checkout(){
  orders.placeOrder({
    items: cart.cart,
    total: cart.total,
    date:new Date()
  })

  products.reduceStock(cart.cart)
  cart.clearCart()
  router.push("/")
}
</script>

<template>
  <v-container>
    <v-card class="pa-4">
      <div class="text-h6 mb-4">Checkout</div>
      <div>Total: ₹ {{ cart.total }}</div>
      <v-btn color="success" class="mt-4" @click="checkout">
        Confirm Order
      </v-btn>
    </v-card>
  </v-container>
</template>
