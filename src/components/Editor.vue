<template>
  <div class="editor-container">
    <div ref="editorRef" class="gjs-editor"></div>
    <button @click="saveDesign">Save Design</button>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from "vue"
import grapesjs from "grapesjs"
import "grapesjs/dist/css/grapes.min.css"
import gjsBasicBlocks from "grapesjs-blocks-basic"
import { useStuffStore } from "../store/stuff"

const store = useStuffStore()
const editorRef = ref(null)
let editor = null

onMounted(() => {
  editor = grapesjs.init({
    container: editorRef.value, // ✅ gunakan ref, bukan '#editor'
    height: "500px",
    fromElement: false,
    storageManager: false,
    plugins: [gjsBasicBlocks],
    pluginsOpts: {
      [gjsBasicBlocks]: { flexGrid: true },
    },
  })
})

// ketika item dipilih, muat ke editor
watch(
  () => store.selectedId,
  (id) => {
    if (!id || !editor) return
    const item = store.stuffs.find((s) => s.id === id)
    if (item) {
      editor.setComponents(item.html || "")
      editor.setStyle(item.css || "")
    }
  }
)

function saveDesign() {
  if (!editor || !store.selectedId) return
  const html = editor.getHtml()
  const css = editor.getCss()
  store.updateDesign(store.selectedId, html, css)
}
</script>

<style>
.editor-container {
  border: 1px solid #ccc;
  margin-top: 20px;
}

/* :deep agar style grapesjs tidak terblokir oleh scoped */
:deep(.gjs-editor) {
  border: 1px solid #666;
  min-height: 500px;
}
</style>
