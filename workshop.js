/** @param {NS} ns */
export async function main(ns) {
    const lessons = [
        {id:"01", file:"01-neighbours.js", title:"Count each server once",
         problem:"A server is an in-game computer; its hostname is its unique name. A hop is one connection between computers. This program looks up to two hops away from home. Its list can contain the same name twice. Make each name appear once, without counting home or searching farther.",
         learning:"You do not need to know JavaScript yet. A script is a text file of instructions. Read the code from top to bottom: const gives a value a name; ns.scan asks the game for neighbouring names; for repeats instructions for each name; ns.tprint prints text to the Terminal.",
         success:"For a network home—A, home—B, A—B, A—C, the result contains A, B, C exactly once and reports 3.",
         hints:["Run the script. Look for a name repeated in its printed list. If your game has no duplicates yet, imagine home connects to A and B, and A also connects to B. The program can add B twice. Open the file with nano and look for the line with found.push(neighbour): push adds a name even if it is already in the list.", "JavaScript has two kinds of collections useful here: an Array can contain repeats; a Set keeps just one copy of each value. Replace the array called found with a Set created from first. A Set uses add to insert a value, and size to count its values. JavaScript can turn a Set back into an array with [...found] for printing.", "Make these four edits (leave the rest alone): const found = [...first]; becomes const found = new Set(first); then found.push(neighbour) becomes found.add(neighbour); found.join becomes [...found].join; found.length becomes found.size. Save, return to Terminal and run the same script again."]},
        {id:"02", file:"02-network.js", title:"Discover the whole network",
         problem:"The report avoids duplicate names, but only explores a limited depth. Discover every reachable server from home, even if there are cycles. Do not include home in the count.",
         success:"For home—A—B—C—D, report all four other servers. A cycle must not hang the script. Aim to scan each host at most once.",
         learning:"Build on the Set from exercise 01. A loop can work through a list of jobs; adding new jobs gives it more work to do.",
         hints:["Draw home connected to A, A to B, B to C. Trace the existing loop. Which computers does it actually ask for neighbours? What happens to C?", "Keep two collections: the names already seen (a Set) and a list of computers still to explore. Start both with home. Only add a new computer if the Set does not already contain it.", "Try this plan in JavaScript: start a queue with home, and loop over it using an index from 0 until the end. As you scan each computer, add unseen neighbours to both the Set and the queue. The queue can grow during the loop. Remove home from the final count."]},
        {id:"03", file:"03-capacity.js", title:"Interpret the RAM dashboard",
         problem:"The report displays each machine and a fleet utilisation figure. Compare that figure with total used RAM divided by total available RAM. The fleet includes home and its direct neighbours only.",
         success:"With 8/8 GB and 0/32 GB, the fleet reports 20.00%, not 50.00%. A zero-RAM server must not produce NaN.",
         learning:"Read the output like a diagnostic dashboard. Decide which quantity the percentage is supposed to measure.",
         hints:["Imagine one small server is full and a much larger one is empty. Should they each contribute equally to the fleet percentage?", "Compare the total used and total available RAM lines with the reported percentage. Which measurement answers the question?", "Calculate utilisation from the combined totals, not the per-host percentages. What should happen when the total capacity is zero?"]},
        {id:"04", file:"04-report.js", title:"Preserve diagnostic data",
         problem:"The report prints JSON in its normal mode but fails with --large. Make both modes produce valid JSON while preserving all digits of the large counter.",
         success:"Run with and without --large. The normal counter stays a number; the large counter can be represented as a decimal string containing exactly 9007199254740993.",
         learning:"An error message is evidence. Isolate the input that causes the failure before changing the report.",
         hints:["Compare the successful and unsuccessful runs. Which property changes, and what does the error say about its type?", "Can the failing value be represented without throwing away any digits?", "Investigate the optional arguments of JSON.stringify. What would let you handle one value type differently from the others?"]},
        {id:"05", file:"05-sampling.js", title:"Reduce redundant diagnostic work",
         problem:"The report takes three snapshots. Assuming no servers are upgraded during these four seconds, reduce repeated capacity reads without reducing the freshness of usage readings.",
         success:"For N hosts, keep three samples and 3N usage reads, but reduce capacity reads to N. Compare the log counters before and after; explain when cached capacity would become stale.",
         learning:"Use a before-and-after measurement. Faster is not better if the output is stale or incorrect.",
         hints:["Which input can change between samples, and which is assumed stable for this exercise?", "Which of the counters measures work that is not producing new information?", "Find the boundary between invariant and changing state. Change where the invariant is obtained, then compare both counters and the sample values."]},
    ];
    const root = "https://raw.githubusercontent.com/MooMF/bitburner-workshop/main/";
    const [id, option, level] = ns.args.map(String);
    if (!id) {
        ns.tprint("BITBURNER WORKSHOP — choose an investigation");
        ns.tprint("New to coding? Start with 01. Later investigations require more independent reasoning.");
        for (const l of lessons) ns.tprint(l.id + " — " + l.title);
        ns.tprint("run workshop.js <id>");
        ns.tprint("Optional hints: run workshop.js <id> --hint 1  (then 2 or 3)");
        return;
    }
    const lesson = lessons.find(l => l.id === id.padStart(2, "0"));
    if (!lesson) { ns.tprint("Unknown lesson. Run workshop.js to list exercises."); return; }
    if (option === "--hint") {
        const i = ["1", "2", "3"].indexOf(level);
        ns.tprint(lesson.hints[i] ?? "Choose hint 1, 2 or 3.");
        return;
    }
    if (option) { ns.tprint("Unknown option. Use --hint 1, --hint 2 or --hint 3."); return; }
    const file = "workshop-" + lesson.file;
    ns.tprint(lesson.title);
    ns.tprint(lesson.problem);
    ns.tprint(lesson.learning);
    ns.tprint("In Terminal, download the starter only if you do not already have it. Never overwrite your edited work.");
    ns.tprint("wget " + root + lesson.file + " " + file);
    ns.tprint("run " + file);
    if (lesson.id === "04") ns.tprint("run " + file + " --large");
    ns.tprint("nano " + file);
    if (lesson.id === "01") {
        ns.tprint("nano opens the script editor. Read the code and use the hints. Change only the parts you intend to change. Save the file, return to Terminal, and run " + file + " again.");
        ns.tprint("A typo may cause an error. Read the message, check the edited line, fix it and try again. That is debugging.");
    }
    ns.tprint("Success: " + lesson.success);
    ns.tprint("Optional hints (1 = observation, 2 = concept, 3 = strongest): run workshop.js " + lesson.id + " --hint 1");
}
