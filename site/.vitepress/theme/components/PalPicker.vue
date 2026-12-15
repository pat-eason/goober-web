<script setup lang="ts">
import { ref } from "vue";
import Pal from "./Pal.vue";

const names = ["Peanut", "Station cat", "Night owl", "Engine", "Robot"];
const tints = [["Sand", "#d9cdb8"], ["Rose", "#f0b3c4"], ["Lilac", "#d3c2ee"], ["Periwinkle", "#b9c6f2"], ["Sky", "#9fd8ea"], ["Mint", "#a8dcc6"], ["Sage", "#c3d6a4"], ["Grey", "#c4c4cc"]] as const;
const name = ref("Peanut");
const tint = ref<string>("#d9cdb8");
</script>

<template>
  <div class="pick">
    <div role="group" aria-label="Character" class="row"><button v-for="n in names" :key="n" type="button" :aria-pressed="n === name" @click="name = n"><Pal :name="n" :tint="tint" :mood="n === name ? 'happy' : 'awake'" :size="48" />{{ n }}</button></div>
    <div role="group" aria-label="Colour" class="tints"><button v-for="[label, hex] in tints" :key="label" type="button" :aria-label="label" :title="label" :aria-pressed="hex === tint" @click="tint = hex"><i :style="{ background: hex }" /></button></div>
  </div>
</template>

<style scoped>
.pick { margin-top: 22px; }
.row { display: grid; grid-template-columns: repeat(auto-fit, minmax(84px, 1fr)); gap: 8px; }
.row button { display: flex; flex-direction: column; align-items: center; gap: 7px; padding: 12px 4px 9px; border: 1px solid var(--edge); border-radius: 11px; background: var(--panel); color: var(--ink); font-size: 13px; cursor: pointer; }
.row button[aria-pressed="true"] { border-color: var(--track); background: var(--raised); }
.tints { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 12px; }
.tints button { width: 40px; height: 40px; border-radius: 50%; border: 2px solid transparent; display: grid; place-items: center; cursor: pointer; }
.tints button[aria-pressed="true"] { border-color: var(--ink); }
i { width: 24px; height: 24px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.2); }
</style>
