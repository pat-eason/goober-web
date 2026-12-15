import "@fontsource-variable/figtree";
import "@fontsource-variable/jetbrains-mono";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import Home from "./components/Home.vue";
import Layout from "./components/Layout.vue";
import Shot from "./components/Shot.vue";
import "./style.css";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component("Home", Home);
    app.component("Shot", Shot);
  },
} satisfies Theme;
