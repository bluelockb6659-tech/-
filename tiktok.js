module.exports = {
    name: 'tiktok',
    alias: ['tt'],
    description: 'Télécharge une vidéo TikTok via un lien',
    async execute(sock, chatId, args) {
        const link = args[0];
        if (!link) {
            return sock.sendMessage(chatId, { text: 'Veuillez envoyer un lien TikTok après la commande. Exemple : .tiktok https://...' });
        }
        sock.sendMessage(chatId, { text: '⏳ Téléchargement en cours, veuillez patienter...' });
        // Code de l'API TikTok pour envoyer la vidéo ici
    }
};