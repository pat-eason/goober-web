<script setup lang="ts">
import { withBase } from "vitepress";
import { computed } from "vue";
import sizes from "../shots.json";

const props = defineProps<{ name: string; alt: string; caption?: string; eager?: boolean }>();
const size = computed(() => (sizes as Record<string, number[]>)[props.name] ?? [1440, 900]);
const src = computed(() => withBase(`/shots/${props.name}.webp`));
</script>

<template>
  <figure class="shot" :style="{ maxWidth: size[0] < 900 ? size[0] + 'px' : undefined }">
    <a :href="src" :aria-label="`Open this picture on its own: ${alt}`"><img :src="src" :alt="alt" :width="size[0]" :height="size[1]" :loading="eager ? 'eager' : 'lazy'" decoding="async" /></a>
    <p v-if="size[0] > 600" class="hint" aria-hidden="true">Tap the picture to see it full size.</p>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.shot { margin: 22px 0; }
.shot a { display: block; border: 1px solid var(--edge); border-radius: 10px; overflow: hidden; background: #101011; }
.shot img { display: block; width: 100%; height: auto; }
figcaption { margin-top: 9px; font-size: 14px; color: var(--soft); text-wrap: pretty; }
.shot .hint { display: none; margin: 8px 0 0; font-size: 14px; line-height: 1.5; color: var(--soft); }
@media (max-width: 640px) { .shot .hint { display: block; } }
</style>
