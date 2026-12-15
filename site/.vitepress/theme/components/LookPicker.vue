<script setup lang="ts">
// The app's palettes. Picking one recolours this whole site, the way it does in Goober.
import { onMounted, ref } from "vue";

const looks = [
  ["charcoal", "Charcoal", "#1a1a1c", "#303035", "#8fb8f6", "#ffc65c", "#f0f0f2"], ["midnight", "Midnight", "#131a2e", "#2c3c68", "#7fb2ff", "#ffc65c", "#e8ecf8"], ["spruce", "Spruce", "#223134", "#3f5459", "#86cbdc", "#ffc65c", "#e9efed"],
  ["plum", "Plum", "#221a2a", "#443452", "#c6a8f7", "#ffcb6b", "#f2ecf5"], ["paper", "Paper", "#fbfbfc", "#cfd5de", "#2a63c4", "#a85800", "#1b1d22"],
] as const;
const now = ref("charcoal");
onMounted(() => (now.value = document.documentElement.dataset["look"] ?? "charcoal"));
const pick = (id: string) => {
  now.value = id;
  document.documentElement.dataset["look"] = id;
  try { localStorage.setItem("goober-look", id); } catch { /* private window: the choice lasts until the page closes */ }
};
</script>

<template>
  <div class="looks" role="group" aria-label="Palette">
    <button v-for="[id, name, panel, edge, track, wait, ink] in looks" :key="id" type="button" :aria-pressed="now === id" :style="{ background: panel, borderColor: edge, color: ink }" @click="pick(id)">
      <span class="rail" :style="{ background: track }"><i :style="{ background: wait }" /></span>{{ name }}
    </button>
  </div>
</template>

<style scoped>
.looks { display: grid; grid-template-columns: repeat(auto-fit, minmax(132px, 1fr)); gap: 10px; }
button { display: flex; flex-direction: column; gap: 16px; padding: 20px 16px 13px; border: 1px solid; border-radius: 12px; font-weight: 600; text-align: left; cursor: pointer; }
button[aria-pressed="true"] { outline: 2px solid var(--ink); outline-offset: 2px; }
.rail { position: relative; display: block; height: 3px; margin-right: 6px; }
i { position: absolute; right: -6px; top: -5px; width: 13px; height: 13px; border-radius: 50%; }
</style>
