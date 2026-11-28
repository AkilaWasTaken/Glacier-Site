import { defineSiteConfig } from "./src/lib/config";

const discord = "https://discord.glacierlabs.dev";

export default defineSiteConfig({
  studio: {
    name: "Glacier Labs",
    shortName: "Glacier",
    icon: "/favicon.ico",
    tagline: "Minecraft plugin studio",
    description: "Glacier Labs is a small Minecraft plugin studio. We build {pluginNames} for Paper and Folia.",
    url: "https://glacierlabs.dev",
    year: 2026,
  },

  links: {
    discord,
  },

  header: {
    nav: [
      { label: "Approach", href: "/#approach" },
      { label: "Work", href: "/#work" },
      { label: "API", href: "/#api" },
      { label: "Docs", href: "/docs" },
    ],
    action: { label: "Talk to us", href: discord },
  },

  hero: {
    eyebrow: "Glacier Labs · Minecraft plugin studio",
    title: "We build the software\nservers _run _on.",
    lede: "A small dev team making plugins for Paper and Folia. Careful engineering, configs that survive updates, and nothing that breaks when the server does.",
    primary: { label: "See our work", href: "#work" },
    secondary: { label: "Read the docs", href: "/docs" },
    footLeft: "Glacier Labs",
    footRight: "Paper · Folia · 1.13.2 → 26.x",
  },

  about: {
    label: "Who we are",
    text: "We care about the parts players never see. Inventories that survive a crash, configs that survive an update, and code that behaves the same on Folia as it does on Paper.",
  },

  rules: {
    label: "How we work",
    title: "Five rules we\n_don't _break.",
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
    label: "Projects",
    title: "What we've\n_shipped _so _far.",
    docsLinkLabel: "Read the docs",
  },

  modules: {
    label: "{modules} modules between them",
    link: { label: "Browse the list →", href: "/docs/hub/modules" },
  },

  logbook: {
    label: "Logbook",
    title: "What we've been\n_up _to.",
    note: "Pulled from our commit history. No roadmap promises, just what actually landed.",
    stats: [
      { value: 207, label: "commits" },
      { value: 113, label: "test classes" },
      { value: 2, label: "major releases" },
    ],
    entries: [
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
    label: "For developers",
    title: "An API you'll\n_actually enjoy.",
    lede: "Our plugins ship a Java API inside the JAR. Depend on it with provided scope, listen to events, and call features through optional getters that go empty when a module is off. No reflection, no shading, no surprises.",
    facts: [
      { value: "{apiHooks}", label: "feature interfaces" },
      { value: "{events}", label: "Bukkit events" },
      { value: "0", label: "classes to shade" },
    ],
    links: [
      { label: "GlacierHub API", href: "/docs/hub/api" },
      { label: "GlacierStaff API", href: "/docs/staff/api" },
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
</dependency>`,
      },
    ],
    events: [
      ["GlacierHubShopPurchaseEvent", "entry=hearts-trail price=2500"],
      ["StaffModeToggledEvent", "player=Alex active=true"],
      ["StaffReportSubmittedEvent", 'target=Steve reason="fly"'],
      ["GlacierHubPlayerVotedEvent", "player=Steve total=1204"],
      ["StaffFreezeChangedEvent", "target=Steve frozen=true"],
      ["GlacierHubVotePartyTriggeredEvent", "goal=20"],
      ["GlacierHubFriendshipChangedEvent", "added=true"],
      ["StaffNoteAddedEvent", "target=Steve author=Alex"],
    ],
  },

  contact: {
    label: "Say hello",
    title: "Running a server?\nCome _say _hi.",
    lede: "Questions, bug reports, feature ideas, or just want to see what we're working on next. The Discord is where the team hangs out.",
    primary: { label: "Join the Discord", href: discord },
    secondary: { label: "Browse the docs", href: "/docs" },
  },

  compatibility: [
    { label: "Paper", value: "1.13.2 to 26.x" },
    { label: "Folia", value: "Detected on startup" },
    { label: "Java", value: "8+ (17+ on Folia)" },
    { label: "Proxy", value: "BungeeCord or Velocity" },
    { label: "Storage", value: "SQLite, MySQL, MongoDB" },
    { label: "Optional", value: "PlaceholderAPI, ProtocolLib, ajQueue, Votifier, Redis" },
  ],

  footer: {
    links: [
      { label: "GlacierHub", href: "/docs/hub/introduction" },
      { label: "GlacierStaff", href: "/docs/staff/introduction" },
      { label: "Network", href: "/docs/network/together" },
      { label: "Discord", href: discord },
    ],
    legal: "Not affiliated with Mojang",
    colophon:
      "Set in Schibsted Grotesk, Instrument Serif and JetBrains Mono. The crystal is rendered live with three.js; the posters are our real release threads. Built with Astro.",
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
      { label: "Install GlacierHub", href: "/docs/hub/installation" },
      { label: "Install GlacierStaff", href: "/docs/staff/installation" },
      { label: "Hub commands", href: "/docs/hub/commands" },
      { label: "Staff commands", href: "/docs/staff/commands" },
      { label: "Punishments and appeals", href: "/docs/staff/moderation" },
      { label: "Storage backends", href: "/docs/network/storage" },
    ],
  },
});
