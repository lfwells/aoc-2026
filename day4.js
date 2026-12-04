import run from "./boilerplate.js";
import { sum } from "./utils.js";

run(4, (input) => 
{
    var lines = input.split("\n").map(l => l.split("")).map(process);
    var part1 = sum(lines);
    console.log({lines, part1});
    
    
});

function process(line)
{
    for (var size = 1; size < line.length; size++)
    {
        var patterns = {};
        var i = 0;
        while(i < line.length)
        {
            var x = Math.floor(i / size);
            if (patterns[x] == undefined) patterns[x] = "";
            patterns[x] += line[i];
            i++;
        }


        var all = new Set(Object.values(patterns));

        //if the size is 2 then quit,we got it
            if (all.size == 2) return all.values().next().value.length;
        
    }
    return 0;
}


//8288 too high