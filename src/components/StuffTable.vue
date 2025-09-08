<template>
  <div>
    <h2>Stuffs List</h2>
    <table border="1" cellpadding="5">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Qty</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="s in store.stuffs" :key="s.id">
          <td>{{ s.id }}</td>
          <td>{{ s.name }}</td>
          <td>{{ s.qty }}</td>
          <td>
            <button @click="$emit('edit', s.id)">Edit</button>
            <button @click="store.deleteStuff(s.id)">Delete</button>
            <button @click="store.selectStuff(s.id)">Design</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { useStuffStore } from '../store/stuff'
const store = useStuffStore()
</script>
