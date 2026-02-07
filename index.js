const { Client, GatewayIntentBits } = require("discord.js");
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

function randomDelay(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const PREFIX = "!";
const OWNER_ID = process.env.OWNER_ID;
// const MAX_MESSAGES = 30;

let spamRunning = false;

client.on("ready", () => {
  console.log(`Bot login sebagai ${client.user.tag}`);
});

client.on("messageCreate", async (msg) => {
  if (msg.author.bot) return;
  if (!msg.content.startsWith(PREFIX)) return;
  if (msg.author.id !== OWNER_ID) return;

  const args = msg.content.slice(PREFIX.length).split(" ");
  const command = args.shift();

  // START
  if (command === "start") {
    if (spamRunning) {
      msg.reply("⛔ Bot sedang berjalan. Pakai `!stop` dulu.");
      return;
    }

    const count = parseInt(args.shift());
    const text = args.join(" ");

    if (!count || !text) {
      msg.reply("❗ Format: `!start 10 halo`");
      return;
    }

    spamRunning = true;
    msg.reply(`▶️ Mulai kirim ${count} pesan...`);

    for (let i = 0; i < count; i++) {
      if (!spamRunning) break;
      await msg.channel.send(text);

      const delay = randomDelay(700, 1000);
      await new Promise(r => setTimeout(r, delay));
    }

    spamRunning = false;
    msg.channel.send("✅ Selesai.");
  }

  // STOP
  if (command === "stop") {
    if (!spamRunning) {
      msg.reply("ℹ️ Bot sedang tidak berjalan.");
      return;
    }

    spamRunning = false;
    msg.reply("🛑 Dihentikan.");
  }
});

client.login(process.env.DISCORD_TOKEN);