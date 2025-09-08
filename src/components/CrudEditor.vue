<template>
  <div class="editor">
    <h2>{{ editingId ? 'Edit Stuff' : 'Add Stuff' }}</h2>
    <form @submit.prevent="save">
      <input v-model="form.name" placeholder="Stuff name" required />
      <input type="number" v-model.number="form.qty" placeholder="Quantity" required />
      <button type="submit">{{ editingId ? 'Update' : 'Add' }}</button>
      <button type="button" v-if="editingId" @click="cancel">Cancel</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useStuffStore } from '../store/stuff'

const props = defineProps<{ editingId: number | null }>()
const emit = defineEmits(['saved', 'cancel'])

const store = useStuffStore()

const form = ref({ name: '', qty: 0 })

watch(() => props.editingId, (id) => {
  if (id) {
    const item = store.stuffs.find(s => s.id === id)
    if (item) form.value = { name: item.name, qty: item.qty }
  } else {
    form.value = { name: '', qty: 0 }
  }
})

const save = () => {
  if (props.editingId) {
    store.updateStuff(props.editingId, form.value)
  } else {
    store.addStuff(form.value)
  }
  emit('saved')
}

const cancel = () => emit('cancel')
</script>

<style scoped>
.editor { margin-bottom: 20px; }
form { display: flex; gap: 10px; }
</style>
