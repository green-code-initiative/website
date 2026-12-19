<script setup lang="ts">
import { projectList } from "@/assets/data/projects";
import ProjectList from "@/components/projects/ProjectList.vue";
import AppHero from "@/components/shared/AppHero.vue";
import { useHead } from "@unhead/vue";
import { ref } from "vue";

useHead({
  title: "Nos Projets - Green Code Initiative",
  meta: [
    {
      name: "description",
      content:
        "Découvrez les projets du collectif Green Code Initiative pour réduire l'empreinte environnementale du logiciel",
    },
  ],
});

const selectedType = ref("all");
const selectedStatus = ref("all");
</script>

<template>
  <AppHero title="Nos Projets" />
  <main class="container">
    <div class="filters">
      <label for="type-filter">
        Type de projet :
        <select id="type-filter" v-model="selectedType">
          <option value="all">Tous les types</option>
          <option value="Outil d'analyse">Outil d'analyse</option>
          <option value="Outil de mesure">Outil de mesure</option>
          <option value="Documentation">Documentation</option>
          <option value="Tableau de bord">Tableau de bord</option>
        </select>
      </label>

      <label for="status-filter">
        Statut :
        <select id="status-filter" v-model="selectedStatus">
          <option value="all">Tous les statuts</option>
          <option value="published">Publié</option>
          <option value="draft">Brouillon</option>
        </select>
      </label>
    </div>

    <ProjectList
      :projects="projectList"
      :selected-type="selectedType"
      :selected-status="selectedStatus"
    />
  </main>
</template>

<style scoped lang="scss">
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

.filters {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  padding: 1rem 0;
  margin-top: 1rem;

  label {
    font-weight: 600;
  }

  select {
    padding: 0.5rem;
    border: 1px solid hsl(var(--neutral-300));
    border-radius: var(--radius);
    background: hsl(var(--card));
    color: hsl(var(--text-neutral));
    cursor: pointer;

    &:focus {
      outline: 2px solid hsl(var(--text-secondary));
      outline-offset: 1px;
    }
  }
}
</style>
