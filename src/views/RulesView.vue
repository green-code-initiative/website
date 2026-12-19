<script lang="ts" setup>
import RuleContent from "@/components/rules/RuleContent.vue";
import RuleSeverity from "@/components/rules/RuleSeverity.vue";
import RulesList from "@/components/rules/RulesList.vue";
import AppBadge from "@/components/shared/AppBadge.vue";
import { useFetchJson } from "@/composables/fetch";
import { useHead } from "@unhead/vue";
import { computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const { data } = useFetchJson<RuleList>(import.meta.env.VITE_RULES_URL);

const ruleData = computed(() =>
  route.hash.startsWith("#id:") && data.value
    ? data.value?.items.find(
        (item) => item.id === route.hash.replace("#id:", ""),
      )
    : null,
);

// if the rule applies to a single language, show it as a badge next to the title
const ruleTechBadge = computed(() => {
  if (!ruleData.value || !data.value) return null;

  const langs = Object.keys(ruleData.value.languages);
  return langs.length === 1 ? data.value.meta.languages[langs[0]] : null;
});

// do not expose this page during alpha testing
useHead({ meta: [{ name: "robots", content: "noindex" }] });
</script>

<template>
  <div class="hero">
    <div class="container">
      <template v-if="ruleData">
        <h1>{{ ruleData.name }}</h1>
        <div class="metadata">
          <h2>{{ ruleData.id }}</h2>
          <RuleSeverity :severity="ruleData.severity" />
          <AppBadge v-if="ruleTechBadge" :text="ruleTechBadge" />
        </div>
      </template>
      <h1 v-else>Our rule repository</h1>
    </div>
  </div>
  <div class="container">
    <RulesList v-if="data && !ruleData" :list="data" />
    <RuleContent
      v-else-if="data && ruleData && data.meta.contentUrlTemplate"
      :rule="ruleData"
      :languages="data.meta.languages"
      :content-url-template="data.meta.contentUrlTemplate"
    />
    <div v-else class="skeleton-list" role="status" aria-label="Loading">
      <div v-for="n in 4" :key="n" class="skeleton" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.hero {
  padding: 3rem 0.5rem;
  background-color: hsl(var(--accent));
  box-shadow: var(--shadow-border-small);

  h1 {
    font-weight: 900;
  }

  h2 {
    font-weight: 700;
    color: hsl(var(--text-accent));
  }

  .container {
    display: flex;
    gap: 1rem;

    .metadata {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 1rem;
    }
  }

  @media (min-width: 1144px) {
    padding: 4rem 2rem;
  }
}

.container {
  display: flex;
  flex-direction: column;
  margin: 0 1rem;
  max-width: 1080px;
  gap: 1.5rem;

  @media (min-width: 1112px) {
    margin: 0 auto;
  }
}

.skeleton-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-height: 100vh;
  margin-top: 2rem;
}

.skeleton {
  height: 5rem;
  border-radius: 0.5rem;
  background: hsl(var(--surface));
  box-shadow: var(--shadow-border-small);
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  50% {
    opacity: 0.5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton {
    animation: none;
  }
}
</style>
