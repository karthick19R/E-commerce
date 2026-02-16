<script setup>
const props = defineProps({
  headers: {
    type: Array,
    required: true
  },
  items: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(["edit", "delete"])
</script>

<template>
  <v-card class="pa-6" elevation="4">

    <div class="mb-6">
      <slot name="title"></slot>
    </div>

    <v-data-table
      :headers="headers"
      :items="items"
      item-value="id"
      class="elevation-1"
    >

      <template
        v-if="headers.some(h => h.key === 'actions')"
        #item.actions="{ item }"
      >
        <div class="d-flex justify-center ga-2">

          <v-btn
            icon
            size="small"
            variant="text"
            color="primary"
            @click="emit('edit', item)"
          >
            Edit
          </v-btn>

          <v-btn
            icon
            size="small"
            variant="text"
            color="red"
            @click="emit('delete', item.id)"
          >
            Delete
          </v-btn>

        </div>
      </template>

    </v-data-table>

  </v-card>
</template>
