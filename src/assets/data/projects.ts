import CreedengoLogo from "@/assets/img/projects/creedengo.svg?component";
import EcoSonarLogo from "@/assets/img/projects/ecosonar.svg?component";
import GreenCodeRulesLogo from "@/assets/img/projects/green-code-rules.svg?component";
import GreenCodeQLLogo from "@/assets/img/projects/green-code-ql.svg?component";
import EnergyTracerLogo from "@/assets/icons/circuit_board.svg?component";

export const projects = {
  creedengo: {
    path: "/projets/creedengo",
    name: "Creedengo",
    subTitle: "Anciennement ecoCode",
    description:
      "Collection de plugins SonarQube pour identifier les problèmes d'éco-conception dans votre code source",
    githubLink:
      "https://github.com/orgs/green-code-initiative/repositories?q=creedengo",
    logoComponent: CreedengoLogo,
    type: "Outil d'analyse",
    status: "published",
    featured: true,
    hero: {
      variant: "neutral",
      secondButton: undefined,
    },
  },
  ecosonar: {
    path: "/projets/ecosonar",
    name: "EcoSonar",
    subTitle: undefined,
    description:
      "Outil d'audit éco-conception combinant analyse statique et dynamique pour réduire l'impact environnemental des applications web",
    githubLink: "https://github.com/green-code-initiative/EcoSonar",
    logoComponent: EcoSonarLogo,
    type: "Outil d'analyse",
    status: "published",
    featured: true,
    hero: {
      variant: "primary",
      secondButton: undefined,
    },
  },
  creedengoDashboard: {
    path: "/projets/creedengo-dashboard",
    name: "Creedengo Dashboard",
    subTitle: "Anciennement Greensight, développé par Capgemini",
    description:
      "Tableau de bord de visualisation des métriques d'éco-conception pour prioriser les améliorations et prévenir les régressions",
    githubLink: "https://github.com/green-code-initiative/creedengo-dashboard",
    logoComponent: CreedengoLogo,
    type: "Tableau de bord",
    status: "draft",
    featured: false,
    hero: {
      variant: "neutral",
      secondButton: {
        text: "Voir le design system",
        link: "https://green-code-initiative.github.io/creedengo-dashboard/",
        type: "external_link",
        variant: "black",
      },
    },
  },
  greenCodeRules: {
    path: "/projets/green-code-rules",
    name: "Green Code Rules",
    subTitle: undefined,
    description:
      "Référentiel de bonnes pratiques d'éco-conception logicielle correspondant aux règles des plugins Creedengo",
    githubLink:
      "https://github.com/green-code-initiative/creedengo-rules-specifications",
    logoComponent: GreenCodeRulesLogo,
    type: "Documentation",
    status: "published",
    featured: true,
    hero: {
      variant: "secondary",
      secondButton: {
        text: "Explorer les règles",
        link: "/rules",
        variant: "black",
      },
    },
  },
  greenCodeQL: {
    path: "/projets/green-codeql",
    name: "Green CodeQL",
    subTitle: undefined,
    description:
      "Collection de packs de requêtes CodeQL pour identifier les problèmes d'éco-conception directement dans vos dépôts GitHub",
    githubLink: "https://github.com/green-code-initiative/green-codeql-queries",
    logoComponent: GreenCodeQLLogo,
    type: "Outil d'analyse",
    status: "draft",
    featured: false,
    hero: {
      variant: "primary",
      secondButton: undefined,
    },
  },
  energyTracer: {
    path: "/projets/energy-tracer",
    name: "EnergyTracer",
    subTitle: undefined,
    description:
      "Mesure et compare la consommation énergétique de variantes de code pour objectiver l'impact des choix d'implémentation",
    githubLink: "https://github.com/green-code-initiative/EnergyTracer",
    logoComponent: EnergyTracerLogo,
    type: "Outil de mesure",
    status: "published",
    featured: false,
    hero: {
      variant: "secondary",
      secondButton: undefined,
    },
  },
} as const;

export const projectList = Object.values(projects);
