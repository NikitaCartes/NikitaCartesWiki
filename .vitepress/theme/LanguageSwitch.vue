<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

defineProps({
  screen: Boolean,
})

const { site, page, localeIndex, hash, theme } = useData()

const current = computed(() => {
  const key = localeIndex.value
  const locales = Object.entries(site.value.locales)
  return locales.find(([name]) => name === key) ?? locales[0]
})

const items = computed(() => Object.entries(site.value.locales).map(([key, value]) => {
  const link = value.link || (key === 'root' ? '/' : `/${key}/`)
  return {
    key,
    code: key === 'root' ? 'EN' : key.toUpperCase(),
    label: value.label,
    lang: value.lang,
    link,
    current: key === current.value[0],
  }
}))

const links = computed(() => {
  const [, currentLocale] = current.value
  const currentLink = currentLocale.link || (current.value[0] === 'root' ? '/' : `/${current.value[0]}/`)
  const rel = page.value.relativePath
    .slice(currentLink.length - 1)
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '')
  const suffix = rel.startsWith('/') ? rel : `/${rel}`
  return items.value.map((item) => ({
    ...item,
    href: withBase(item.link.replace(/\/$/, '') + suffix + hash.value),
  }))
})

const ariaLabel = computed(() => theme.value.langMenuLabel || 'Change language')
</script>

<template>
  <nav
    v-if="links.length > 1"
    class="language-switch"
    :class="{ screen, nav: !screen }"
    :aria-label="ariaLabel"
  >
    <template v-for="(item, index) in links" :key="item.key">
      <span v-if="item.current" class="item current" :title="item.label" aria-current="true">{{ item.code }}</span>
      <a v-else class="item link" :href="item.href" :title="item.label" :lang="item.lang">{{ item.code }}</a>
      <span v-if="index < links.length - 1" class="separator" aria-hidden="true">/</span>
    </template>
  </nav>
</template>
