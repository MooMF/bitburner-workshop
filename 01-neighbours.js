/** @param {NS} ns */
export async function main(ns) {
    const first = ns.scan("home");
    const found = [...first];
    for (const host of first) {
        for (const neighbour of ns.scan(host)) {
            if (neighbour !== "home") found.push(neighbour);
        }
    }
    ns.tprint(found.join(", "));
    ns.tprint("Servers found: " + found.length);
}
