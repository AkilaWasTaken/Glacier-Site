---
title: Several proxies and Discord
description: Share one report queue between proxies with MySQL, and post reports and decisions to a Discord webhook.
product: reports
section: Guides
order: 2
label: Proxies and Discord
---

## One proxy

SQLite needs no setup. The database is `reports.db` in the plugin folder, and every server behind the proxy already shares it.

## Several proxies

To give every proxy the same queue:

1. Create a MySQL or MariaDB database and a user for it.
2. On every proxy, set `backend: mysql` and the connection details in `storage.yml`.
3. Give every proxy a different `proxy-id` in `settings.yml`, such as `eu-1` and `na-1`.
4. Use the same player UUID forwarding on every proxy, so one player has one UUID everywhere.
5. Restart the proxies. Storage settings are only read at startup.

Then:

- the player list shows players on every proxy
- alerts reach staff on every proxy, a couple of seconds after the report
- the case screen says which proxy and server the reported player is on now
- alert mutes follow staff between proxies

**Connect** only appears when the reported player is on the same proxy as you. Each proxy publishes its players every 9 seconds, and entries expire after 30 seconds, so a proxy that crashes drops out of the list on its own.

The exempt permission can only be checked for players on your own proxy, since permissions live there.

### Keeping the password out of the file

Leave `mysql.password` empty and set the `GLACIERREPORTS_MYSQL_PASSWORD` environment variable on the proxy instead. Set `use-ssl: true` when the database isn't on the same machine.

### When the database is down

The proxy still starts. Players trying to report get a short "database isn't answering" message, and the console logs the error at most every 30 seconds. The first call that reaches the database creates any missing tables. Nothing needs restarting once it's back.

### Switching from SQLite

Switching backend doesn't copy existing cases. Close or note anything you want to keep before switching.

## Discord

The `discord` module posts to a Discord channel through a webhook.

![A new report in Discord](/shots/reports/discord-embed.webp)

1. In Discord, open **Server Settings → Integrations → Webhooks**, create a webhook and copy its URL.
2. Paste it into `general.webhook-url` in `modules/discord.yml`.
3. Turn the module on with `/reports modules discord on`.

By default it posts new reports, escalations and decisions. Each one is an entry under `embeds` with a title, description, color, fields and footer, using the same placeholders as the menus. Remove an entry to stop posting it, or add `claimed`, `released`, `note`, `evidence`, `expired` or `priority-manual` to post those too.

To ping a role when a case arrives as Urgent or escalates to Urgent, set `general.urgent-mention` to `<@&role id>`. Only that mention can ping: a role or `@everyone` typed into a report never does.

Posts go out from their own thread, at most one per second. When Discord asks the plugin to slow down, it waits as long as Discord says and tries again. A post that fails because Discord or the network is down is retried three times with a growing pause, then dropped. A wrong or deleted webhook pauses posting for a minute and logs a warning. At most 50 posts wait in line; past that the oldest are dropped instead of the proxy slowing down. Posts still waiting when the module stops or reloads are counted in the console.
