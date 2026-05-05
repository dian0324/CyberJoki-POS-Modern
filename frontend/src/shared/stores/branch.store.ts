import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface BranchSummary {
  id: string
  name: string
  code: string
}

const STORAGE_KEY = 'cj-pos:active-branch'

const sampleBranches: BranchSummary[] = [
  { id: 'br-1', name: 'Cabang Pusat — Jakarta', code: 'PUS' },
  { id: 'br-2', name: 'Cabang Bandung', code: 'BDG' },
  { id: 'br-3', name: 'Cabang Surabaya', code: 'SBY' },
]

export const useBranchStore = defineStore('branch', () => {
  const branches = ref<BranchSummary[]>(sampleBranches)
  const activeId = ref<string>(localStorage.getItem(STORAGE_KEY) ?? sampleBranches[0]!.id)
  const active = computed(
    () => branches.value.find((b) => b.id === activeId.value) ?? branches.value[0]!,
  )

  function setActive(id: string) {
    activeId.value = id
    localStorage.setItem(STORAGE_KEY, id)
  }

  return { branches, activeId, active, setActive }
})
