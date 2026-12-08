/*
 * Réglage de la parapharmacie.
 * serveur : l'adresse de l'application Web Apps Script de la PARAPHARMACIE (elle finit par /exec).
 * Ce n'est PAS la même que celle de la pharmacie : la parapharmacie a son propre Google Sheet.
 * Tant qu'elle est vide, l'application tourne en MODE ESSAI : les données restent
 * dans le téléphone (pratique pour découvrir, mais rien n'est partagé).
 */
var PHARMACIE_CONFIG = {
  serveur: ''
};
