<script setup lang="ts">
import ProjectContribution from "@/components/projects/ProjectContribution.vue";
import AppCard from "@/components/shared/AppCard.vue";
import AppSection from "@/components/shared/AppSection.vue";
import ContactForm from "@/components/shared/form/ContactForm.vue";

const contributionOpportunities = [
  {
    title: "Transformer un constat en règle",
    description:
      "Repérez les pratiques coûteuses et formalisez une recommandation étayée par des exemples.",
  },
  {
    title: "Évaluer leur impact",
    description:
      "Comparez différentes approches et documentez leurs effets pour valider les recommandations.",
  },
  {
    title: "Rendre les règles détectables",
    description:
      "Créez ou améliorez les détecteurs intégrés aux plugins Creedengo.",
  },
  {
    title: "Faciliter leur adoption",
    description:
      "Clarifiez les exemples et les conseils pour aider les équipes à appliquer chaque recommandation.",
  },
];
</script>

<template>
  <AppSection
    title="Des règles concrètes pour un numérique plus sobre"
    sub-title="Green Code Rules transforme les principes d'éco-conception logicielle en recommandations vérifiables. Le référentiel alimente les plugins Creedengo et progresse grâce aux retours de la communauté."
    container
  >
    <div class="stats-grid">
      <AppCard class="stat-card" align="center">
        <div class="stat-number">100+</div>
        <div class="stat-label">Règles référencées</div>
      </AppCard>
      <AppCard class="stat-card" align="center">
        <div class="stat-number">7</div>
        <div class="stat-label">Technologies couvertes</div>
      </AppCard>
      <AppCard class="stat-card" align="center">
        <div class="stat-number">6</div>
        <div class="stat-label">Domaines d'action</div>
      </AppCard>
    </div>
  </AppSection>

  <AppSection title="Six leviers pour alléger vos logiciels" container>
    <div class="categories-grid">
      <AppCard class="category-card" align="start">
        <div class="category-icon" aria-hidden="true">🗄️</div>
        <h3>Base de données et persistance</h3>
        <p>
          Évitez les accès superflus aux données et affinez leur stockage :
          requêtes N+1, indexation et usage des ORM.
        </p>
      </AppCard>

      <AppCard class="category-card" align="start">
        <div class="category-icon" aria-hidden="true">⚡</div>
        <h3>Performance et optimisation</h3>
        <p>
          Faites plus avec moins d'opérations : boucles, conditions et
          traitements de collections.
        </p>
      </AppCard>

      <AppCard class="category-card" align="start">
        <div class="category-icon" aria-hidden="true">💾</div>
        <h3>Gestion des ressources</h3>
        <p>
          Maîtrisez l'allocation et la libération de la mémoire, des fichiers et
          des ressources système.
        </p>
      </AppCard>

      <AppCard class="category-card" align="start">
        <div class="category-icon" aria-hidden="true">🎨</div>
        <h3>Frontend et UI/UX</h3>
        <p>
          Accélérez l'affichage en allégeant le DOM, le CSS, les images et les
          traitements dans le navigateur.
        </p>
      </AppCard>

      <AppCard class="category-card" align="start">
        <div class="category-icon" aria-hidden="true">📱</div>
        <h3>Mobile</h3>
        <p>
          Préservez la batterie en limitant les usages énergivores :
          localisation, écran et tâches en arrière-plan.
        </p>
      </AppCard>

      <AppCard class="category-card" align="start">
        <div class="category-icon" aria-hidden="true">🤖</div>
        <h3>Données et intelligence artificielle</h3>
        <p>
          Réduisez le coût des calculs liés aux données et aux modèles :
          tenseurs, vectorisation et inférence.
        </p>
      </AppCard>
    </div>
  </AppSection>

  <ProjectContribution
    title="Faites évoluer les pratiques"
    description="Faites passer une bonne pratique du terrain à l'outil : chaque contribution rend les recommandations plus fiables, détectables et faciles à appliquer."
    :opportunities="contributionOpportunities"
    :action="{ href: '#contact-green-code-rules' }"
  />

  <ContactForm
    title="Faisons avancer l'éco-conception de vos projets"
    section-id="contact-green-code-rules"
    :individual-options="[
      'Partager un cas d\'usage ou une règle',
      'Contribuer aux plugins Creedengo',
      'Intégrer les recommandations à mon projet',
    ]"
    :organization-options="[
      'Mobiliser une équipe pour contribuer',
      'Évaluer le référentiel dans notre organisation',
      'Échanger sur un partenariat',
    ]"
  />
</template>

<style scoped lang="scss">
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  gap: 1.25rem;
  width: 100%;
}

.stat-card {
  min-height: 10rem;
  border: 1px solid hsl(var(--surface-accent));
  box-shadow: var(--shadow-small);

  .stat-number {
    font-size: clamp(2.5rem, 5vw, 3.25rem);
    font-weight: 900;
    line-height: 1;
    color: hsl(var(--text-primary));
  }

  .stat-label {
    font-size: 1rem;
    font-weight: 600;
    color: hsl(var(--text-accent));
  }
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1.25rem;
  width: 100%;
}

.category-card {
  height: 100%;
  border: 1px solid hsl(var(--surface-accent));
  box-shadow: var(--shadow-small);
  text-align: left;

  .category-icon {
    display: grid;
    place-items: center;
    width: 3.25rem;
    height: 3.25rem;
    border-radius: 1rem;
    background: hsl(var(--primary-500) / 0.12);
    font-size: 1.75rem;
  }

  h3 {
    font-size: 1.125rem;
    font-weight: 800;
    line-height: 1.35;
  }

  p {
    color: hsl(var(--text-accent));
    line-height: 1.6;
  }
}
</style>
