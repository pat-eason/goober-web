<script setup lang="ts">
// One of the assistant's characters: 16 by 16 pixels, in any colour and mood.
import { computed } from "vue";
import pals from "../pals.json";

const props = withDefaults(defineProps<{ name?: string; tint?: string; mood?: string; size?: number }>(), { name: "Peanut", tint: "#d9cdb8", mood: "awake", size: 64 });
const pal = computed(() => (pals as Record<string, Record<string, string>>)[props.name]!);
const mix = (a: string, b: string, t: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const layers = computed(() => [
  ["line", "#101013"], ["body", props.tint], ["shade", mix(props.tint, "#2a2440", 0.3)], ["shine", mix(props.tint, "#ffffff", 0.55)],
  ["cloth", "#4a4a56"], ["light", "#f4f4f5"], ["nose", "#6d6d78"], [props.mood, pal.value["eyeInk"]!],
].filter(([k]) => pal.value[k!]));
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path v-for="[k, ink] in layers" :key="k" :d="pal[k!]" :fill="ink" /></svg>
</template>
