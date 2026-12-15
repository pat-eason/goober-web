<script setup lang="ts">
// The app's home picture: a sprite sheet cut into layers that move on twos.
// It rests when it is off screen, when the tab is hidden and with reduced motion.
import { withBase } from "vitepress";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import scenes from "../scenes.json";

const props = defineProps<{ scene: string }>();
type Layer = [number, number, number, number, number, number, string | null, number, number, number, number, number];
const pc = (v: number, of: number) => `${(v / of) * 100}%`;
const moves: Record<string, [number, number]> = { train: [640, 1], boat: [576, 4], birds: [600, 2], clouds: [960, 4] };
const layers = computed(() =>
  (scenes as unknown as Record<string, Layer[]>)[props.scene]!.flatMap(([x, y, w, h, frames, hold, move, delay, ax, ay, aw]) =>
    (move === "clouds" ? [x, x + 960] : [x]).map((left) => ({
      move: { animation: move && moves[move] ? `${move} ${(moves[move]![0] * moves[move]![1]) / 12}s steps(${moves[move]![0]}) ${delay}s infinite` : "none" },
      box: { left: pc(left, 480), top: pc(y, 180), width: pc(w, 480), height: pc(h, 180) },
      play: { height: `${frames * 100}%`, animation: frames > 1 ? `play ${(frames * hold) / 12}s steps(${frames}) infinite` : "none" },
      sheet: { left: pc(-ax, w), top: pc(-ay, h * frames), width: pc(aw, w) },
    })),
  ),
);
const root = ref<HTMLElement>();
const resting = ref(true);
let watcher: IntersectionObserver | undefined;
let seen = false;
const settle = () => (resting.value = !seen || document.hidden);
onMounted(() => {
  watcher = new IntersectionObserver(([e]) => { seen = !!e?.isIntersecting; settle(); });
  watcher.observe(root.value!);
  document.addEventListener("visibilitychange", settle);
});
onBeforeUnmount(() => { watcher?.disconnect(); document.removeEventListener("visibilitychange", settle); });
</script>

<template>
  <div ref="root" class="scene" :class="{ resting }" aria-hidden="true">
    <div v-for="(l, i) in layers" :key="scene + i" class="move" :style="l.move"><div class="box" :style="l.box"><div class="play" :style="l.play"><img :src="withBase(`/scenes/${scene}.png`)" alt="" :style="l.sheet" /></div></div></div>
  </div>
</template>

<style scoped>
.scene { position: absolute; left: 50%; bottom: 0; width: 100%; min-width: 900px; aspect-ratio: 8 / 3; transform: translateX(-50%); overflow: hidden; }
.move { position: absolute; inset: 0; }
.box { position: absolute; overflow: hidden; }
.play { position: relative; width: 100%; overflow: hidden; }
img { position: absolute; max-width: none; image-rendering: pixelated; }
.resting .move, .resting .play { animation-play-state: paused !important; }
@media (prefers-reduced-motion: reduce) { .move, .play { animation: none !important; } }
</style>
