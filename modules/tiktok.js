npm install rss-parser

const Parser = require('rss-parser');

module.exports = (client) => {
  const parser = new Parser();

  const RSS_URL = 'https://rss.app/feeds/Tkc0kOMLkvUsdKzX.xml';
  const CHANNEL_ID = '1575289134321246320';

  let lastVideo = null;
  let checking = false;

  async function checkTikTok() {
    if (checking) return;
    checking = true;

    try {
      const feed = await parser.parseURL(RSS_URL);
      const videos = feed.items || [];

      if (!videos.length) return;

      const latest = videos[0];
      const videoId = latest.guid || latest.link;

      if (!videoId) return;

      if (!lastVideo) {
        lastVideo = videoId;
        console.log('[TikTok] Initial video saved.');
        return;
      }

      if (lastVideo === videoId) return;

      lastVideo = videoId;

      const channel = await client.channels.fetch(CHANNEL_ID);
      if (!channel || !channel.isTextBased()) return;

      await channel.send({
     content: `لايك ياعسل ✨🫶🏼 ||@everyone||\n${latest.link}`
      });

      console.log('[TikTok] New video sent.');
    } catch (error) {
      console.error('[TikTok] Error:', error.message);
    } finally {
      checking = false;
    }
  }

  client.once('ready', () => {
    checkTikTok();
    setInterval(checkTikTok, 5 * 60 * 1000);
  });
};

