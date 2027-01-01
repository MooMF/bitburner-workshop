import {test} from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
async function run(file, overrides) {
    const code = await readFile(new URL("./" + file, import.meta.url), "utf8");
    const {main} = await import("data:text/javascript;base64," + Buffer.from(code).toString("base64"));
    const output = [];
    await main({args: [], tprint: s => output.push(String(s)), ...overrides});
    return output;
}
test("01: duplicate server observed in a two-hop cyclic fixture", async () => {
    const graph = {home:["A","B"], A:["home","B","C"], B:["home","A"], C:["A"]};
    const output = await run("01-neighbours.js", {scan: h => graph[h]});
    assert.equal(output.at(-1), "Servers found: 5");
    assert.equal(new Set(output[0].split(", ")).size, 3);
});
test("02: two-hop report misses the distant host", async () => {
    const graph = {home:["A"], A:["home","B"], B:["A","C"], C:["B","D"], D:["C"]};
    const output = await run("02-network.js", {scan: h => graph[h]});
    assert.deepEqual(output, ["A, B", "Servers found: 2"]);
});
test("03: equal weighting misrepresents heterogeneous RAM", async () => {
    const output = await run("03-capacity.js", {
        scan: () => ["B","empty"],
        getServerMaxRam: h => ({home:8,B:32,empty:0})[h],
        getServerUsedRam: h => h === "home" ? 8 : 0
    });
    assert.deepEqual(output.slice(-2), ["Total: 8/40 GB", "RAM utilisation: 50.00%"]);
});
test("04: normal report works but large counter is rejected", async () => {
    const ns = {getHostname:()=>"home", getServerMaxRam:()=>8};
    assert.equal(JSON.parse((await run("04-report.js", ns))[0]).counter, 42);
    assert.match((await run("04-report.js", {...ns,args:["--large"]}))[0], /^Report failed:/);
});
test("05: three samples repeat stable capacity calls", async () => {
    let capacityReads = 0, usageReads = 0;
    const output = await run("05-sampling.js", {
        scan: () => ["B"],
        getServerMaxRam: () => { capacityReads++; return 8; },
        getServerUsedRam: () => ++usageReads,
        sleep: async () => {},
    });
    assert.equal(capacityReads, 6);
    assert.equal(usageReads, 6);
    assert.deepEqual(output, ["Sample 1: 3/16 GB", "Sample 2: 7/16 GB", "Sample 3: 11/16 GB", "Capacity reads: 6; Usage reads: 6"]);
});
test("guide: exercise list, explicit hints and download instructions", async () => {
    const code = await readFile(new URL("./workshop.js", import.meta.url), "utf8");
    const {main} = await import("data:text/javascript;base64," + Buffer.from(code).toString("base64"));
    async function call(args) {
        const lines = [];
        await main({args, tprint:s => lines.push(s)});
        return lines.join("\n");
    }
    assert.match(await call([]), /05 — Reduce redundant diagnostic work/);
    assert.match(await call([1]), /wget .*01-neighbours.js workshop-01-neighbours.js/);
    assert.match(await call(["04"]), /run workshop-04-report.js --large/);
    assert.match(await call(["05","--hint",1]), /Which input can change/);
    assert.match(await call(["01"]), /You do not need to know JavaScript yet/);
    assert.match(await call(["01","--hint",3]), /Worked explanation \(solution spoilers\)/);
    assert.doesNotMatch(await call(["01"]), /const found = new Set\(first\)/);
    const pages = {"01":"01-neighbours.md", "02":"02-network.md", "03":"03-capacity.md", "04":"04-report.md", "05":"05-sampling.md"};
    for (const id of Object.keys(pages)) {
        const expected = "https://github.com/MooMF/bitburner-workshop/blob/main/answers-spoilers/" + pages[id];
        assert.ok((await call([id,"--hint",3])).includes(expected));
        const answer = await readFile(new URL("./answers-spoilers/" + pages[id], import.meta.url), "utf8");
        assert.match(answer, /<summary>Reveal worked answer \(spoilers\)<\/summary>/);
        assert.match(answer, /<\/details>/);
        for (const args of [[id], [id,"--hint",1], [id,"--hint",2]]) {
            assert.doesNotMatch(await call(args), /answers-spoilers|workshop-solutions/);
        }
        for (const level of [1,2,3]) {
            assert.doesNotMatch(await call([id,"--hint",level]), /Choose hint/);
        }
        assert.match(await call([id,"--hint",4]), /Choose hint 1, 2 or 3/);
    }
    assert.doesNotMatch(await call([]), /answers-spoilers|workshop-solutions/);
    assert.match(await call(["99"]), /Unknown lesson/);
});
