---
title: Paper plugins on Folia
description: Running plugins that weren't written for Folia on the Folia edition, and where that stops working.
product: axion
section: Guides
order: 3
---

Folia refuses to load a plugin that doesn't declare Folia support. On the Folia edition, Axion can load it anyway and keep it on the right threads. This is the bridge.

## Turning it on

1. Open `config/axion-compat.yml`.
2. Set `enabled: true`.
3. Restart. A reload isn't enough.

On start, the console names each plugin that goes through the bridge:

```text
[Axion] Routing entity, block and chunk calls of MyPlugin through the compatibility bridge.
```

The loader also lists plugins in `plugins/` that would need the bridge, before the server starts. Turn that list off with `check-plugins: false` in `axion-loader.yml`.

## What it does

A Paper plugin expects one main thread. The bridge gives it one: its scheduled tasks and commands run on a single worker thread. When the plugin touches a player, mob, block or chunk, that call is passed to the region thread that owns it, and the plugin waits for the answer.

For most everyday plugins that's enough: chat, ranks, kits, homes, warps, simple menus and the like.

## Where it stops working

- **Plugins that reach into server internals** through NMS or reflection. The bridge only sees calls that go through the Bukkit API.
- **Plugins that register their own Brigadier commands.**
- **Plugins that change several regions in one step**, such as large world edits or anything that moves blocks between far-apart places at once.

If a plugin misbehaves, run it on the [Paper edition](/docs/axion/editions) instead, or look for a Folia version.

## The timeout

```yaml
enabled: true
owner-call-timeout-ms: 5000
```

When a plugin waits on a region thread for longer than `owner-call-timeout-ms`, the call fails with an error that names the plugin, instead of hanging the worker forever. 5 seconds is plenty for normal calls. The value is kept between 50 and 30000.
