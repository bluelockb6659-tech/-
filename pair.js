const { default: makeWASocket, useMultiFileAuthState, delay } = require('@whiskeysockets/baileys');
const pino = require('pino');

async function connectWithPairingCode(phoneNumber) {
    const { state, saveCreds } = await useMultiFileAuthState('session');

    const sock = makeWASocket({
        auth: state,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false
    });

    sock.ev.on('creds.update', saveCreds);

    if (!sock.authState.creds.registered) {
        await delay(1500);
        const code = await sock.requestPairingCode(phoneNumber);
        console.log(`🔑 Votre code d'appairage est : ${code}`);
    }
}

// Exemple d'utilisation : connectWithPairingCode('509XXXXXXXX');
module.exports = connectWithPairingCode;