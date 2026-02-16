<script setup>
import { computed } from "vue"
import { useOrders } from "@/stores/orders"
import { useAuth } from "@/stores/auth"
import { useRouter } from "vue-router"

const ordersStore = useOrders()
const authStore = useAuth()
const router = useRouter()

const userOrders = computed(() => {
  return ordersStore.orders.filter(
    o => o.userId === authStore.currentUser?.id
  )
})
</script>

<template>
  <v-container class="py-10">

    <div class="d-flex justify-space-between align-center mb-8">
      <div class="text-h4 font-weight-bold">
        My Orders
      </div>

      <v-btn variant="elevated" color="primary" @click="router.push('/home')">
         Back to Products
      </v-btn>
    </div>

    <v-card
      v-if="userOrders.length === 0"
      class="pa-6 text-center"
    >
      <div class="text-h6 mb-2">
        No orders yet
      </div>
      <v-btn color="primary" @click="router.push('/home')">
        Start Shopping
      </v-btn>
    </v-card>

    <v-card
      v-else
      v-for="order in userOrders"
      :key="order.id"
      class="mb-6 pa-4"
      elevation="3"
    >
      <div class="d-flex justify-space-between mb-3">
        <div class="font-weight-bold">
          Order #{{ order.id }}
        </div>
        <div class="text-grey">
          {{ new Date(order.date).toLocaleDateString() }}
        </div>
      </div>

      <v-list density="compact">
        <v-list-item
          v-for="item in order.items"
          :key="item.id"
        >
          <v-list-item-title>
            {{ item.name }}
          </v-list-item-title>

          <v-list-item-subtitle>
            ₹ {{ item.price }} × {{ item.quantity }}
          </v-list-item-subtitle>
        </v-list-item>
      </v-list>

      <v-divider class="my-3" />

      <div class="text-right text-h6">
        Total: ₹ {{ order.total }}
      </div>
    </v-card>

  </v-container>
</template>
