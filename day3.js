import run from "./boilerplate.js";
import { sum } from "./utils.js";

run(3, (input) => 
{
    var world = input.split("\n").map(l => l.split(""));
    var part1 = 0;

    var width = world[0].length;
    var height = world.length;

    //find all marks
    for (var y = 0; y < height; y++)
    {
        for (var x = 0; x < width; x++)
        {
            if (isMark(x,y,world))
            {
                //check if this mark is the top-left of a square -- but don't need to go beyond bounds
                var size = 1;
                for (var i = 1; i < width-x; i++)
                {
                    var isSquare = checkSquare(x,y,size,world);
                    console.log({x,y,size,isSquare});
                    if (isSquare) part1++;
                    size++;
                }
            }
        }
    }

    console.log({part1});

});

function get(x,y, world)
{
    if (y >= world.length || x >= world[y].length || y < 0 || x < 0) return false;
    return world[y][x];
}
function isMark(x,y, world)
{
    return get(x,y, world) == "#";
}
function checkSquare(leftX,topY,size,world)
{
    return  isMark(leftX,topY,world) &&
            isMark(leftX+size,topY,world) &&
            isMark(leftX,topY+size,world) &&
            isMark(leftX+size,topY+size,world);
}
