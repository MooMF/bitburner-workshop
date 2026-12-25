/** @param {NS} ns */
export async function main(ns) {
    const hosts = ["home", ...ns.scan("home")];
    let totalRam = 0, usedRam = 0, sumPercent = 0, count = 0;
    for (const host of hosts) {
        const max = ns.getServerMaxRam(host);
        const used = ns.getServerUsedRam(host);
        if (max <= 0) continue;
        ns.tprint(host + ": " + used + "/" + max + " GB");
        totalRam += max;
        usedRam += used;
        sumPercent += 100 * used / max;
        count++;
    }
    ns.tprint("Total: " + usedRam + "/" + totalRam + " GB");
    ns.tprint("RAM utilisation: " + (count ? sumPercent / count : 0).toFixed(2) + "%");
}
