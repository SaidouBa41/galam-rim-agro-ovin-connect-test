// Configuration publique de RIM AgroOvin Connect.
// La clé « publishable » est faite pour être visible dans le navigateur : la protection des données
// repose sur les règles de sécurité de la base (dossier sql). NE JAMAIS mettre ici une clé
// « service_role » ou « secret ».
window.RIM_CONFIG = Object.freeze({
  url: 'https://ekonydraybfavecbrnch.supabase.co',
  key: 'sb_publishable_Ldr5NBe7fqzUc95_RRX53w_M6fSmTCc',
  // Adresse de retour des emails de confirmation et de réinitialisation (doit se terminer par /).
  // Elle doit aussi figurer dans Supabase › Authentication › URL Configuration › Redirect URLs.
  siteUrl: 'https://saidouba41.github.io/galam-rim-agro-ovin-connect-test/',
  photoBucket: 'animal-photos',
  // Numéro WhatsApp de RIM AgroOvin, format international sans + ni espaces (ex. 22236000000). Vide = bouton masqué.
  whatsapp: '',
  // Clé publique des notifications téléphone (publique par nature). La clé privée est dans le paquet privé.
  vapidPublicKey: ''
});
