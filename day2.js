import run from "./boilerplate.js";

run(2, (input) => 
{
    var waypoints = "roygbv".split("");
    var instructions = input.split("");

    var part1 = 0;
    var pointer = 0;

    //take each instruction and travese to next matching waypoint
    instructions.forEach(i => {

        //edgecase of already being on the matching waypoint
        if (waypoints[pointer] == i)
        {
            pointer = (pointer+1) % waypoints.length;
            part1++;
        }
        
        //traverse
        while(waypoints[pointer] != i)
        {
            pointer = (pointer+1) % waypoints.length;
            part1++;
        }
    });

    console.log({waypoints, instructions, part1});
});