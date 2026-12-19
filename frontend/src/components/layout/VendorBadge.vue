<script setup lang="ts">
// "by <vendor>" badge (e.g. "by Transformics"), set by vendor_* in config.toml.
import { computed } from 'vue'
import { getBranding } from '@/lib/branding'
import { useColorMode } from '@/composables/useColorMode'

const { vendor } = getBranding()
const { isDark } = useColorMode()
const logo = computed(() => (isDark.value ? vendor.logoDarkUrl : vendor.logoUrl))
</script>

<template>
  <component
    :is="vendor.url ? 'a' : 'span'"
    v-if="vendor.name"
    :href="vendor.url || undefined"
    target="_blank"
    rel="noopener noreferrer"
    class="vendor-badge"
  >
    <small class="text-light">by</small>
    <img v-if="logo" :src="logo" :alt="vendor.name" />
    <strong v-else>{{ vendor.name }}</strong>
  </component>
</template>

<style scoped>
.vendor-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  text-decoration: none;
  color: inherit;
}
.vendor-badge img {
  height: 18px;
  width: auto;
  display: block;
}
</style>
