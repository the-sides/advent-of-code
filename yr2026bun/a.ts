const input = await Bun.file(import.meta.dir + "/input.txt").text();

// Solve Part A using input.
const lines = input.split('\n').map(Number).sort();
const count: Record<number, number> = {}
for (let line of lines) {
    if (!count[line]) count[line] = 1
    else count[line]++
}
const endValues: number[] = Object.values(count).sort().reverse().slice(0,3)
console.log(endValues)

const picked: number[] = [] 
let rv = 1
for (let line of lines) {
    if(endValues.includes(count[line] as number) && !picked.includes(line)){
        picked.push(line)
        console.log(line)
        rv *= line
    }
}
console.log(rv)