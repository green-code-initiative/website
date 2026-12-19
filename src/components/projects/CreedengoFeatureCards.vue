<script setup lang="ts">
import Building2Icon from "@/assets/icons/building_2.svg";
import HandHeartIcon from "@/assets/icons/hand_heart.svg";
import LeafIcon from "@/assets/icons/leaf.svg";
import MicroscopeIcon from "@/assets/icons/microscope.svg";
import UsersIcon from "@/assets/icons/users.svg";
import ViewIcon from "@/assets/icons/view.svg";
import CreedengoScreenshot from "@/assets/img/screenshot.webp";
import AppCard from "@/components/shared/AppCard.vue";
</script>

<template>
  <div class="feature-grid">
    <AppCard class="large">
      <div class="title-container">
        <ViewIcon />
        <p class="title">
          Il identifie les <span class="underlined">défauts</span> de votre code
          source
        </p>
      </div>
      <p class="description">
        Une collection de plugins pour
        <strong>SonarQube</strong> afin d'analyser votre base de code.
      </p>
      <img
        :src="CreedengoScreenshot"
        alt="Capture d'écran de Creedengo dans SonarQube"
        width="871"
        height="200"
      />
    </AppCard>

    <AppCard variant="primary" padding="comfortable">
      <LeafIcon />
      <p class="title">
        Il vous aide à limiter l'<strong>impact écologique</strong> de vos
        programmes
      </p>
    </AppCard>

    <AppCard padding="comfortable">
      <HandHeartIcon />
      <p class="title">Il est open-source et<br />complètement gratuit</p>
    </AppCard>

    <AppCard variant="secondary">
      <div class="title-container">
        <UsersIcon />
        <p class="title">Il tire sa force du collectif</p>
      </div>

      <div class="network">
        <div class="node" style="top: -0.2rem; left: -1.7rem">
          <div class="icon"><Building2Icon /></div>
          <p>Entreprises</p>
        </div>
        <div class="node" style="top: 1.8rem; right: -2.6rem">
          <div class="icon"><MicroscopeIcon /></div>
          <p>Laboratoires</p>
        </div>
        <div class="node" style="bottom: -1.4rem; left: 0.8rem">
          <div class="icon"><UsersIcon /></div>
          <p>Individuels</p>
        </div>
      </div>
    </AppCard>
  </div>
</template>

<style lang="scss" scoped>
.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  width: 100%;

  .title-container {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .underlined {
    text-decoration: underline;
    text-decoration-color: red;
    text-decoration-thickness: 2px;
    text-underline-offset: 2px;
    text-decoration-style: wavy;
  }

  img {
    margin-bottom: -50px;
  }

  .title {
    font-size: 1.25rem;
    font-weight: 700;
  }

  .description {
    font-size: 1.1rem;
    font-weight: 600;
    color: hsl(var(--text-accent));
  }

  svg {
    width: 96px;
    height: 96px;
  }

  .title-container svg {
    width: 28px;
    height: 28px;
  }

  .network {
    position: relative;
    align-self: center;
    width: 160px;
    height: 160px;
    border-radius: 50%;
    margin: 1rem;
    border: 6px solid white;
    filter: drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25));

    .node {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: absolute;
      color: hsl(var(--neutral-900));

      .icon {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        margin-bottom: -14px;
        background: white;

        svg {
          width: 24px;
          height: 24px;
          margin-bottom: 10px;
        }
      }

      p {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 2px 8px;
        background-color: hsl(var(--neutral-100));
        box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
        border-radius: 2rem;
        font-size: 14px;
      }
    }
  }

  @media (min-width: 768px) {
    .large {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 767px) {
    grid-template-columns: 1fr;

    .large {
      grid-column: auto;
    }
  }
}
</style>
