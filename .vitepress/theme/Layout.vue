<script setup>
import DefaultTheme, { VPLink } from 'vitepress/theme';
import { computed, onMounted, ref } from 'vue';
import { useData, useRoute } from 'vitepress';

const { site } = useData();
const route = useRoute();

// A solution page is generated from a source file, so "edit this page" has nothing to point at.
const sourcePrefix = `${site.value.base}source/`;
const isSourcePage = computed(() => route.path.startsWith(sourcePrefix));
const sections = computed(() => site.value.themeConfig.nav ?? []);

// `navigator` does not exist while pages are rendered at build time.
const isMac = ref(false);
onMounted(() => {
  isMac.value = /Mac|iPhone|iPad/i.test(navigator.userAgent);
});
</script>

<template>
  <div :class="{ 'source-page': isSourcePage }">
    <DefaultTheme.Layout>
      <template #not-found>
        <section class="not-found">
          <p class="code">404</p>
          <h1 class="title">This page doesn't exist</h1>
          <p class="lead">The link may be outdated or the page may have moved. Try one of these:</p>
          <ul class="links">
            <li v-for="section in sections" :key="section.link">
              <VPLink :href="section.link">{{ section.text }}</VPLink>
            </li>
          </ul>
          <p class="hint">
            Or press <kbd>{{ isMac ? '⌘' : 'Ctrl' }}</kbd> <kbd>K</kbd> to search.
          </p>
        </section>
      </template>
    </DefaultTheme.Layout>
  </div>
</template>
