const { Client, GatewayIntentBits, Partials } = require('discord.js');

const token = process.env.DISCORD_TOKEN || process.env.TOKEN;
if (!token) {
  console.error('Missing DISCORD_TOKEN (or TOKEN) environment variable in hosting Variables.');
  process.exit(1);
}

// One shared Discord client for all merged systems.
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.GuildInvites
  ],
  partials: [Partials.Message, Partials.Channel, Partials.GuildMember]
});

require('./modules/yovn')(client);
require('./modules/privateRooms')(client);
require('./modules/streak')(client);

// Ticket system shares the same Discord client and bot token.
const fs = require('node:fs');
const path = require('node:path');
const ticketDataFile = path.join(__dirname, 'ticket-data.json');
const ticketConfigFile = path.join(__dirname, 'ticket-config.json');
function readTicketJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch { return fallback; }
} 
require('./modules/tiktok')(client);
const ticketConfig = readTicketJson(ticketConfigFile, {});
const ticketDB = readTicketJson(ticketDataFile, { tickets: {}, ticketSettings: {}, autoReplies: {}, staffReplies: {} });
ticketDB.tickets ||= {};
ticketDB.ticketSettings ||= {};
ticketDB.autoReplies ||= {};
ticketDB.staffReplies ||= {};
let ticketSaveTimer;
function saveTicketDB() {
  clearTimeout(ticketSaveTimer);
  ticketSaveTimer = setTimeout(() => {
    const temp = ticketDataFile + '.tmp';
    fs.writeFileSync(temp, JSON.stringify(ticketDB, null, 2));
    fs.renameSync(temp, ticketDataFile);
  }, 250);
}
require('./modules/ticketSystem')(client, ticketConfig, ticketDB, saveTicketDB);

client.once('ready', () => {
  console.log(`All available Yovn systems online as ${client.user.tag}`);
});

client.login(token).catch(error => {
  console.error('Discord login failed:', error);
  process.exit(1);
});
