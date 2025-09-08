import { defineStore } from 'pinia'

export const useStuffStore = defineStore('stuff', {
  state: () => ({
    stuffs: [] as any[],
    selectedId: null as number | null,
  }),
  actions: {
    addStuff(stuff: any) {
      const newId = this.stuffs.length
        ? Math.max(...this.stuffs.map((s: any) => s.id)) + 1
        : 1
      this.stuffs.push({ id: newId, ...stuff })
    },
    deleteStuff(id: any) {
      this.stuffs = this.stuffs.filter((s: any) => s.id !== id)
    },
    selectStuff(id: any) {
      this.selectedId = id
    },
    updateDesign(id: any, html: any, css: any) {
      const item = this.stuffs.find((s: any) => s.id === id)
      if (item) {
        item.html = html
        item.css = css
      }
    },
    // 🔥 ini yang ditambahkan
    updateStuff(id: any, updated: any) {
      const index = this.stuffs.findIndex((s: any) => s.id === id)
      if (index !== -1) {
        this.stuffs[index] = { ...this.stuffs[index], ...updated }
      }
    },
  },
})
