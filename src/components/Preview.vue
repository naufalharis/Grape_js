<template>
  <div>
    <h2>Preview</h2>
    <iframe v-if="selected" class="preview-box" :srcdoc="doc"></iframe>
    <p v-else>Select an item to preview</p>
  </div>
</template>

<script setup>
import { computed } from "vue"
import { useStuffStore } from "../store/stuff"

const store = useStuffStore()

const selected = computed(() =>
  store.stuffs.find(s => s.id === store.selectedId)
)

const doc = computed(() =>
  selected.value
    ? `<html><head><style>${selected.value.css}</style></head><body>${selected.value.html}</body></html>`
    : ""
)
</script>

<style scoped>
.preview-box {
  width: 100%;
  height: 300px;
  border: 1px solid #999;
  margin-top: 10px;
}
</style>
