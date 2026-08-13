const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion
} = require("@whiskeysockets/baileys");

const P = require("pino");
const fs = require("fs");

const BOT_NAME = "MrDarkAstaMikaelsonDPK";
const PREFIX = "/";

const PREMIUM_FILE = "./premium.json";

// Création automatique de premium.json
if (!fs.existsSync(PREMIUM_FILE)) {
  fs.writeFileSync(
    PREMIUM_FILE,
    JSON.stringify(
      {
        premium: [],
        settings: {
          enabled: true,
          maxUsers: 0
        }
      },
      null,
      2
    )
  );
}

// Charger les utilisateurs Premium
function loadPremium() {
  try {
    return JSON.parse(
      fs.readFileSync(PREMIUM_FILE, "utf8")
    );
  } catch {
    return {
      premium: [],
      settings: {
        enabled: true,
        maxUsers: 0
      }
    };
  }
}

// Démarrage du bot
async function startBot() {
  const { state, saveCreds } =
    await useMultiFileAuthState("./session");

  const { version } =
    await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    auth: state,
    logger: P({ level: "silent" }),
    printQRInTerminal: true,
    browser: [
      "MrDarkAstaMikaelsonDPK",
      "Chrome",
      "1.0.0"
    ]
  });

  // Sauvegarde de la session
  sock.ev.on("creds.update", saveCreds);

  // Connexion
  sock.ev.on(
    "connection.update",
    ({ connection, lastDisconnect }) => {
      if (connection === "open") {
        console.log(
          `✅ ${BOT_NAME} est connecté avec succès !`
        );
      }

      if (connection === "close") {
        const code =
          lastDisconnect?.error?.output?.statusCode;

        if (code !== DisconnectReason.loggedOut) {
          console.log("🔄 Reconnexion en cours...");
          startBot();
        } else {
          console.log(
            "❌ La session a été déconnectée."
          );
        }
      }
    }
  );

  // Messages
  sock.ev.on(
    "messages.upsert",
    async ({ messages }) => {
      try {
        const msg = messages[0];

        if (!msg || !msg.message) return;
        if (msg.key.fromMe) return;

        const jid = msg.key.remoteJid;

        const text =
          msg.message.conversation ||
          msg.message.extendedTextMessage?.text ||
          "";

        if (!text.startsWith(PREFIX)) return;

        const args = text
          .slice(PREFIX.length)
          .trim()
          .split(/\s+/);

        const command = args
          .shift()
          .toLowerCase();

        const premiumData = loadPremium();

        const sender =
          msg.key.participant || jid;

        const number =
          sender.split("@")[0];

        // MENU
        if (
          command === "menu" ||
          command === "help"
        ) {
          const menu = `
╭━━━〔 ${BOT_NAME} 〕━━━╮
┃
┃ 👑 MENU PRINCIPAL
┃
┃ 🤖 ${PREFIX}menu
┃ 🏓 ${PREFIX}ping
┃ 👑 ${PREFIX}premium
┃ 👤 ${PREFIX}owner
┃
╰━━━━━━━━━━━━━━━━━━╯

⚡ Bot WhatsApp
🔥 Version : 1.0
          `;

          await sock.sendMessage(jid, {
            text: menu
          });
        }

        // PING
        else if (command === "ping") {
          await sock.sendMessage(jid, {
            text:
              "🏓 Pong !\n\n" +
              "🤖 " + BOT_NAME +
              "\n✅ Le bot fonctionne correctement."
          });
        }

        // PREMIUM
        else if (command === "premium") {
          const isPremium =
            premiumData.premium.includes(
              number
            );

          await sock.sendMessage(jid, {
            text: isPremium
              ? `👑 ${number}\n\n✅ Vous êtes un utilisateur PREMIUM.`
              : `❌ ${number}\n\nVous n'êtes pas encore Premium.`
          });
        }

        // OWNER
        else if (command === "owner") {
          await sock.sendMessage(jid, {
            text:
              "👑 INFORMATIONS DU PROPRIÉTAIRE\n\n" +
              "🤖 Bot : " + BOT_NAME
          });
        }

      } catch (error) {
        console.error(
          "❌ Erreur lors du traitement du message :",
          error
        );
      }
    }
  );
}

// Lancement
startBot();