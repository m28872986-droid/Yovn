# Yovn All-in-One

Merged into one Discord client:
- Yovn System (original module and assets retained)
- Private rooms (original controls, selectors and custom emoji IDs retained)
- Streak system (code supplied in chat)

## Hosting
- Start command: `npm start`
- Set `DISCORD_TOKEN` in hosting Variables (or `TOKEN`). Do not put the token in files.
- Install with `npm install`.
- Enable Server Members Intent and Message Content Intent in the Discord Developer Portal.
- Keep persistent storage for `data.json`, `rooms.json`, `streaks.json`, and `streak-settings.json`.

Ticket bot source was not present in the available files; see `TICKET_SOURCE_REQUIRED.txt`.

The merged client requests the union of intents used by the included modules.

## نظام التكت المدمج
- تمت إضافة نظام التكت داخل نفس عميل Discord ونفس التوكن.
- بيانات التكت محفوظة بشكل مستقل في `ticket-data.json` حتى لا تتعارض مع بيانات السيستم.
- إعدادات التكت في `ticket-config.json`، ومعرّفات القنوات والرتب كما هي معرفة داخل `modules/ticketSystem.js`.
- صورة لوحة التكت اختيارية؛ إذا لم يوجد `ticket-panel.png` ستظهر اللوحة كـ Embed.
- ضع `DISCORD_TOKEN` في متغيرات الاستضافة (Variables)، ولا تحتاج إلى ملف `.env`.
