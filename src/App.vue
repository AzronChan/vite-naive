<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { NCard, NConfigProvider, NMessageProvider, NLayout, NLayoutHeader, NLayoutContent, NH1, NSelect } from 'naive-ui'
import DataTableDemo from './components/DataTableDemo.vue'
import ElementPlusTableDemo from './components/ElementPlusTableDemo.vue'

type TableLib = 'naive' | 'element-plus'

const STORAGE_KEY = 'vite-naive.table-lib'

const tableLib = ref<TableLib>('naive')

if (typeof window !== 'undefined') {
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'naive' || saved === 'element-plus') {
    tableLib.value = saved
  }
}

watch(
  tableLib,
  (val) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, val)
    }
  },
  { flush: 'post' }
)

const tableOptions = computed(() => [
  { label: 'Naive UI', value: 'naive' as const },
  { label: 'Element Plus', value: 'element-plus' as const }
])

type LongTaskInfo = {
  startTime: number
  duration: number
  name: string
  attribution?: string
}

const longTasks = ref<LongTaskInfo[]>([])

let longTaskObserver: PerformanceObserver | null = null

onMounted(() => {
  if (typeof window === 'undefined') return



  longTaskObserver = new PerformanceObserver((list) => {
    const entries = list.getEntries()
    for (const entry of entries) {
      console.log('%c [ entry ]-61', 'font-size:13px; background:pink; color:#bf2c9f;', entry)
      const anyEntry = entry
      const attribution = Array.isArray(anyEntry.attribution) ? anyEntry.attribution[0] : undefined
      const attributionText = attribution
        ? [
            attribution.name,
            attribution.containerType,
            attribution.containerId,
            attribution.containerName,
            attribution.containerSrc
          ]
            .filter(Boolean)
            .join(' / ')
        : undefined

      longTasks.value.unshift({
        name: entry.name,
        startTime: entry.startTime,
        duration: entry.duration,
        attribution: attributionText
      })
    }

    // 只保留最近 50 条，避免页面/内存增长影响对比
    if (longTasks.value.length > 50) {
      longTasks.value.length = 50
    }
  })

  longTaskObserver.observe({ entryTypes: ['longtask'] })
})

onUnmounted(() => {
  longTaskObserver?.disconnect()
  longTaskObserver = null
})
</script>

<template>
  <NConfigProvider>
    <NMessageProvider>
      <NLayout content-style="min-height: 100vh;">
        <NLayoutHeader style="padding: 16px 20px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
            <NH1 style="margin: 0; font-size: 18px;">Naive UI vs Element Plus 表格对比</NH1>
            <NSelect
              v-model:value="tableLib"
              :options="tableOptions"
              style="width: 220px;"
            />
          </div>
        </NLayoutHeader>
        <NLayoutContent style="padding: 16px 20px;">
          <NCard title="Long Task" :bordered="false" style="margin-bottom: 16px;">
            <div>
              <div style="margin-bottom: 8px;">已捕获：{{ longTasks.length }} 条（仅保留最近 50 条）</div>
              <div v-if="longTasks.length === 0">暂无 long task（当主线程任务 &gt; 50ms 时会记录）。</div>
              <div v-else style="max-height: 200px; overflow: auto;">
                <div
                  v-for="(t, idx) in longTasks"
                  :key="idx"
                  style="padding: 6px 0; border-bottom: 1px solid var(--n-border-color);"
                >
                  <div>duration: {{ t.duration.toFixed(1) }}ms, start: {{ t.startTime.toFixed(1) }}ms, name: {{ t.name }}</div>
                  <div v-if="t.attribution" style="opacity: 0.8;">attribution: {{ t.attribution }}</div>
                </div>
              </div>
            </div>
          </NCard>

          <DataTableDemo v-if="tableLib === 'naive'" />
          <ElementPlusTableDemo v-else />
        </NLayoutContent>
      </NLayout>
    </NMessageProvider>
  </NConfigProvider>
</template>
