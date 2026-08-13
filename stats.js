const os = require('os');

module.exports = {
    name: 'stats',
    alias: ['status', 'ram'],
    description: 'Affiche les statistiques système du bot',
    execute(sock, chatId) {
        const totalMem = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2);
        const freeMem = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2);
        const uptime = Math.floor(process.uptime());

        const text = `
📊 *STATISTIQUES SYSTÈME* 📊

🤖 *Bot* : MrDarkAstaMikaelsonDPK
⚡ *Uptime* : ${uptime} secondes
🧠 *RAM Utilisée* : ${(totalMem - freeMem).toFixed(2)} GB / ${totalMem} GB
💻 *Plateforme* : ${os.platform()} (${os.arch()})
        `;

        sock.sendMessage(chatId, { text });
    }
};