<script setup lang="ts">
// A small working model of a context thread: branch, branch again, bring it back.
import { computed, nextTick, ref } from "vue";

type Id = "main" | "phones" | "google";
const about: Record<Exclude<Id, "main">, { of: Id; name: string; ask: string; by: string; answer: string; recap: string }> = {
  phones: { of: "main", name: "Apple Pay on older phones", ask: "What happens on phones without Apple Pay?", by: "Finch", answer: "Hide the button. Safari can tell you before the page paints, so nothing jumps.", recap: "Hide the Apple Pay button on phones that don't support it." },
  google: { of: "phones", name: "And Google Pay?", ask: "Can we use that same check for Google Pay?", by: "Finch", answer: "Not quite. Its check is slower, so the answer comes after the page paints. Leave a gap the size of the button.", recap: "Google Pay answers later. Save space for its button." },
};
const title = (id: Id) => (id === "main" ? "Payment step" : about[id].name);
const at = ref<Id>("main");
const state = ref<Record<"phones" | "google", "none" | "open" | "back">>({ phones: "none", google: "none" });
const place = ref<HTMLElement>();
const move = async (id: Id) => { at.value = id; await nextTick(); place.value?.focus({ preventScroll: true }); };
const branch = (id: "phones" | "google") => { state.value[id] = "open"; void move(id); };
const again = () => { state.value = { phones: "none", google: "none" }; landed.value = {}; void move("main"); };

// A thread goes back to the one it came from, or past it if that one already came back.
const target = (k: "phones" | "google"): Id => (k === "google" && state.value.phones === "back" ? "main" : about[k].of);
const landed = ref<Partial<Record<Id, Id>>>({});
const bring = (k: "phones" | "google") => { const to = target(k); landed.value[k] = to; state.value[k] = "back"; void move(to); };
const returned = computed(() => (["phones", "google"] as const).filter((k) => state.value[k] === "back" && landed.value[k] === at.value));
const rows = computed(() => [{ id: "main" as Id, deep: 0 }, ...(["phones", "google"] as const).filter((k) => state.value[k] !== "none").map((k, i) => ({ id: k as Id, deep: i + 1 }))]);
const x = (d: number) => 13 + d * 18;
const y = (i: number) => 20 + i * 40;
const word = (id: Id) => (id === "main" ? "Main" : state.value[id] === "back" ? "Came back" : "Open");
const done = computed(() => state.value.phones === "back" && state.value.google !== "open");
</script>

<template>
  <div class="demo">
    <nav class="map" aria-label="Map of this conversation">
      <svg :width="60" :height="rows.length * 40" :viewBox="`0 0 60 ${rows.length * 40}`" aria-hidden="true">
        <path :d="`M${x(0)} ${y(0)}V${rows.length * 40 - 4}`" class="line" />
        <path v-for="(r, i) in rows.slice(1)" :key="r.id" :d="`M${x(i)} ${y(i)}C${x(i)} ${y(i + 1) - 4} ${x(i) + 4} ${y(i + 1)} ${x(i + 1)} ${y(i + 1)}`" class="line" :class="{ quiet: word(r.id) === 'Came back' }" />
        <circle v-for="(r, i) in rows" :key="r.id" :cx="x(r.deep)" :cy="y(i)" r="5.5" :class="{ here: at === r.id, quiet: word(r.id) === 'Came back' }" />
      </svg>
      <button v-for="(r, i) in rows" :key="r.id" type="button" :aria-current="at === r.id ? 'true' : undefined" :style="{ paddingLeft: x(r.deep) + 18 + 'px', top: i * 40 + 'px' }" @click="move(r.id)"><span>{{ title(r.id) }}</span><small>{{ word(r.id) }}</small></button>
    </nav>

    <div ref="place" class="talk" tabindex="-1" aria-live="polite">
      <p class="where">{{ at === "main" ? "The main conversation" : `Branched from ${about[at].by} in ${title(about[at].of)}. It knows everything said up to there.` }}</p>
      <template v-if="at === 'main'">
        <div class="say"><b>Pat</b><p>People should be able to pay with a saved card.</p></div>
        <div class="say"><b>Margo</b><p>Store the provider's token, never the card number.</p></div>
        <div class="say"><b>Finch</b><p>Give saved cards their own table. Apple Pay can share it.</p>
          <button v-if="state.phones === 'none'" type="button" class="go" @click="branch('phones')"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M5 4c2 0 1.500 7 4 7h4" /></svg>Wait, what about older phones?</button>
        </div>
      </template>
      <template v-else>
        <div class="say"><b>Pat</b><p>{{ about[at].ask }}</p></div>
        <div class="say"><b>{{ about[at].by }}</b><p>{{ about[at].answer }}</p>
          <button v-if="at === 'phones' && state.google === 'none' && state.phones === 'open'" type="button" class="go" @click="branch('google')"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M5 4c2 0 1.500 7 4 7h4" /></svg>And Google Pay?</button>
        </div>
      </template>
      <div v-for="k in returned" :key="k" class="back"><b>{{ about[k].name }} came back</b><p>{{ about[k].recap }}</p></div>
      <div v-if="at !== 'main' && state[at] === 'open'" class="acts"><button type="button" class="main" @click="bring(at)">Bring it back to {{ title(target(at)) }}</button></div>
      <div v-if="at === 'main' && done" class="acts"><span>The answer is here, and the detour isn't in the way.</span><button type="button" class="plain" @click="again">Start over</button></div>
    </div>
  </div>
</template>

<style scoped>
.demo { display: grid; grid-template-columns: minmax(0, 300px) minmax(0, 1fr); border: 1px solid var(--edge); border-radius: 14px; background: var(--panel); overflow: hidden; }
.map { position: relative; min-height: 132px; padding: 12px 8px; border-right: 1px solid var(--edge); }
.map svg { position: absolute; left: 8px; top: 12px; pointer-events: none; z-index: 1; }
.line { fill: none; stroke: var(--track); stroke-width: 3; stroke-linecap: round; }
.line.quiet { stroke: var(--branch); }
circle { fill: var(--panel); stroke: var(--track); stroke-width: 3; }
circle.quiet { fill: var(--branch); stroke: var(--branch); }
circle.here { fill: var(--ink); stroke: var(--track); }
.map button { display: flex; align-items: center; gap: 8px; width: 100%; height: 40px; padding-right: 10px; border-radius: 8px; text-align: left; font-size: 14px; color: var(--ink); cursor: pointer; }
.map button span { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.map button[aria-current] { background: var(--raised); font-weight: 600; }
small { font-size: 13px; font-weight: 400; color: var(--soft); }
.talk { min-height: 372px; padding: 20px 24px 22px; display: flex; flex-direction: column; gap: 14px; outline: none; }
.where { font-size: 14px; color: var(--soft); }
.say { padding-left: 18px; border-left: 3px solid var(--track); line-height: 1.5; }
b { font-weight: 600; }
.go { display: inline-flex; align-items: center; gap: 8px; margin-top: 9px; min-height: 40px; padding: 0 14px; border: 1px solid var(--branch); border-radius: 9px; background: var(--raised); color: var(--ink); font-weight: 500; text-align: left; cursor: pointer; }
.go svg { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; flex: none; }
.back { padding: 12px 15px; border: 1px solid var(--edge); border-radius: 10px; background: var(--well); line-height: 1.5; }
.acts { margin-top: auto; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; color: var(--soft); }
.main { min-height: 42px; padding: 0 17px; border-radius: 9px; background: var(--ink); color: var(--ground); font-weight: 600; text-align: left; cursor: pointer; }
.plain { min-height: 40px; padding: 0 8px; color: var(--track); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
@media (max-width: 760px) { .demo { grid-template-columns: minmax(0, 1fr); } .map { border-right: 0; border-bottom: 1px solid var(--edge); min-height: 0; } .talk { padding: 18px 16px 20px; min-height: 430px; } }
</style>
