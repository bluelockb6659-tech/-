module.exports = {
    name: 'menu',
    alias: ['help', 'aide'],
    description: 'Affiche le menu principal du bot',
    execute(sock, chatId) {
        const text = `
🤖 *MrDarkAstaMikaelsonDPK* 🤖

📌 *COMMANDES DISPONIBLES :*
.ping - Vérifier si le bot est en ligne
.menu - Afficher ce menu
.kick - Retirer un membre du groupe
.tiktok - Télécharger une vidéo TikTok
        `;
        sock.sendMessage(chatId, { text });
    }
};