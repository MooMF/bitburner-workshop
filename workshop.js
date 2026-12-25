/** @param {NS} ns */
export async function main(ns) {
    const lessons = [
        {id:"01", file:"01-neighbours.js", title:"Count each server once",
         problem:"A two-hop scan returns a list and a count. Can the same server appear more than once? Make each hostname appear once, excluding home. Keep the same two-hop scope.",
         success:"For a network home—A, home—B, A—B, A—C, the result contains A, B, C exactly once and reports 3.",
         hints:["Compare the printed names, not just the count.", "What property distinguishes a server from a route to a server?"]},
        {id:"02", file:"02-network.js", title:"Discover the whole network",
         problem:"The report avoids duplicate names, but only explores a limited depth. Discover every reachable server from home, even if there are cycles. Do not include home in the count.",
         success:"For home—A—B—C—D, report all four other servers. A cycle must not hang the script. Aim to scan each host at most once.",
         hints:["Try a network with a server more than two links away.", "Keep track of hosts that still need exploring, separately from those already explored."]},
        {id:"03", file:"03-capacity.js", title:"Interpret the RAM dashboard",
         problem:"The report displays each machine and a fleet utilisation figure. Compare that figure with total used RAM divided by total available RAM. The fleet includes home and its direct neighbours only.",
         success:"With 8/8 GB and 0/32 GB, the fleet reports 20.00%, not 50.00%. A zero-RAM server must not produce NaN.",
         hints:["Recalculate the percentage using the printed totals.", "An average of percentages assumes equal capacity."]},
        {id:"04", file:"04-report.js", title:"Preserve diagnostic data",
         problem:"The report prints JSON in its normal mode but fails with --large. Make both modes produce valid JSON while preserving all digits of the large counter.",
         success:"Run with and without --large. The normal counter stays a number; the large counter can be represented as a decimal string containing exactly 9007199254740993.",
         hints:["Read the error and identify the type that causes it.", "Consider how JSON.stringify can transform values while encoding them."]},
        {id:"05", file:"05-sampling.js", title:"Reduce redundant diagnostic work",
         problem:"The report takes three snapshots. Assuming no servers are upgraded during these four seconds, reduce repeated capacity reads without reducing the freshness of usage readings.",
         success:"For N hosts, keep three samples and 3N usage reads, but reduce capacity reads to N. Compare the log counters before and after; explain when cached capacity would become stale.",
         hints:["Which input can change between samples, and which is assumed stable for this exercise?", "Look for work that can move outside the sampling loop."]},
    ];
    const root = "https://raw.githubusercontent.com/MooMF/bitburner-workshop/main/";
    const [id, option, level] = ns.args.map(String);
    if (!id) {
        ns.tprint("BITBURNER WORKSHOP — choose an investigation");
        for (const l of lessons) ns.tprint(l.id + " — " + l.title);
        ns.tprint("run workshop.js <id>");
        ns.tprint("run workshop.js <id> --hint 1   (or 2)");
        return;
    }
    const lesson = lessons.find(l => l.id === id.padStart(2, "0"));
    if (!lesson) { ns.tprint("Unknown lesson. Run workshop.js to list exercises."); return; }
    if (option === "--hint") {
        const i = Number(level) - 1;
        ns.tprint(lesson.hints[i] ?? "Choose hint 1 or 2.");
        return;
    }
    if (option) { ns.tprint("Unknown option. Use --hint 1 or --hint 2."); return; }
    const file = "workshop-" + lesson.file;
    ns.tprint(lesson.title);
    ns.tprint(lesson.problem);
    ns.tprint("Copy these commands in Terminal; choose a new filename if already edited.");
    ns.tprint("wget " + root + lesson.file + " " + file);
    ns.tprint("run " + file);
    if (lesson.id === "04") ns.tprint("run " + file + " --large");
    ns.tprint("nano " + file);
    ns.tprint("Success: " + lesson.success);
    ns.tprint("Optional hint: run workshop.js " + lesson.id + " --hint 1");
}
