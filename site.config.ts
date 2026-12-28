import { defineSiteConfig } from "./src/lib/config";

const discord = "https://discord.glacierlabs.dev";

export default defineSiteConfig({
  studio: {
    name: "Glacier Labs",
    shortName: "Glacier",
    icon: "/favicon.ico",
    tagline: "Minecraft plugins and server software",
    description: "We make plugins for Paper, Folia and proxies, and Axion, a faster Minecraft server to run them on. Lobbies, staff tools, auctions and games. Some are free.",
    url: "https://www.glacierlabs.dev",
    year: 2026,
  },

  links: {
    discord,
  },

  header: {
    nav: [
      { label: "Plugins", href: "/#work" },
      { label: "Play", href: "/#play" },
      { label: "Rules", href: "/#rules" },
      { label: "API", href: "/#api" },
      { label: "Docs", href: "/docs" },
    ],
    action: { label: "Talk to us", href: discord },
  },

  hero: {
    title: "We build the software servers run on.",
    lede: "A small dev team making plugins for Paper, Folia and proxies. Careful engineering, configs that survive updates, and nothing that breaks when the server does.",
    primary: { label: "See our work", href: "#work" },
    secondary: { label: "Read the docs", href: "/docs" },
    hint: "Scroll to go inside",
  },

  about: {
    text: "We care about the parts players never see. Inventories that survive a crash, configs that survive an update, and code that behaves the same on Folia as it does on Paper.",
  },

  rules: {
    title: "Five rules we don't break.",
    items: [
      {
        title: "Nothing gets lost",
        body: "Before a feature swaps a player's inventory, the original is written to disk. Crashes, kicks and restarts give it back on the next join.",
        detail: "recovery/ · atomic writes",
      },
      {
        title: "Your config stays yours",
        body: "Every file carries a schema version. Updates fill gaps with defaults and report changes. They never rewrite what you edited.",
        detail: "schema-version: 4",
      },
      {
        title: "Folia from day one",
        body: "Region schedulers, async teleports and thread-safe state in every module. Not a compatibility patch added later.",
        detail: "Platform.forEachOnline()",
      },
      {
        title: "One JAR, no strings",
        body: "No required dependencies. PlaceholderAPI, ProtocolLib, Votifier and Redis switch on when they're there and stay out of the way when they're not.",
        detail: "depend: []",
      },
      {
        title: "Modules that clean up",
        body: "Each module owns its listeners, commands and tasks through one context, and releases all of them in reverse order when it stops.",
        detail: "ModuleContext.close()",
      },
    ],
  },

  projects: {
    title: "Our plugins",
    docsLinkLabel: "Read the docs",
    storeLabel: "Get it on BuiltByBit",
    freeLabel: "Download free on BuiltByBit",
    sourceLabel: "GitHub",
    pictures: {
      axion: ["/home/menu-axion.webp"],
      hub: ["/home/menu-hub.webp"],
      staff: ["/home/menu-staff.webp"],
      market: ["/home/menu-market.webp"],
      reports: ["/home/menu-reports.webp"],
      shards: ["/home/menu-shards.webp"],
      tabletop: ["/shots/tabletop/board-poker.webp", "/shots/tabletop/board-chess.webp", "/shots/tabletop/board-battleship.webp"],
      interlude: ["/shots/interlude/pause.webp"],
    },
  },

  speed: {
    title: "The same tick, 8.7 ms sooner.",
    lede: "Folia and Axion, built from the same commit and run on the same machine with the same farm world. A tick has 50 ms to spend. This is one tick, slowed down.",
    budget: 50,
    runs: [
      { name: "Folia", ms: 24.4 },
      { name: "Axion", ms: 15.7 },
    ],
    note: "20 players, 1,200 animals, 200 villagers and rows of hoppers. Both held 20 TPS. Axion used 36% less time per tick and 20% less CPU.",
    link: { label: "How we measured it", href: "/docs/axion/performance" },
  },

  play: {
    title: "Your move.",
    lede: "GlacierTabletop puts twelve games on a screen in front of your players. Here's one of them, Four in a Row. You're yellow, and this page is red.",
    link: { label: "See all twelve", href: "/docs/tabletop/games" },
  },

  consoles: {
    title: "What it looks like from the console.",
    lede: "Pick a plugin and watch it start.",
  },

  modules: {
    title: "{modules} modules between them.",
    hint: "Point at one to see what it does.",
    touchHint: "Tap one to read about it.",
  },

  logbook: {
    title: "What we've been up to.",
    note: "Pulled from our commit history. No roadmap promises, just what actually landed.",
    stats: [
      { value: 207, label: "commits" },
      { value: 170, label: "test classes" },
      { value: 3, label: "major releases" },
    ],
    entries: [
      { date: "Dec 2026", project: "Axion", text: "Axion 1.0.0. Folia or Paper for Minecraft 26.3 with the performance patches on top, and a menu that tells you why the server lags." },
      { date: "Dec 2026", project: "Interlude", text: "Interlude 1.0.0. Your own menus on Minecraft's pause screen, with forms, links and a welcome menu for new players." },
      { date: "Dec 2026", project: "Tabletop", text: "GlacierTabletop 1.0.0. Twelve board, card and dice games on a screen in front of the player, free or for a stake." },
      { date: "Nov 2026", project: "Shards", text: "GlacierShards 1.0.0. AFK zones that pay shards, a shop drawn in the config, daily rewards and a leaderboard." },
      { date: "Nov 2026", project: "Reports", text: "GlacierReports 1.0.0. Rebuilt on the module system, proxy only, with chest menus, Bedrock forms and one queue across proxies." },
      { date: "Nov 2026", project: "Market", text: "GlacierMarket 1.0.0. Scheduled black market auctions with held bids, auto-bid, mystery lots and NPCs." },
      { date: "Nov 2026", project: "Both", text: "GlacierHub 2.0.0 and GlacierStaff 3.0.0. New name, Folia support in every module." },
      { date: "26 Aug", project: "Staff", text: "Reports, Social Spy, Notes, Staff Activity and Alt Detection, each with full API coverage." },
      { date: "26 Aug", project: "Hub", text: "Shop, Vote Rewards and Leaderboards, all fed by the Points economy." },
      { date: "26 Aug", project: "Hub", text: "Announcer, Friends and Maintenance modules." },
      { date: "22 Aug", project: "Staff", text: "Cut an unused MySQL protocol and its protobuf dependency out of the shaded JAR." },
      { date: "21 Aug", project: "Both", text: "One shared menu base class. Every GUI in both plugins rebuilt on top of it." },
      { date: "16 Aug", project: "Hub", text: "Every module's messages moved into per-locale language files." },
      { date: "08 Aug", project: "Hub", text: "Parkour: courses built in-game, timed runs, checkpoints." },
    ],
  },

  api: {
    title: "An API you'll actually enjoy.",
    lede: "Our plugins ship a Java API inside the JAR. Depend on it with provided scope, listen to events, and call features through optional getters that go empty when a module is off. No reflection, no shading, no surprises.",
    facts: [
      { value: "{apiHooks}", label: "feature interfaces" },
      { value: "{events}", label: "Bukkit events" },
      { value: "0", label: "classes to shade" },
    ],
    links: [
      { label: "GlacierHub API", href: "/docs/hub/api" },
      { label: "GlacierStaff API", href: "/docs/staff/api" },
      { label: "GlacierMarket API", href: "/docs/market/api" },
      { label: "GlacierReports API", href: "/docs/reports/api" },
      { label: "GlacierShards API", href: "/docs/shards/api" },
      { label: "GlacierTabletop API", href: "/docs/tabletop/api" },
      { label: "Interlude API", href: "/docs/interlude/api" },
    ],
    samples: [
      {
        file: "ShopListener.java",
        lang: "java",
        code: `public final class ShopListener implements Listener {

    private final GlacierHubApi hub = GlacierHubProvider.get();

    @EventHandler
    public void onPurchase(GlacierHubShopPurchaseEvent event) {
        Player player = event.getPlayer();
        hub.getPointsApi().ifPresent(points -> player.sendMessage(
            "Bought " + event.getEntryId() + ". "
                + points.getBalance(player.getUniqueId()) + " Points left."));
    }
}`,
      },
      {
        file: "ReportRelay.java",
        lang: "java",
        code: `public final class ReportRelay implements Listener {

    @EventHandler
    public void onReport(StaffReportSubmittedEvent event) {
        int open = GlacierStaffProvider.get().getReportsApi()
            .map(ReportsApi::getOpenReportCount)
            .orElse(0);

        Bukkit.getLogger().info(event.getTargetName() + ": "
            + event.getReason() + " (" + open + " open)");
    }
}`,
      },
      {
        file: "DutyBoard.java",
        lang: "java",
        code: `public final class DutyBoard implements Listener {

    @EventHandler
    public void onDuty(StaffModeToggledEvent event) {
        GlacierHubProvider.getIfPresent()
            .flatMap(GlacierHubApi::getScoreboardApi)
            .ifPresent(board -> {
                if (event.isActive()) board.hide(event.getPlayer());
                else board.show(event.getPlayer());
            });
    }
}`,
      },
      {
        file: "WhaleGuard.java",
        lang: "java",
        code: `public final class WhaleGuard implements Listener {

    @EventHandler
    public void onBid(AuctionBidEvent event) {
        Player bidder = event.getBidder();
        if (event.getAmount() > 1_000_000 && !bidder.hasPermission("market.whale")) {
            event.setCancelled(true);
            bidder.sendMessage("Bids over a million need the whale rank.");
        }
    }
}`,
      },
      {
        file: "pom.xml",
        lang: "xml",
        code: `<dependency>
    <groupId>dev.glacierlabs</groupId>
    <artifactId>GlacierHub</artifactId>
    <version>2.0.0</version>
    <scope>provided</scope>
</dependency>
<dependency>
    <groupId>dev.glacierlabs</groupId>
    <artifactId>GlacierStaff</artifactId>
    <version>3.0.0</version>
    <scope>provided</scope>
</dependency>
<dependency>
    <groupId>dev.glacierlabs</groupId>
    <artifactId>GlacierMarket</artifactId>
    <version>1.0.0</version>
    <scope>provided</scope>
</dependency>
<dependency>
    <groupId>dev.glacierlabs</groupId>
    <artifactId>GlacierShards</artifactId>
    <version>1.0.0</version>
    <scope>provided</scope>
</dependency>`,
      },
    ],
    events: [
      ["GlacierHubShopPurchaseEvent", "entry=hearts-trail price=2500"],
      ["StaffModeToggledEvent", "player=Alex active=true"],
      ["StaffReportSubmittedEvent", 'target=Steve reason="fly"'],
      ["GlacierHubPlayerVotedEvent", "player=Steve total=1204"],
      ["StaffFreezeChangedEvent", "target=Steve frozen=true"],
      ["AuctionBidEvent", "lot=vip-rank amount=24000"],
      ["GlacierHubVotePartyTriggeredEvent", "goal=20"],
      ["GlacierHubFriendshipChangedEvent", "added=true"],
      ["StaffNoteAddedEvent", "target=Steve author=Alex"],
      ["AuctionLotEndEvent", "sold=true buyer=Alex"],
      ["ShardsZoneRewardEvent", "zone=spawn amount=3"],
      ["ShardsPurchaseEvent", "item=diamonds price=150"],
    ],
  },

  contact: {
    title: "Running a server? Come say hi.",
    lede: "Questions, bug reports, feature ideas, or just want to see what we're working on next. The Discord is where the team hangs out.",
    primary: { label: "Join the Discord", href: discord },
    secondary: { label: "Browse the docs", href: "/docs" },
  },

  compatibility: [
    { label: "Paper", value: "1.13.2 to 26.x (GlacierTabletop from 1.20.6, Interlude from 1.21.11)" },
    { label: "Folia", value: "Detected on startup" },
    { label: "Java", value: "8+ (17+ on Folia, 21 for GlacierReports, GlacierTabletop and Interlude)" },
    { label: "Proxy", value: "Velocity, BungeeCord or WaterdogPE" },
    { label: "Storage", value: "SQLite, MySQL, MongoDB" },
    { label: "Optional", value: "PlaceholderAPI, ProtocolLib, Vault, PlayerPoints, WorldGuard, ajQueue, Votifier, Redis, PacketEvents" },
  ],

  footer: {
    links: [
      { label: "Axion", href: "/docs/axion/introduction" },
      { label: "GlacierHub", href: "/docs/hub/introduction" },
      { label: "GlacierStaff", href: "/docs/staff/introduction" },
      { label: "GlacierMarket", href: "/docs/market/introduction" },
      { label: "GlacierReports", href: "/docs/reports/introduction" },
      { label: "GlacierShards", href: "/docs/shards/introduction" },
      { label: "GlacierTabletop", href: "/docs/tabletop/introduction" },
      { label: "Interlude", href: "/docs/interlude/introduction" },
      { label: "Network", href: "/docs/network/together" },
      { label: "Discord", href: discord },
    ],
    legal: "Not affiliated with Mojang",
    colophon:
      "Set in Archivo, Schibsted Grotesk and JetBrains Mono. The glacier is drawn live with three.js, and the worlds are shots from our own trailers. Built with Astro.",
  },

  docs: {
    title: "Glacier docs",
    lede: "Setup guides, every module, every command and permission, the config format and the Java API.",
    sections: ["Start", "Guides", "Reference", "Develop"],
    books: [
      {
        id: "network",
        label: "Network",
        icon: "network",
        note: "All",
        blurb: "Running several plugins together, shared databases, Redis sync and building from source.",
      },
    ],
    quickStart: [
      { title: "Drop in the JAR", body: "Put the plugin JAR in `plugins/` and remove any older version." },
      { title: "Start once", body: "The configs are generated in `plugins/<Plugin>/`. SQLite works with no setup." },
      { title: "Switch on what you need", body: "Toggle modules in `modules.yml` or in-game, then reload with `/<plugin> reload all`." },
    ],
    popular: [
      { label: "Install Axion", href: "/docs/axion/installation" },
      { label: "Install GlacierHub", href: "/docs/hub/installation" },
      { label: "Install GlacierStaff", href: "/docs/staff/installation" },
      { label: "Install GlacierMarket", href: "/docs/market/installation" },
      { label: "Install GlacierReports", href: "/docs/reports/installation" },
      { label: "Install GlacierShards", href: "/docs/shards/installation" },
      { label: "Install GlacierTabletop", href: "/docs/tabletop/installation" },
      { label: "Install Interlude", href: "/docs/interlude/installation" },
      { label: "Hub commands", href: "/docs/hub/commands" },
      { label: "Staff commands", href: "/docs/staff/commands" },
      { label: "Punishments and appeals", href: "/docs/staff/moderation" },
      { label: "Bidding and payments", href: "/docs/market/bidding" },
      { label: "AFK zones and payouts", href: "/docs/shards/zones" },
      { label: "The /axion menu", href: "/docs/axion/menu" },
      { label: "Storage backends", href: "/docs/network/storage" },
    ],
  },
});
