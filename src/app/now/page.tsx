import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Now",
  description: "What I'm working on right now.",
};

// Edit this page often: it's the pulse of the site.
export default function NowPage() {
  return (
    <PageShell eyebrow="Updated: December 2026" title="Right now">
      <div className="prose">
        <p>What I'm working on at the moment. Updated whenever the focus shifts.</p>

        <h2>Main focus</h2>
        <ul>
          <li>
            <strong>intuition.box DAO</strong>: I'm lead developer on Mission 11, building the DAO's app with a team. It follows my work on Quest, the weekly quests, where I built the delegated voting. Lend your vote to someone you trust, keep the position and the right to revoke. It works on Intuition testnet, and contributions are open. <a href="https://github.com/intuition-box/DAO">The repo</a>.
          </li>
          <li>
            <strong>ARP</strong>: the public pulse for tools and autonomous agents. You can install it in Claude Code, and it runs on Intuition testnet. I'm looking for the first people to try it and tell me what's wrong with it. <a href="https://arp.intuition.box">Try it</a>.
          </li>
        </ul>

        <h2>Recently shipped</h2>
        <ul>
          <li>
            <strong>ARP 0.0.11</strong>: npm package, Claude Code plugin, hosted MCP server, and a record of what happened after paid x402 calls.
          </li>
          <li>
            <strong>TrackHunter</strong>: BPM, key and Camelot code for each track, and better Bandcamp matching.
          </li>
          <li>
            <strong>Optimeca</strong>: a redesign of the site I built for a friend's engine-tuning business. <a href="https://optimeca.org">optimeca.org</a>.
          </li>
          <li>
            <strong>Liquid Democracy</strong>: Mission 10 for the intuition.box DAO, and the base for the delegated voting above. <a href="/journal/liquid-democracy-graph-scoped-delegation">The write-up</a>.
          </li>
        </ul>

        <h2>Writing elsewhere</h2>
        <ul>
          <li>
            <a href="https://dev.to/wieedze/twenty-one-payers-and-fourteen-of-them-were-the-seller-83e">Twenty-one payers, and fourteen of them were the seller</a> (dev.to, December 2026)
          </li>
          <li>
            <a href="https://dev.to/wieedze/your-agent-cant-approve-its-own-raise-4nnf">Your agent can't approve its own raise</a> (dev.to, November 2026)
          </li>
          <li>
            <a href="https://dev.to/wieedze/why-does-no-agent-remember-what-worked-5hbl">Why does no agent remember what worked?</a> (dev.to, November 2026)
          </li>
        </ul>

        <h2>In the background</h2>
        <ul>
          <li>
            Sofia. MoodzFilter, my first VST, with its drive and LFO in place. Loka, the audio companion for a meditation board game. Hourglass, cut back to payments and getting ready for more chains. The Intuition FeeProxy, and music production as Radikal Moodz.
          </li>
        </ul>
      </div>
    </PageShell>
  );
}
