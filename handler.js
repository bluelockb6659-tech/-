const fs = require('fs');
const path = require('path');
const config = require('./config');

const commands = new Map();

// Charger toutes les commandes du dossier commands/
const commandFiles = fs.readdirSync(path.join(__dirname, 'commands')).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    commands.set(command.name, command);
    if (command.alias) {
        command.alias.forEach(alias => commands.set(alias, command));
    }
}

module.exports = async (sock, msg) => {
    try {
        if (!msg.message) return;
        const chatId = msg.key.remoteJid;
        const text = msg.message.conversation || msg.message.extendedTextMessage?.text || '';

        if (!text.startsWith(config.prefix)) return;

        const args = text.slice(config.prefix.length).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();

        const command = commands.get(commandName);
        if (!command) return;

        const quotedUser = msg.message.extendedTextMessage?.contextInfo?.participant || null;

        await command.execute(sock, chatId, args, quotedUser, msg);
    } catch (error) {
        console.error('Erreur dans le handler :', error);
    }
};