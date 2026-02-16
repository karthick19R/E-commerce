import { defineStore } from "pinia"
import { ref } from "vue"
import { useAuth } from "./auth"

export const useOrders = defineStore("orders", () => {

  const orders = ref([])

  function placeOrder(order){
    const auth = useAuth()
    console.log(auth)
    console.log("auth.currentUser.value.id : ",auth.currentUser.id)
    orders.value.push({
      id: Date.now(),
      userId: auth.currentUser.id,
      items: order.items,
      total: order.total,
      date: new Date()
    })
    console.log(orders.value)
  }

  return { orders, placeOrder }
})
