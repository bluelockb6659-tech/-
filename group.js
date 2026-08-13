module.exports = {
    name: 'kick',
    alias: ['remove'],
    description: 'Retirer un membre du groupe (Admin uniquement)',
    async execute(sock, chatId, args, quotedUser) {
        if (!quotedUser) {
            return sock.sendMessage(chatId, { text: 'Veuillez mentionner ou répondre au message de la personne à retirer !' });
        }
        await sock.groupParticipantsUpdate(chatId, [quotedUser], 'remove');
        sock.sendMessage(chatId, { text: 'La personne a été retirée du groupe avec succès !' });
    }
};