<script setup>
import { useCart } from "@/stores/cart"
import { useOrders } from "@/stores/orders"
import { useProducts } from "@/stores/products"
import { useRouter } from "vue-router"

const cartStore = useCart()
const ordersStore = useOrders()
const productsStore = useProducts()
const router = useRouter()

function checkout(){
  for(const item of cartStore.cart){
    const product = productsStore.products.find(p => p.id === item.id)
    if(item.quantity > product.stock){
      alert(`Not enough stock for ${product.name}`)
      return
    }
  }
  ordersStore.placeOrder({
    items: cartStore.cart,
    total: cartStore.total
  })

  productsStore.reduceStock(cartStore.cart)
  cartStore.clearCart()
  router.push("/orders")
}
</script>

<template>
  <v-container class="py-10">

    <div class="d-flex justify-space-between align-center mb-8">
      <div class="text-h4 font-weight-bold">
        Your Cart
      </div>

      <v-btn variant="elevated" color="primary" @click="router.push('/home')">
         Continue Shopping
      </v-btn>
    </div>

    <v-card
      v-if="cartStore.cart.length === 0"
      class="pa-8 text-center"
      elevation="2"
    >
      <div class="text-h6 mb-4">
        Your cart is empty
      </div>
      <v-btn color="primary" @click="router.push('/home')">
        Browse Products
      </v-btn>
    </v-card>

    <v-row v-else>

      <v-col cols="12" md="8">

        <v-card
          v-for="item in cartStore.cart"
          :key="item.id"
          class="mb-6 pa-5"
          elevation="3"
        >

          <div class="d-flex justify-space-between align-center">

            <div>
              <div class="text-h6 font-weight-bold">
                {{ item.name }}
              </div>
              <div class="text-grey">
                ₹ {{ item.price }}
              </div>
            </div>

            <div class="d-flex align-center ga-3">

             <v-btn
                density="compact"
                variant="text"
                @click="cartStore.decreaseQuantity(item)"
                >
                -
                </v-btn>
              <div class="text-h6">
                {{ item.quantity }}
              </div>

              <v-btn
                density="compact"
                variant="text"
                @click="cartStore.increaseQuantity(item)"
              >+</v-btn>

            </div>
            <div class="text-h6 font-weight-bold">
              ₹ {{ item.price * item.quantity }}
            </div>
            <v-btn
              icon="mdi-delete"
              color="red"
              variant="text"
              @click="cartStore.removeFromCart(item.id)"
            />

          </div>

        </v-card>

      </v-col>

      <v-col cols="12" md="4">

        <v-card class="pa-6" elevation="4">

          <div class="text-h6 font-weight-bold mb-6">
            Order Summary
          </div>

          <div class="d-flex justify-space-between mb-3">
            <span>Total Items</span>
            <span>{{ cartStore.cart.length }}</span>
          </div>

          <div class="d-flex justify-space-between mb-6">
            <span class="font-weight-bold">Total</span>
            <span class="font-weight-bold">
              ₹ {{ cartStore.total }}
            </span>
          </div>

          <v-btn
            block
            color="success"
            size="large"
            class="mb-3"
            @click="checkout"
          >
            Proceed to Checkout
          </v-btn>

          <v-btn
            block
            variant="outlined"
            @click="cartStore.clearCart"
          >
            Clear Cart
          </v-btn>

        </v-card>

      </v-col>

    </v-row>

  </v-container>
</template>
<style>
.qty-btn {
  border-radius: 50%;
}
</style>
