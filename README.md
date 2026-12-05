# Yovn System

Discord.js v14 system bot. The token is read from the hosting environment variable `DISCORD_TOKEN` (fallback: `TOKEN`). Do not put the token in `config.json` or upload it to GitHub.

## Hosting
1. Upload/extract this ZIP into the bot project.
2. Use Node.js 20 or newer.
3. Run `npm install`.
4. Add the environment variable `DISCORD_TOKEN` in the hosting panel.
5. Start with `npm start` or `node index.js`.
6. Enable **Message Content Intent** and **Server Members Intent** in Discord Developer Portal.
7. Give the bot the permissions it uses: View Channels, Send Messages, Read Message History, Manage Messages, Manage Roles, Manage Nicknames, Moderate Members, Ban Members, Kick Members, Move Members, Mute Members, Embed Links, Attach Files, and View Audit Log.
8. Put the bot's highest role above the server roles it needs to assign/remove/edit. Role-based prison and chat-mute cannot work if the bot is below a member's roles.

## This update
- `!سجن @member`: opens the prison reasons. It removes the member's assignable roles, gives Prison (`1576370633606959346`), saves the old roles and restores them automatically when the selected duration ends. Prison `قذف` is 3 days.
- `!اسكت @member` / `!اسكات @member`: opens chat-mute reasons. It removes the member's assignable roles, gives Muted (`1565052914391851109`), saves the old roles and restores them automatically when the duration ends. Chat-mute `قذف` is 3 hours.
- The prison and chat-mute role snapshots/timers are saved in `data.json`, including across restarts. If prison and chat-mute overlap, the bot keeps the remaining restriction active and restores the original roles only after both are over.
- `!ميوت @member`: server voice mute (not the chat-mute role).
- `!nick @member New Name` or `نك @member New Name`: changes the member's server nickname (Administrator only).
- Color panel is posted in channel `1575406241524752394` with the palette image and a dropdown. Selecting another color removes the previous `لون 1`–`لون 20` role. The panel is refreshed every 10 minutes by deleting the previous panel and posting a new one.
- Welcome card: puts the member's avatar inside the artwork circle and their `@username` plus member number on the card. The welcome message now includes `Member : @member` and explicitly mentions the joining member. If image generation fails, the error is printed and a text welcome still goes out.
- Rank card: includes the member avatar, username, chat/voice XP numbers, levels, progress bars, and server rank positions.
- Zajel panel includes instructions, Send Zajel, and Settings. Settings show whether reception is open, allow opening/closing reception, and allow unblocking all senders. Recipient selection, named/anonymous choice, DM delivery, reply, and block actions are retained.
- Moderation action logs use the agreed English titles and `Member`, `By`, `Time`, `Reason`, and duration fields where applicable.

## Important IDs
- Prison role: `1576370633606959346`
- Chat Muted role: `1565052914391851109`
- Color panel channel: `1575406241524752394`

These IDs are also present in `config.json`.

## Notes
- The bot needs Manage Roles and its top role must be higher than the Prison/Muted and color roles, as well as the roles it must remove and restore.
- The bot needs Manage Nicknames to run `!nick` / `نك`.
- Discord bulk delete cannot bulk-delete messages older than 14 days.
- `data.json` is created automatically at runtime; keep it on the host if you want punishment timers, role snapshots, XP, and settings to persist across restarts.

## قنوات اللوق المنفصلة

عند تشغيل البوت، ينشئ النظام تلقائياً داخل تصنيف `YOVN LOGS` قنوات مستقلة، وكل سجل يُرسل كـ Embed:

- `logs-moderation` — العقوبات والتحذيرات والحظر والكتم والسجن
- `logs-members` — دخول الأعضاء والتنبيهات المتعلقة بهم
- `logs-messages` — حذف الرسائل وتعديلها
- `logs-voice` — دخول وخروج ونقل الأعضاء في الرومات الصوتية
- `logs-roles` — إنشاء الرتب وتعديلها وإضافتها وحذفها
- `logs-channels` — إنشاء الرومات وتعديلها وحذفها
- `system-logs` — سجلات النظام العامة

يمكن تغيير أسماء القنوات من كائن `logChannels` في `config.json`. صلاحية مشاهدة تصنيف اللوق محصورة على الرتب المحددة في `staffRoles` ورتب الإدارة.

## Rank card and welcome panel updates

- `!rank` / `!رانك` renders the refreshed rank card with the member avatar, display name, username, member ID, chat/voice level, XP progress, and rank position.
- Active voice time is included in the displayed voice XP while the member is still connected (the stored XP is still committed when leaving voice).
- `!welcome` opens the in-server welcome settings panel (administrators only). Select a text channel, upload a PNG/JPG/WEBP background, edit avatar X/Y/size, edit username X/Y, edit the welcome text, preview, then save and enable.
- Welcome text placeholders: `{user}`, `{mention}`, `{server}`, `{count}`.
- Once enabled, each new member receives the saved welcome image and text in the selected channel.

## Rank editor and role toggles
- `!rankrank` opens the administrator rank editor. Arrow buttons move the avatar, display name, and username; size buttons resize them; changes save automatically. The preview button shows the current rank card.
- The rank editor's member selector lets an administrator add, subtract, or set chat/voice XP for a selected member. `!rank` remains the normal rank-card command.
- `!صور @member`, `!منشن @member`, and `!لايف @member` toggle their configured roles. `!نوت @member` toggles the note role and is administrator-only. Successful toggles react with ✅ rather than sending a success reply. The bot must have Manage Roles and be higher than both the target role and the target member's highest role.
- The welcome layout editor now uses arrow and size buttons to move the member avatar and username; each press saves the new coordinates. The saved welcome text is sent with the image when a new member joins.

## Rank card redesign (Yovn reference)
- The `!rank` image now uses the supplied Yovn-style horizontal layout.
- It draws the member display name and `@username` directly onto the image, plus separate Text/Voice levels, XP progress bars, total XP, and per-track rank.
- `!rankrank` remains the admin panel for moving/resizing the avatar, name, and username and previewing the card.


## Yovn Ticket System (integrated)
- The ticket system is part of the same bot process. It posts the standard panel in `1575407370639773746` and the prison panel in `1575356375809265754` when the bot starts.
- Standard open category: `1577606478280392765`; closed category: `1577606521695764500`; ratings channel: `1577763869110182099`.
- Standard ticket types and role-transfer commands are included in `ticket-system.js`. Prison tickets are private to the opener and role `1566566633479082005`.
- The bot needs Manage Channels, Manage Roles/permission overwrites, View Channels, Send Messages, Read Message History, Embed Links, and Use External Emojis.
- Put the ticket panel artwork at `ticket-panel.png` in the project root. Without it, the bot posts the panel embed and dropdown without artwork.
- Ticket role permissions are configured in `ticket-system.js` from the agreed Yovn IDs.

## Auto replies
- Streamers can add a public trigger using `!رد سلام عليكم | وعليكم السلام`. Everyone can trigger that response.
- Streamers can add a streamer-only trigger using `!addrd تيك | الرد`. Only members with the configured streamer role can trigger it. Set `streamerRoleId` in `config.json`, or name the role `ستريتر`, `ستريمر`, or `Streamer`.
- Auto replies are saved in `data.json`.


## Data safety
- The ZIP intentionally does not include `data.json`; keep the existing host copy so rank XP, punishments, private roles, and ticket records are not reset. The bot creates it automatically only if it does not exist.
- The ZIP does not contain a bot token or account passwords. Keep secrets in host environment variables or private local configuration only.
