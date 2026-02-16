import { defineStore } from "pinia"
import { ref, computed } from "vue"
import { useProducts } from "./products"

export const useCart = defineStore("cart", () => {

  const cart = ref([])
  const productsStore = useProducts()

  function addToCart(product){
    const existing = cart.value.find(p => p.id === product.id)

    if(existing){
      if(existing.quantity >= product.stock){
        alert("Cannot exceed stock limit")
        return
      }
      existing.quantity++
    } else {
      if(product.stock === 0){
        alert("Out of stock")
        return
      }
      cart.value.push({ ...product, quantity: 1 })
    }
  }

  function increaseQuantity(item){
    const product = productsStore.products.find(p => p.id === item.id)

    if(item.quantity >= product.stock){
      alert("Stock limit reached")
      return
    }

    item.quantity++
  }

  function decreaseQuantity(item){
    if(item.quantity > 1){
      item.quantity--
    } else {
      removeFromCart(item.id)
    }
  }

  function removeFromCart(id){
    cart.value = cart.value.filter(p => p.id !== id)
  }

  function clearCart(){
    cart.value = []
  }

  const total = computed(() =>
    cart.value.reduce((sum, item) =>
      sum + item.price * item.quantity, 0)
  )

  return {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    total
  }
})
