import { defineStore } from "pinia"
import { ref } from "vue"
export const useProducts = defineStore("products", () => {
  const products = ref([
    { id:1, name:"Rice", price:50, stock:20, category:"Grains" },
    { id:2, name:"Milk", price:30, stock:10, category:"Dairy" },
    { id:3, name:"Boost", price:10, stock:10, category:"Dairy" },
    { id:4, name:"Chicken", price:300, stock:9, category:"NonVeg" },
    { id:5, name:"Chicken Masala", price:25, stock:10, category:"Masala" }
  ])
 const id = ref(6)
  function addProduct(product){
    product.id = id.value++
    products.value.push(product)
  }

  function deleteProduct(id){
    products.value = products.value.filter(p => p.id !== id)
  }

  function updateProduct(updated){
  const index = products.value.findIndex(p => p.id === updated.id)
  if(index !== -1){
    products.value[index] = updated
  }
}


  function reduceStock(cartItems){
    cartItems.forEach(item => {
      const product = products.value.find(p => p.id === item.id)
      product.stock -= item.quantity
    })
  }

  return { products, addProduct, deleteProduct, updateProduct, reduceStock }
})
