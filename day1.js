import run from "./boilerplate.js";
import { parseInts, sum } from "./utils.js";

run(1, (input) => 
{
    var part1 = 0;
    var part2 = 0;
    
    var lines = parseInts(input.split("\n"));

    //just make a dictionary of counts
    var counts = {}
    lines.forEach((i,key) => {
        if (counts[i]) counts[i]++;
        else counts[i] = 1;
    });

    //sort the dictionary by values (counts)
    var pairs = Object.entries(counts);
    pairs.sort((a,b) => b[1] - a[1]);

    //simple multiplication for first and last three
    part1 = pairs[0][0] * pairs[1][0] * pairs[2][0];
    part2 = pairs[pairs.length-1][0] * pairs[pairs.length-2][0] * pairs[pairs.length-3][0];

    console.log({lines, pairs, part1, part2});
});