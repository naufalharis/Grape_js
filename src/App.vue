<template>
  <div class="p-4">
    <h1>CRUD + GrapesJS Linked</h1>

    <CrudEditor :editing-id="editingId" @saved="clearEdit" @cancel="clearEdit" />
    <StuffTable @edit="startEdit" />

    <hr />
    <Editor />
    <Preview />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import CrudEditor from "./components/CrudEditor.vue"
import StuffTable from "./components/StuffTable.vue"
import Preview from "./components/Preview.vue"
import Editor from "./components/Editor.vue"

const editingId = ref<number | null>(null)

const startEdit = (id: number) => {
  editingId.value = id
}

const clearEdit = () => {
  editingId.value = null
}
</script>
