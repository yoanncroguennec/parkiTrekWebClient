import { EquipmentTabValue } from '../../types/equipment.types';

export const EQUIPMENT_CONFIG = {
  starter: {
    phase: 'Phase 01 / Point de départ',
    title: 'Le kit de',
    titleAccent: 'départ.',
    description:
      'Le nécessaire pour commencer à produire tes premières images sans investir immédiatement dans un studio audiovisuel complet.',
    budgetLabel: 'Budget indicatif du kit de départ',
    budgetDescription:
      'Estimation des équipements présentés. Commencer par le smartphone et compléter ensuite avec la caméra sportive.',
    reasonEyebrow: 'Our vision / Why this equipment',
    reasonTitle: ['Pas besoin', 'de tout acheter', "aujourd'hui."],
    reasonDescription:
      "Parki Trek est un projet qui se construit dans le temps. Le premier objectif est de pouvoir filmer régulièrement, de créer une identité visuelle et de constituer une bibliothèque de séquences documentaires. Le smartphone permet de produire des images polyvalentes. La caméra sportive apporte l'immersion des treks. Le trépied permet de réaliser des plans fixes pour documenter les gestes et les mouvements sans les lisser artificiellement.",
  },

  evolution: {
    phase: 'Phase 02 / Production de reportages',
    title: "L'équipement",
    titleAccent: 'évolutif.',
    description:
      "Quand le projet grandira, ces équipements permettront d'améliorer la qualité de réalisation, les possibilités de cadrage et le confort de production.",
    budgetLabel: 'Budget indicatif des évolutions',
    budgetDescription:
      "Budget additionnel théorique pour l'ensemble des équipements évolutifs présentés. Le smartphone haut de gamme est une option, pas une nécessité. Il ne faut pas l'acheter avant d'avoir identifié un besoin concret.",
    reasonEyebrow: 'Parki Trek / Documentary identity',
    reasonTitle: ['Montrer', 'le monde.', 'Montrer', 'la réalité.'],
    reasonDescription:
      "Le projet audiovisuel Parki Trek repose sur deux dimensions complémentaires : l'aventure en extérieur et le témoignage personnel. Les paysages, les vues subjectives et les plans de marche racontent le trek. Les plans fixes, les gros plans et les séquences de gestes quotidiens permettent de documenter Parkinson avec authenticité.",
  },
} satisfies Record<
  EquipmentTabValue,
  {
    phase: string;
    title: string;
    titleAccent: string;
    description: string;
    budgetLabel: string;
    budgetDescription: string;
    reasonEyebrow: string;
    reasonTitle: string[];
    reasonDescription: string;
  }
>;
