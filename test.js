require("dotenv").config();
const { Telegraf, Scenes, session } = require("telegraf");
const helloScene = require("./scenes/helloScene");

const bot = new Telegraf(process.env.BOT_TOKEN);

// Scene manager
const stage = new Scenes.Stage([helloScene]);

bot.use(session());
bot.use(stage.middleware());

// Start command enters the scene
bot.start((ctx) => ctx.scene.enter("HELLO_SCENE"));

bot.launch();
console.log("Bot running with .env token and basic scene...");
