<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { navigationSections, settingsSections } from './navigation'

/** Grouped menu shown beside every Settings page (replaces the sidebar sub-list). */
const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const settingsItems = navigationSections.flatMap(s => s.items).find(i => i.path === '/settings')?.children ?? []

const groups = computed(() => settingsSections
  .map(g => ({
    label: g.label,
    items: g.paths
      .map(p => settingsItems.find(i => i.path === p))
      .filter((i): i is NonNullable<typeof i> => !!i && (!i.permission || authStore.hasPermission(i.permission, 'read'))),
  }))
  .filter(g => g.items.length > 0))

const isCurrent = (path: string) =>
  path === '/settings' ? route.path === '/settings' : route.path === path || route.path.startsWith(`${path}/`)

// Phones: the section menu is a dropdown instead of a long sideways-scrolling row.
// Rendered only at phone width so desktop pages carry no extra (hidden) select.
const phoneQuery = window.matchMedia('(max-width: 48rem)')
const isPhone = ref(phoneQuery.matches)
const onQuery = (e: MediaQueryListEvent) => { isPhone.value = e.matches }
onMounted(() => phoneQuery.addEventListener('change', onQuery))
onUnmounted(() => phoneQuery.removeEventListener('change', onQuery))
const currentPath = computed(() => groups.value.flatMap(g => g.items).find(i => isCurrent(i.path))?.path ?? '')
const onSelect = (e: Event) => {
  const path = (e.target as HTMLSelectElement).value
  if (path && path !== route.path) router.push(path)
}
</script>

<template>
  <nav data-subnav :aria-label="$t('nav.settingsMenu')">
    <select v-if="isPhone" data-subnav-select :value="currentPath" :aria-label="$t('nav.settingsMenu')" @change="onSelect">
      <optgroup v-for="g in groups" :key="g.label" :label="$t(g.label)">
        <option v-for="item in g.items" :key="item.path" :value="item.path">{{ $t(item.name) }}</option>
      </optgroup>
    </select>
    <template v-for="g in groups" :key="g.label">
      <small>{{ $t(g.label) }}</small>
      <RouterLink
        v-for="item in g.items"
        :key="item.path"
        :to="item.path"
        :aria-current="isCurrent(item.path) ? 'page' : undefined"
      >
        <component :is="item.icon" :size="14" aria-hidden="true" />
        <span>{{ $t(item.name) }}</span>
      </RouterLink>
    </template>
  </nav>
</template>
