// Prix Marine Corail en F CFP TTC.
// - nombre entier : prix ferme.
// - null : prix non renseigné (affiche « Prix sur demande »).
// - { "from": <nombre> } : prix indicatif (affiche « À partir de X F CFP TTC »),
//   pour les modèles fabriqués/livrés à la commande dont le tarif dépend de la
//   motorisation/des options.
// - { "public": <nombre>, "precommande": <nombre>, "discount": <pourcentage>,
//     "note": <texte optionnel> } : prix public + prix spécial pré-commande (colonnes
//   M/N du tableur). N'est affiché en double sur le site que si le statut
//   (inventory.js) du modèle est "precommande" ; sinon le prix public seul est utilisé
//   (cf. priceHTML() dans app.js). "note" : texte libre (colonne N), affiché sous le
//   prix pré-commande (ex. validité de l'offre, arrivage prévu).
// Fichier généré par tools/maj-prix.py à partir de _sources/tarifs-marine-corail.xlsx.

window.MC_PRICES = {
  "seadoo-gtr-x-300-2027": null,
  "seadoo-rxp-x-350-2027": 3395000,
  "seadoo-rxp-x-senna-350-2027": 3795000,
  "seadoo-rxt-x-350-2027": {
    "public": 3795000,
    "precommande": 3495000,
    "discount": 8,
    "note": "Valide jusqu'au 1er Mars 2027 - Arrivage prévu Février 2027"
  },
  "seadoo-spark-x-trixx-1up-2027": 1495000,
  "seadoo-spark-x-trixx-3up-2027": 1595000,
  "seadoo-explorer-pro-170-2027": {
    "public": 2995000,
    "precommande": 2695000,
    "discount": 10,
    "note": "Valide jusqu'au 1er Mars 2027 - Arrivage prévu Février 2027"
  },
  "seadoo-explorer-pro-230-2027": {
    "public": 3195000,
    "precommande": 2895000,
    "discount": 9,
    "note": "Valide jusqu'au 1er Mars 2027 - Arrivage prévu Février 2027"
  },
  "seadoo-fishpro-sport-170-2027": {
    "public": 2995000,
    "precommande": 2750000,
    "discount": 8,
    "note": "Valide jusqu'au 1er Mars 2027 - Arrivage prévu Février 2027"
  },
  "seadoo-fishpro-trophy-170-2027": 3295000,
  "seadoo-gtx-limited-350-2027": 3595000,
  "seadoo-gtx-170-2027": 2495000,
  "seadoo-gtx-230-2027": {
    "public": 2995000,
    "precommande": 2795000,
    "discount": 7,
    "note": "Valide jusqu'au 1er Mars 2027 - Arrivage prévu Février 2027"
  },
  "seadoo-gtx-300-2027": null,
  "seadoo-wake-pro-230-2027": 2750000,
  "seadoo-fishpro-sport-170-2026": 2750000,
  "seadoo-gtx-pro-130-2026": 1995000,
  "seadoo-spark-trixx-3up-2024": 1495000,
  "canam-outlander-electric-2027": 2195000,
  "canam-outlander-max-electric-2027": 2295000,
  "highfield-classic-260": {
    "public": 395000,
    "precommande": 335750,
    "discount": 15
  },
  "highfield-classic-290": 339000,
  "highfield-classic-310": {
    "public": 480000,
    "precommande": 408000,
    "discount": 15
  },
  "highfield-classic-340": {
    "public": 550000,
    "precommande": 467500,
    "discount": 15
  },
  "highfield-classic-360": 499000,
  "highfield-classic-380-pvc": 585000,
  "highfield-classic-380-hypalon": {
    "public": 640000,
    "precommande": 544000,
    "discount": 15
  },
  "highfield-classic-400": 1250000,
  "highfield-classic-420": null,
  "highfield-classic-460": null,
  "highfield-patrol-420": {
    "from": 3000000
  },
  "highfield-patrol-460": {
    "from": 3200000
  },
  "highfield-patrol-500": {
    "from": 3800000
  },
  "highfield-patrol-540": {
    "from": 4500000
  },
  "highfield-patrol-600": {
    "from": 5500000
  },
  "highfield-patrol-660": {
    "from": 7200000
  },
  "highfield-patrol-700": {
    "from": 8000000
  },
  "highfield-patrol-760": {
    "from": 9000000
  },
  "highfield-patrol-860": {
    "from": 11000000
  },
  "highfield-sport-300": null,
  "highfield-sport-330": null,
  "highfield-sport-360": null,
  "highfield-sport-420": null,
  "highfield-sport-460": null,
  "highfield-sport-520": {
    "from": 4500000
  },
  "highfield-sport-560": 6130000,
  "highfield-sport-600": {
    "from": 6100000
  },
  "highfield-sport-660": {
    "from": 7000000
  },
  "highfield-sport-760": {
    "from": 11000000
  },
  "highfield-sport-800": {
    "from": 12500000
  },
  "highfield-sport-900": {
    "from": 14000000
  },
  "highfield-ultralite-220": null,
  "highfield-ultralite-240": {
    "public": 259000,
    "precommande": 246500,
    "discount": 5
  },
  "highfield-ultralite-260": {
    "public": 300000,
    "precommande": 255000,
    "discount": 15
  },
  "highfield-ultralite-290": {
    "public": 330000,
    "precommande": 280500,
    "discount": 15
  },
  "highfield-ultralite-310": {
    "public": 395000,
    "precommande": 335750,
    "discount": 15
  },
  "highfield-ultralite-340": {
    "public": 440000,
    "precommande": 374000,
    "discount": 15
  },
  "epropulsion-elite": 179995,
  "epropulsion-spirit-1-0-plus-extra-court": 235000,
  "epropulsion-spirit-1-0-evo-court": 335000,
  "highfield-adv-7": {
    "from": 11500000
  },
  "highfield-adv-9": {
    "from": 25500000
  },
  "highfield-rollup-230-al": 139000,
  "highfield-rollup-230-kam": 139000,
  "highfield-rollup-250-al": {
    "public": 210000,
    "precommande": 180000,
    "discount": 14
  },
  "highfield-rollup-250-kam": 155000,
  "highfield-rollup-280-al": {
    "public": 220000,
    "precommande": 190000,
    "discount": 14
  },
  "highfield-rollup-280-kam": {
    "public": 220000,
    "precommande": 190000,
    "discount": 14
  }
};
