// Timeline milestones, ordered oldest first. The arc: music producer, tool
// builder, dev, Intuition ecosystem, and the music thread coming back around
// (TrackHunter mid-journey, Loka now). Bodies stay short: 2-3 sentences max.
//
// Note: `context` intentionally avoids a personal location; event names
// (ETHGlobal Cannes / Lisbon) are fine, they're already public in projects.ts.

export type Milestone = {
  year: string;
  title: string;
  context: string; // a setting or frame, e.g. "The Hacking Project", "The origin"
  body: string; // 2-3 sentences max
  link?: string;
};

export const timeline: Milestone[] = [
  {
    year: "",
    title: "Music production and live performance",
    context: "The origin",
    body: "I produced my own music in Ableton Live and performed it live, professionally, on stages around the world. What hooked me as much as the music was building the machinery behind it (processing chains, racks, presets), and that urge to build my own tools is what eventually pushed me toward code.",
  },
  {
    year: "",
    title: "The Hacking Project",
    context: "Learning to build",
    body: "The switch into dev. A bootcamp where I discovered the web, then web3, and recognized the thing I already loved in music: small composable pieces wired into bigger systems.",
  },
  {
    year: "2024",
    title: "TrackHunter",
    context: "Music side project",
    body: "Built in the middle of everything else, for the DJ side of me: paste a playlist and hunt its tracks across Spotify, Bandcamp, Beatport and Discogs from a single input. Proof the music thread never stopped, it just changed shape.",
    link: "/projects/trackhunter",
  },
  {
    year: "2025",
    title: "Sofia",
    context: "Graduation project turned product",
    body: "Started with a schoolmate as our graduation project, then a $20k Intuition grant pushed us to keep going. It grew into a full ecosystem around personal data and trust circles enforced on-chain: extension, explorer, mobile app, docs, landing. Still live, still the flagship.",
    link: "/projects/sofia",
  },
  {
    year: "2026",
    title: "WisPear",
    context: "First hackathon (ETHGlobal Cannes)",
    body: "Our first hackathon. Describe the task you need done and WisPear assembles the agent for it (MCPs, model, prompt, metaprompt), guided by community feedback and votes. It left me with a question I couldn't drop: what is an agent, really?",
    link: "/projects/wispear",
  },
  {
    year: "2026",
    title: "ARP: Agent Reputation Protocol",
    context: "Reputation for AI agents",
    body: "My answer to the WisPear question: an agent isn't just a model, it's a wrapper of components that should be enumerated, then weighted by the agents that use them. The POC shows one agent hiring another and rating the delivered work, while the hired agent rates the tools it used, growing an autonomous registry of agent and tool value.",
    link: "/projects/arp",
  },
  {
    year: "2026",
    title: "Intuition FeeProxy",
    context: "Paid DAO mission (intuition.box)",
    body: "In parallel I was assigned the official affiliate webapp for Intuition's FeeProxy singleton, a paid intuition.box mission on the protocol's audited contract, with support from the core team. Delivered: registration, fee schedules, on-chain stats and an agent integration guide.",
    link: "/projects/intuition-fee-proxy",
  },
  {
    year: "2026",
    title: "TheKitty",
    context: "2nd place (Gnosis Circles hackathon)",
    body: "A six-week detour into the Circles ecosystem on Gnosis: on-chain group pots that grew into a small services marketplace, with a recommender built on the Circles trust graph. It finished 2nd overall, my first hackathon placement.",
    link: "/projects/thekitty",
  },
  {
    year: "2026",
    title: "Hourglass",
    context: "Value delegation",
    body: "Deeper into value delegation with intuition.box: a non-custodial system where a beneficiary pulls their revenue directly at the source, from the account that pays them, via the MetaMask Delegation Framework (ERC-7710). We took an automated, agent-run version to ETHGlobal Lisbon, then cut it to keep the product to one thing: bounded payments.",
    link: "/projects/ourglass",
  },
  {
    year: "2026",
    title: "Liquid Democracy",
    context: "Mission delivered (intuition.box)",
    body: "Delegating a vote by domain, with the Intuition knowledge graph deciding what a domain covers: add a sub-domain and every delegation already signed reaches it. Anchored at the protocol level (ERC-7710 + the curated graph) and built to plug into any DAO running OpenZeppelin's Governor, nothing forked. The same delegation thread as Hourglass, pointed at voting.",
    link: "/projects/liquid-democracy",
  },
  {
    year: "2026",
    title: "Loka",
    context: "Music, full circle",
    body: "The sound work kept running alongside the code and brought in a new client: Loka, a board game built around meditation. I'm designing their companion app, the place where all the audio plays and the guidance happens.",
    link: "/projects/loka",
  },
  {
    year: "2026",
    title: "Transubtil Records",
    context: "Music, for the label",
    body: "I rebuilt the site of Transubtil Records, the psytrance label I'm part of: showcase, artist booking, the whole catalogue, and a release watcher that turns a Bandcamp notification into a newsletter draft. The first time my two worlds shipped as one thing for my own people.",
    link: "/projects/transubtil-records",
  },
  {
    year: "2026",
    title: "MoodzFilter",
    context: "First VST",
    body: "Back to where it started: building my own sound tools, this time in C++. MoodzFilter is a multi-model filter with drive and a tempo-synced LFO, made for my own productions, with the same agentic method I use on ARP.",
    link: "/projects/moodzfilter",
  },
  {
    year: "2026",
    title: "ARP, rebuilt",
    context: "From hackathon MVP to something you can install",
    body: "A full rebuild of the reputation idea around one moment: the second before an agent installs a tool or pays an endpoint. It ships as a Claude Code plugin, an npm package and a hosted MCP server, on Intuition testnet. Next step: results written by people who aren't me.",
    link: "/projects/arp",
  },
  {
    year: "2026",
    title: "intuition.box DAO",
    context: "Delegated voting, with a team",
    body: "Liquid Democracy moves from proof of concept to an app members will use: lend your vote on a weekly quest, keep the position and the right to revoke. I built the delegation side of Quest, from the Solidity caveat to the screens, and I'm now lead developer on Mission 11, the next stage of the app.",
    link: "/projects/intuition-box-dao",
  },
];
