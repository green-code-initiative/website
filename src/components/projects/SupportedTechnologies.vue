<script setup lang="ts">
import AppButton from "@/components/shared/AppButton.vue";
import AppCard from "@/components/shared/AppCard.vue";

defineProps<{
  technologies: {
    name: string;
    description?: string;
    href?: string;
    icon?: string;
  }[];
}>();
</script>

<template>
  <div class="technologies-grid">
    <AppCard
      v-for="technology in technologies"
      :key="technology.name"
      class="technology-card"
      :class="{ 'technology-card--compact': !technology.description }"
      align="start"
    >
      <span v-if="technology.icon" class="technology-icon" aria-hidden="true">
        {{ technology.icon }}
      </span>
      <div class="technology-card-content">
        <h3>{{ technology.name }}</h3>
        <p v-if="technology.description">{{ technology.description }}</p>
      </div>
      <AppButton
        v-if="technology.href"
        text="Dépôt"
        variant="secondary"
        :link="technology.href"
        type="external_link"
      />
    </AppCard>
  </div>
</template>

<style scoped lang="scss">
.technologies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1.25rem;
  width: 100%;
}

.technology-card {
  height: 100%;

  &.technology-card--compact {
    flex-direction: row;
    align-items: center;
    gap: 0.75rem;

    :deep(a) {
      flex-shrink: 0;
      white-space: nowrap;
    }
  }

  .technology-icon {
    display: grid;
    flex: 0 0 3rem;
    place-items: center;
    width: 3rem;
    height: 3rem;
    border-radius: 0.875rem;
    background: hsl(var(--primary-500) / 0.12);
    color: hsl(var(--text-primary));
    font-size: 0.8rem;
    font-weight: 900;
  }

  .technology-card-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    flex: 1;
    min-width: 0;
  }

  h3 {
    font-size: 1.25rem;
    font-weight: 800;
    line-height: 1.35;
    color: hsl(var(--text-neutral));
  }

  p {
    color: hsl(var(--text-accent));
    line-height: 1.65;
  }
}
</style>
