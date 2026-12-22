// Informations du client — source : questionnaire « Votre futur site internet ».
// Les champs marqués TODO restent à confirmer avant la mise en ligne.

export const site = {
	name: 'La Terrasse de Lattes',
	legalName: 'LA TERRASSE DE LATTES',
	slogan: 'Bienvenue aux Terrasses de Lattes', // TODO: valider (piste DA : « Une parenthèse méditerranéenne. »)
	description:
		'Restaurant, brasserie, bar, grillade, snack, vente à emporter et traiteur à Lattes. Cuisine méditerranéenne faite maison.',

	address: {
		street: '8 rue des Consuls', // TODO: confirmer l'écriture exacte
		postalCode: '34970',
		city: 'Lattes',
		country: 'FR',
	},
	phone: '06 13 37 92 55',
	phoneHref: 'tel:+33613379255',
	email: 'contact@laterrassedelattes.fr', // adresse affichée et de réception des demandes

	// Horaires (fermé le lundi)
	hours: [
		{ days: 'Mardi – Vendredi', slots: ['17h00 – 01h00'] },
		{ days: 'Samedi', slots: ['12h00 – 16h00', '17h00 – 01h00'] },
		{ days: 'Dimanche', slots: ['12h00 – 16h00'] },
		{ days: 'Lundi', slots: [] },
	],

	payments: ['Carte bancaire', 'Espèces', 'Chèque', 'Virement'],

	social: {
		instagram: '', // TODO: à créer
		facebook: '', // TODO: à créer
		google: '', // TODO: fiche Google à créer
	},

	legal: {
		siret: '', // TODO: en cours d'immatriculation
		publisher: 'Michel Chauvin', // responsable de la publication
	},

	founded: '2026-10', // « création 10/2026 » (questionnaire) — date d'ouverture du restaurant à confirmer
} as const;
