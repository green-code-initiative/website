<script setup lang="ts">
import { projectList } from "@/assets/data/projects";
import ProjectCard from "@/components/projects/ProjectCard.vue";
import AppButton from "@/components/shared/AppButton.vue";
import AppSection from "@/components/shared/AppSection.vue";

const featuredProjects = projectList.filter((project) => project.featured);
</script>

<template>
  <AppSection title="Nos projets phares" container>
    <div class="section-content">
      <div class="projects-grid">
        <ProjectCard
          v-for="project in featuredProjects"
          :key="project.path"
          :project="project"
        />
      </div>
      <AppButton
        variant="neutral"
        link="/projets"
        text="Je découvre tous les projets"
      />
    </div>
  </AppSection>
</template>

<style lang="scss" scoped>
.section-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  width: 100%;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  width: 100%;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
}
</style>
