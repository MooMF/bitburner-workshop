/** @param {NS} ns */
export async function main(ns) {
    const hosts = ["home", ...ns.scan("home")];
    let capacityReads = 0, usageReads = 0;
    for (let sample = 1; sample <= 3; sample++) {
        let total = 0, used = 0;
        for (const host of hosts) {
            total += ns.getServerMaxRam(host);
            capacityReads++;
            used += ns.getServerUsedRam(host);
            usageReads++;
        }
        ns.tprint("Sample " + sample + ": " + used + "/" + total + " GB");
        if (sample < 3) await ns.sleep(2000);
    }
    ns.tprint("Capacity reads: " + capacityReads + "; Usage reads: " + usageReads);
}
