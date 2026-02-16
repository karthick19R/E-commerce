<script setup>
import { ref, watch, computed } from "vue"
import { useProducts } from "@/stores/products"
import { priceValidator } from "@/utils/pricevalidator"
const props = defineProps({
  modelValue: Boolean,
  product: Object
})

const emit = defineEmits(["update:modelValue"])
const productsStore = useProducts()

const dialog = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val)
})

const formRef = ref(null)

const form = ref({
  name: "",
  category: "",
  price: null,
  stock: null
})

const rules = {
  required: v => !!v || "This field is required",
  price: v => v > 0 || "Price must be greater than 0",
  stock: v => v >= 0 || "Stock cannot be negative"
}
watch(
  () => props.product,
  (newVal) => {
    if (newVal) {
      form.value = {
        id: newVal.id,
        name: newVal.name,
        category: newVal.category,
        price: newVal.price,
        stock: newVal.stock
      }
    } else {
      form.value = {
        name: "",
        category: "",
        price: null,
        stock: null
      }
    }
  },
  { immediate: true }
)


async function save(){

  const { valid } = await formRef.value.validate()

  if(!valid) return

  if(form.value.id){
    productsStore.updateProduct(form.value)
  } else {
    productsStore.addProduct(form.value)
  }

  dialog.value = false
}
</script>

<template>
  <v-dialog v-model="dialog" width="500">
    <v-card class="pa-6">

      <div class="text-h6 font-weight-bold mb-6">
        {{ form.id ? "Edit Product" : "Add Product" }}
      </div>

      <v-form ref="formRef">

        <v-text-field
          label="Name"
          v-model="form.name"
          :rules="[rules.required]"
        />

        <v-text-field
          label="Category"
          v-model="form.category"
          :rules="[rules.required]"
        />

        <v-text-field
          label="Price"
          type="number"
          v-model.number="form.price"
          @update:model-value="val => form.price = priceValidator(val)"
        />

        <v-text-field
          label="Stock"
          type="number"
          v-model.number="form.stock"
          :rules="[rules.required, rules.stock]"
        />

      </v-form>

      <div class="d-flex justify-end mt-6">
        <v-btn
          variant="outlined"
          class="mr-3"
          @click="dialog = false"
        >
          Cancel
        </v-btn>

        <v-btn color="primary" @click="save">
          Save
        </v-btn>
      </div>

    </v-card>
  </v-dialog>
</template>
