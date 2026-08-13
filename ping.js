module.exports = {
    name: 'ping',
    alias: ['p'],
    description: 'Vérifie la vitesse de réponse du bot',
    execute(sock, chatId) {
        sock.sendMessage(chatId, { text: '⚡ Le bot est en ligne et fonctionnel !' });
    }
};