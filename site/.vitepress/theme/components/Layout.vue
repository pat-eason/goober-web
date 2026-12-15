<script setup lang="ts">
import { useData, withBase } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import { computed } from "vue";
import Pal from "./Pal.vue";

const { Layout } = DefaultTheme;
const { page, frontmatter } = useData();
const planned = computed(() => page.value.relativePath.startsWith("docs/") && frontmatter.value["planned"] !== false);
</script>

<template>
  <Layout>
    <template #nav-bar-title-before><Pal :size="32" class="mark" /></template>
    <template #doc-before>
      <section v-if="planned" class="planned" aria-label="About these docs"><p><strong>Goober isn't out yet.</strong> These pages describe version one as it's designed, so details can still change. <a :href="withBase('/docs/reference/coming')">See where it's at</a></p></section>
    </template>
    <template #not-found>
      <main class="lost"><Pal :size="128" mood="think" /><h1>This line ends here</h1><p>The page you asked for doesn't exist, or it has moved.</p><p><a :href="withBase('/')">Back to the start</a> or <a :href="withBase('/docs/')">open the docs</a></p></main>
    </template>
  </Layout>
</template>

<style scoped>
.mark { margin-right: 9px; }
.planned { margin: 0 0 26px; padding: 11px 15px; border: 1px solid var(--edge); border-radius: 10px; background: var(--panel); font-size: 14px; line-height: 1.55; color: var(--soft); }
.planned strong { color: var(--ink); font-weight: 600; }
.planned a, .lost a { color: var(--track); text-decoration: underline; text-underline-offset: 3px; }
.lost { min-height: 70vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 24px; text-align: center; color: var(--soft); }
.lost h1 { margin-top: 14px; font-size: 32px; line-height: 1.2; font-weight: 650; color: var(--ink); }
</style>
