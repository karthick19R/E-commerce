<script setup>
import { useCart } from "@/stores/cart"
import { useRouter } from "vue-router"

const cartStore = useCart()
const router = useRouter()
</script>

<template>
  <v-navigation-drawer location="right" permanent width="320">
    <v-list>
      <v-list-item
        v-for="item in cartStore.cart"
        :key="item.id"
        :title="item.name"
        :subtitle="`₹ ${item.price} x ${item.quantity}`"
      />
    </v-list>

    <v-divider />

    <v-card flat class="pa-3">
      <div class="text-h6 mb-2">
        Total: ₹ {{ cartStore.total }}
      </div>

      <v-btn block color="success" @click="router.push('/checkout')">
        Checkout
      </v-btn>
    </v-card>
  </v-navigation-drawer>
</template>
