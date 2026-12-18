import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const token = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;

if (!token || !signingSecret) {
    throw new Error("Missing SLACK_BOT_TOKEN or SLACK_SIGNING_SECRET in .env");
}

const app = new App({
    token,
    signingSecret,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        await say(`Welcome to the channel, <@${event.user}>! Stay cool!`);
    });

    app.message('cool', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Woah, that's pretty cool! :sunglasses:`);
        }
    });

    app.command('/supercoolcommand', async ({ command, ack, say }) => {
        await ack();
        await say(`Brrr, it's so COOL in here! :snowflake: It's almost Christmas!`);
    });

    await app.start(Number(process.env.PORT) || 3000);

    app.logger.info('Your Slack bot is running!');
})();