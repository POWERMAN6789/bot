const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');

const app = express();
const PORT = 3000;

// Simple web server to keep bot alive
app.get('/', (req, res) => {
    res.send('Bot is alive!');
});

app.listen(PORT, () => {
    console.log(`Keep-alive server running on port ${PORT}`);
});

// Discord bot setup
const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

const TOKEN = 'YOUR_BOT_TOKEN_HERE';

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', message => {
    if (message.author.bot) return;

    if (message.content === '!ping') {
        message.reply('Pong! 🏓');
    }
});

client.login(TOKEN);