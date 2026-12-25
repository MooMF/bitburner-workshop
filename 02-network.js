/** @param {NS} ns */
export async function main(ns) {
    const found = new Set(ns.scan("home"));
    for (const host of [...found]) {
        for (const neighbour of ns.scan(host)) {
            if (neighbour !== "home") found.add(neighbour);
        }
    }
    ns.tprint([...found].sort().join(", "));
    ns.tprint("Servers found: " + found.size);
}
