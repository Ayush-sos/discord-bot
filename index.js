const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers]
});

client.on('guildMemberAdd', async (member) => {
  try {
    const name = member.user.username;
    const newName = name.startsWith("SG ") ? name : `sg ${name}`;
    
    await member.setNickname(newName);
    console.log(`Renamed ${name} → ${newName}`);
  } catch (err) {
    console.log("Error:", err);
  }
});

client.once('ready', () => {
  console.log(`Bot is online as ${client.user.tag}`);
});

client.login(process.env.TOKEN);