<script setup lang="ts">
import CreedengoFeatureCards from "@/components/projects/CreedengoFeatureCards.vue";
import ProjectContribution from "@/components/projects/ProjectContribution.vue";
import SupportedTechnologies from "@/components/projects/SupportedTechnologies.vue";
import AppSection from "@/components/shared/AppSection.vue";
import ContactForm from "@/components/shared/form/ContactForm.vue";

const technologies = [
  { name: "Java", icon: "J", repositoryName: "creedengo-java" },
  { name: "JS / TS", icon: "JS", repositoryName: "creedengo-javascript" },
  { name: "PHP", icon: "PHP", repositoryName: "creedengo-php" },
  { name: "Python", icon: "Py", repositoryName: "creedengo-python" },
  { name: "C#", icon: "C#", repositoryName: "creedengo-csharp" },
  { name: "Android", icon: "A", repositoryName: "ecoCode-android" },
  { name: "iOS", icon: "iOS", repositoryName: "creedengo-ios" },
].map(({ name, icon, repositoryName }) => ({
  name,
  icon,
  href: `https://github.com/green-code-initiative/${repositoryName}`,
}));

const contributionOpportunities = [
  {
    title: "Proposer une règle",
    description:
      "Repérez une structure de code gourmande en ressources et proposez une alternative.",
  },
  {
    title: "Valider une règle",
    description:
      "Comparez le code initial et sa version corrigée pour vérifier les gains.",
  },
  {
    title: "Développer un détecteur",
    description:
      "Implémentez une règle dans le plugin SonarQube de votre langage.",
  },
];
</script>

<template>
  <AppSection container>
    <CreedengoFeatureCards />
  </AppSection>

  <AppSection
    title="Technologies supportées"
    sub-title="Creedengo s'adapte à vos technologies préférées avec 7 langages supportés :"
    container
  >
    <SupportedTechnologies :technologies="technologies" />
  </AppSection>

  <ProjectContribution
    description="Aidez-nous à transformer de bonnes pratiques d'éco-conception en règles que les équipes peuvent appliquer à leur code."
    :opportunities="contributionOpportunities"
    :action="{ href: '#contact-creedengo' }"
  />

  <ContactForm
    title="Une question sur Creedengo ?"
    section-id="contact-creedengo"
    :individual-options="[
      'Je souhaite contribuer à Creedengo',
      'Je souhaite des informations sur Creedengo',
    ]"
    :organization-options="[
      'Je souhaite développer des règles pour mon organisation',
      'Je souhaite contribuer à Creedengo (mise à contribution de collaborateurs)',
      'Je souhaite soutenir Creedengo financièrement',
      'Je souhaite des informations sur Creedengo',
    ]"
  />
</template>
