<script setup lang="ts">
import { withBase } from "vitepress";
import { onMounted, ref } from "vue";
import LookPicker from "./LookPicker.vue";
import Pal from "./Pal.vue";
import PalPicker from "./PalPicker.vue";
import PixelScene from "./PixelScene.vue";
import Shot from "./Shot.vue";
import ThreadDemo from "./ThreadDemo.vue";

const repo = "https://github.com/pat-eason/goober";
// The scene follows the visitor's clock, as the app's does. The server draws evening.
const scene = ref("coast-evening");
onMounted(() => {
  const h = new Date().getHours();
  scene.value = `coast-${h < 5 || h >= 21 ? "night" : h < 12 ? "morning" : h < 17 ? "afternoon" : "evening"}`;
});
const questions = [
  ["Can I use it now?", "Not yet. It's early: the groundwork is tested, and planning with agents is being built now. Watch the repository on GitHub and you'll see the first build land."],
  ["Is it free?", "Yes, and open source under the Apache 2.0 licence. You pay your model provider for what chat agents use, and Goober asks you to choose spending limits before it sends anything."],
  ["What do I need?", "A Mac with Apple silicon. An API key from Anthropic, OpenAI or Fireworks for chat agents. Claude Code, with your own sign-in, for building."],
  ["Does my code leave my Mac?", "Goober has no server and sends no usage data. What you write in a chat, and what an agent reads to answer it, goes to the model provider you picked. Claude Code works the way it always does."],
  ["Is a project's workspace a sandbox?", "No. It's a separate copy of the files on its own git branch, so work doesn't collide. A program running there can still reach your other files."],
  ["What about Codex, opencode, pi, Windows or Linux?", "Not in version one. Other coding tools come next, and the engine is written so that other systems stay possible."],
  ["Why is it called Goober?", "A goober is a peanut. That's the peanut, in the conductor's cap. It's a working title, so the name could still change."],
];
</script>

<template>
  <div class="home">
    <main>
    <div class="hero">
      <div class="sky"><PixelScene :scene="scene" /></div>
      <div class="card">
        <Pal :size="96" class="driver" />
        <h1>Follow the side question. Keep your place.</h1>
        <p>Goober is a free, open-source Mac app for working with AI agents. Talk an idea through with a few of them, branch off when a question comes up, then hand the plan to Claude Code and watch it get built.</p>
        <div class="acts"><a class="main" :href="repo">Follow it on GitHub</a><a class="plain" :href="withBase('/docs/')">Read the docs</a></div>
        <p class="status">It's being built in the open. There's nothing to download yet.</p>
      </div>
    </div>

    <div class="line">
      <section>
        <h2>Every good conversation has a detour</h2>
        <p class="lead">You're planning a feature when someone asks about older phones. In most chats, that question takes over. In Goober you branch from that message, sort it out, and bring back only the answer. Try it:</p>
        <ClientOnly><ThreadDemo /><template #fallback><div class="hold" /></template></ClientOnly>
      </section>

      <section>
        <h2>Talk it over with more than one agent</h2>
        <p class="lead">Give each agent a name, a model and a personality. They share one conversation, so Finch can disagree with Margo and you can settle it. Mention one to ask it directly.</p>
        <Shot name="talk" alt="A session where Pat, Margo and Finch plan a payment step. A side thread about Apple Pay has come back as a short recap." />
      </section>

      <section>
        <h2>Hand over a plan, not a transcript</h2>
        <p class="lead">While you plan, agents suggest the tasks it all comes down to, and you pick the ones that count. Before a build you check that list, then see word for word what your own Claude Code will get. It works in a real terminal, and you can step in whenever you like.</p>
        <Shot name="build" alt="Claude Code running in a terminal next to the eight tasks it was asked for, asking to run a database migration" />
      </section>

      <section>
        <h2>Nothing trips over anything else</h2>
        <p class="lead">Every project gets its own copy of the code on its own git branch. Run three at once and your checkout stays exactly as you left it. When you're finished with one, its folder goes to the Trash, where you can still get it back.</p>
        <svg class="branches" viewBox="0 0 900 190" role="img" aria-label="Three project branches leaving main, each in its own folder">
          <path d="M10 28H890" class="q" /><path d="M430 28C490 28 480 78 530 78H535" /><path d="M260 28C330 28 310 124 380 124H535" /><path d="M110 28C180 28 160 170 230 170H535" />
          <g class="dots"><circle cx="110" cy="28" r="7" /><circle cx="260" cy="28" r="7" /><circle cx="430" cy="28" r="7" /></g>
          <text x="10" y="14">main, yours</text><text x="552" y="84">goober/gift-cards</text><text x="552" y="130">goober/faster-search</text><text x="552" y="176">goober/checkout-redesign</text>
        </svg>
      </section>

      <section>
        <h2>See what needs you, and only that</h2>
        <p class="lead">Mission Control draws every session as a line. Amber means one thing: somebody is waiting for you. When there's no amber, go and have lunch.</p>
        <Shot name="mission-control" alt="Mission Control with three sessions waiting on an answer, four running, and a short list of parked threads" />
      </section>

      <section>
        <h2>Read the work before you trust it</h2>
        <p class="lead">Browse the files, read the diff, and leave a comment on any line. Send your comments back to Claude Code, or ask a chat agent what it thinks in a thread of its own.</p>
        <Shot name="review" alt="A code diff with two comments on it, and a panel for choosing who to send them to" />
      </section>

      <section class="split">
        <div>
          <h2>Or just ask</h2>
          <p class="lead">Press <kbd>⌘</kbd> <kbd>J</kbd> anywhere. Goober finds things, answers sessions with you and sets up new work. It shows you exactly what it's about to send or create, and waits for your click.</p>
          <p class="lead">It can also be a cat.</p>
          <PalPicker />
        </div>
        <Shot name="assistant" alt="The assistant offering two answers to a question about rate limits, with a message ready to edit and send" />
      </section>

      <section>
        <h2>Make it yours</h2>
        <p class="lead">Change the colours, both fonts, the sizes, and which side everything sits on. These are the real palettes. Pick one and this page changes too.</p>
        <LookPicker />
      </section>

      <section>
        <h2>It stays on your Mac</h2>
        <dl class="facts">
          <div><dt>No account, no server</dt><dd>Sessions, comments and costs are files on your Mac. Goober sends no usage data.</dd></div>
          <div><dt>Keys stay in the Keychain</dt><dd>Goober can use a key but can't show it to you again, and neither can an agent.</dd></div>
          <div><dt>You set the limits</dt><dd>Choose when it asks before spending and when it stops for the day. Nothing is sent until you've chosen.</dd></div>
          <div><dt>Text never runs itself</dt><dd>Nothing an agent, a file or a web page says becomes a command unless you approve it.</dd></div>
          <div><dt>Your tools stay yours</dt><dd>Goober starts Claude Code. It never reads its sign-in or changes its settings.</dd></div>
          <div><dt>Built to be left open</dt><dd>A Rust engine keeps hundreds of terminals going, and keeps them when the window closes.</dd></div>
        </dl>
        <p class="more"><a :href="withBase('/docs/reference/safety')">Read how it's kept safe, and what it can't protect you from</a></p>
      </section>

      <section>
        <h2>Fair questions</h2>
        <div class="faq"><details v-for="[q, a] in questions" :key="q"><summary>{{ q }}</summary><p>{{ a }}</p></details></div>
      </section>
    </div>

    </main>

    <footer class="end">
      <div class="night"><PixelScene scene="lake-night" /></div>
      <div class="bye">
        <h2>Come along for the build</h2>
        <p>Goober is made in public, one small piece at a time. Watch the repository, read what's coming, or say what would make you switch.</p>
        <div class="acts"><a class="main" :href="repo">Follow it on GitHub</a><a class="plain" :href="withBase('/docs/reference/coming')">See what's coming</a></div>
      </div>
      <div class="small"><p>Free and open source, under the Apache 2.0 licence. Goober isn't made or endorsed by Anthropic. Claude and Claude Code are their trademarks.</p><nav aria-label="Footer"><a :href="withBase('/docs/')">Docs</a><a :href="withBase('/docs/reference/safety')">Privacy and safety</a><a :href="repo">GitHub</a><a :href="`${repo}/issues`">Report a problem</a></nav></div>
    </footer>
  </div>
</template>

<style scoped>
.home { --wide: 1040px; color: var(--ink); overflow: clip; font-size: 17px; line-height: 1.6; }
h1, h2 { font-weight: 650; letter-spacing: -0.02em; text-wrap: balance; }
a { text-underline-offset: 3px; }

.hero { position: relative; padding-top: clamp(225px, 31vw, 530px); }
.sky { position: absolute; inset: 0 0 auto; height: clamp(310px, 37.5vw, 640px); overflow: hidden; background: #f3a27c; }
.card { position: relative; box-sizing: border-box; width: min(760px, calc(100% - 32px)); margin: 0 auto; padding: 34px 40px 30px; border: 1px solid var(--edge); border-radius: 18px; background: var(--ground); }
.driver { position: absolute; left: 34px; top: -90px; }
h1 { font-size: clamp(34px, 5.4vw, 56px); line-height: 1.04; }
.card p { margin-top: 16px; font-size: 18px; color: var(--soft); text-wrap: pretty; }
.card .status { margin-top: 16px; font-size: 15px; }
.acts { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 20px; margin-top: 24px; }
.main { display: inline-flex; align-items: center; min-height: 50px; padding: 0 24px; border-radius: 11px; background: var(--ink); color: var(--ground); font-weight: 650; text-decoration: none; }
.plain { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; color: var(--ink); text-decoration: underline; text-decoration-color: var(--branch); }

/* one track runs the length of the page, with a stop at each section */
.line { position: relative; width: min(var(--wide), calc(100% - 40px)); margin: 0 auto; padding: 0 0 40px 64px; box-sizing: border-box; }
.line::before { content: ""; position: absolute; left: 14px; top: 0; bottom: 0; width: 4px; background: var(--track); }
section { position: relative; padding-top: 108px; }
section::before { content: ""; position: absolute; left: -58px; top: 117px; box-sizing: content-box; width: 12px; height: 12px; border-radius: 50%; background: var(--ground); border: 4px solid var(--track); box-shadow: 0 0 0 6px var(--ground); }
h2 { font-size: clamp(27px, 3.6vw, 38px); line-height: 1.14; }
.lead { max-width: 66ch; margin-top: 12px; color: var(--soft); text-wrap: pretty; }
.lead + :not(.lead) { margin-top: 26px; }
.hold { height: 374px; border: 1px solid var(--edge); border-radius: 14px; background: var(--panel); }
kbd { display: inline-block; min-width: 24px; padding: 0 6px 1px; border: 1px solid var(--branch); border-bottom-width: 3px; border-radius: 6px; background: var(--panel); color: var(--ink); font: 500 14px/1.5 var(--vp-font-family-mono); text-align: center; }
.branches { width: 100%; height: auto; }
.branches path { fill: none; stroke: var(--track); stroke-width: 5; stroke-linecap: round; }
.branches .q { stroke: var(--branch); stroke-width: 4; }
.branches circle { fill: var(--ground); stroke: var(--track); stroke-width: 4; }
.branches text { fill: var(--ink); font: 500 17px var(--vp-font-family-mono); }
.split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 420px); gap: 20px 44px; align-items: center; }
.split .shot { margin: 0; }
.facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(270px, 100%), 1fr)); gap: 28px 40px; margin-top: 28px; }
dt { font-weight: 600; }
dd { margin: 4px 0 0; font-size: 16px; color: var(--soft); text-wrap: pretty; }
.more { margin-top: 30px; }
.more a { color: var(--track); text-decoration: underline; }
.faq { margin-top: 20px; border-top: 1px solid var(--edge); max-width: 760px; }
details { border-bottom: 1px solid var(--edge); }
summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 60px; font-weight: 600; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary::after { content: ""; flex: none; width: 9px; height: 9px; margin-right: 6px; border: solid var(--soft); border-width: 0 2px 2px 0; transform: rotate(45deg); }
details[open] summary::after { transform: rotate(-135deg); }
details p { padding: 0 32px 20px 0; color: var(--soft); text-wrap: pretty; }

.end { position: relative; margin-top: 90px; }
.night { position: relative; height: clamp(280px, 37.5vw, 560px); overflow: hidden; background: #131b45; }
.bye { position: relative; box-sizing: border-box; width: min(680px, calc(100% - 32px)); margin: -120px auto 0; padding: 34px 38px 32px; border: 1px solid var(--edge); border-radius: 18px; background: var(--ground); }
.bye p { margin-top: 12px; color: var(--soft); text-wrap: pretty; }
.small { box-sizing: border-box; width: min(var(--wide), calc(100% - 40px)); margin: 56px auto 0; padding: 22px 0 40px; border-top: 1px solid var(--edge); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px 40px; font-size: 14px; color: var(--soft); }
.small p { max-width: 62ch; }
.small nav { display: flex; flex-wrap: wrap; gap: 8px 20px; }
.small nav a { color: var(--ink); text-decoration: underline; text-decoration-color: var(--branch); }

@media (max-width: 860px) { .split { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 640px) {
  .home { font-size: 16px; }
  .card { padding: 26px 22px 24px; } .driver { left: 16px; }
  .line { width: 100%; padding: 0 16px 30px 40px; } .line::before { left: 13px; }
  section { padding-top: 78px; } section::before { left: -35px; top: 84px; }
  .bye { padding: 26px 22px; }
  .branches text { font-size: 23px; }
}
</style>
