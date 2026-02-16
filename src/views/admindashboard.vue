<script setup>
import { ref, computed } from "vue"
import { useProducts } from "@/stores/products"
import { useOrders } from "@/stores/orders"
import AdminProductDialog from "@/components/AdminProductDialog.vue"
import AdminProductTable from "@/components/AdminProductTable.vue"
import { useRouter } from "vue-router"
const router = useRouter()
const productsStore = useProducts()
const ordersStore = useOrders()
const showProductDialog = ref(false)
const editingProduct = ref(null)

function openAdd(){
  editingProduct.value = null
  showProductDialog.value = true
}
function openEdit(product){
  console.log("Inside openEdit ",product)
  editingProduct.value = { ...product }
  showProductDialog.value = true
}

function deleteProduct(id){
  productsStore.deleteProduct(id)
}

const showOrderDialog = ref(false)
const selectedOrder = ref(null)

function viewOrder(order){
  selectedOrder.value = order
  showOrderDialog.value = true
}
const productHeaders = [
  { title: "Name", key: "name" },
  { title: "Category", key: "category" },
  { title: "Price", key: "price" },
  { title: "Stock", key: "stock" },
  { title: "Actions", key: "actions", sortable: false }
]

const totalEarnings = computed(() =>
  ordersStore.orders.reduce((sum,o)=> sum+o.total,0)
)
</script>

<template>
  <v-container class="py-10">
    <div class="text-h4 font-weight-bold mb-8">
      Admin Dashboard
    </div>
    <v-row class="mb-10">

      <v-col cols="12" md="4">
        <v-card class="pa-6 stat-card" elevation="3">
          <div class="text-grey">Total Products</div>
          <div class="text-h5 font-weight-bold">
            {{ productsStore.products.length }}
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="pa-6 stat-card" elevation="3">
          <div class="text-grey">Total Orders</div>
          <div class="text-h5 font-weight-bold">
            {{ ordersStore.orders.length }}
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="pa-6 stat-card" elevation="3">
          <div class="text-grey">Total Earnings</div>
          <div class="text-h5 font-weight-bold">
            ₹ {{ totalEarnings }}
          </div>
        </v-card>
      </v-col>

    </v-row>

    <v-card class="pa-6 mb-10" elevation="4">

      <div style="overflow-x:auto;">
      <AdminProductTable
        :headers="productHeaders"
        :items="productsStore.products"

        @edit="openEdit"
        @delete="deleteProduct"
      >
        <template #title>
          <div class="d-flex justify-space-between align-center">
            <div class="text-h6 font-weight-bold">
              Manage Products
            </div>

            <v-btn color="primary" @click="openAdd">
              Add Product
            </v-btn>
          </div>
        </template>
      </AdminProductTable>

      </div>

    </v-card>

    <v-card class="pa-6" elevation="4">

      <div class="text-h6 font-weight-bold mb-6">
        All Orders
      </div>
      <div style="overflow-x:auto;">
        <v-table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>User ID</th>
              <th>Date</th>
              <th>Total</th>
              <th style="width:120px">Details</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="order in ordersStore.orders"
              :key="order.id"
            >
              <td>{{ order.id }}</td>
              <td>{{ order.userId }}</td>
              <td>
                {{ new Date(order.date).toLocaleDateString() }}
              </td>
              <td>₹ {{ order.total }}</td>

              <td>
                <v-btn
                  size="small"
                  variant="outlined"
                  @click="viewOrder(order)"
                >
                  View
                </v-btn>
              </td>
            </tr>
          </tbody>

        </v-table>
      </div>

    </v-card>

    <v-dialog v-model="showOrderDialog" width="600">
      <v-card class="pa-6">

        <div class="text-h6 font-weight-bold mb-4">
          Order Details
        </div>

        <div class="mb-4">
          Order ID: {{ selectedOrder?.id }}
        </div>

        <v-list>
          <v-list-item
            v-for="item in selectedOrder?.items"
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

        <v-divider class="my-4" />

        <div class="text-right font-weight-bold">
          Total: ₹ {{ selectedOrder?.total }}
        </div>

        <div class="text-right mt-4">
          <v-btn
            variant="outlined"
            @click="showOrderDialog = false"
          >
            Close
          </v-btn>
        </div>

      </v-card>
    </v-dialog>
   <AdminProductDialog
      v-model="showProductDialog"
      :product="editingProduct"
    />
<v-card class="pa-6">
  <v-btn
       size="small"
      variant="elevated"
      color="primary"
      class="d-flex align-center"
     @click="router.push('/home')"
    >
      Home
  </v-btn>
</v-card>
  </v-container>
</template>

<style scoped>
.stat-card {
  border-radius: 16px;
}
</style>
