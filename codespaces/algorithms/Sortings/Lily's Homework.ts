// problem: https://www.hackerrank.com/challenges/lilys-homework/problem

'use strict';

import { createWriteStream } from 'fs';
import type { Writable } from 'stream';
process.stdin.resume();
process.stdin.setEncoding('utf-8');

let inputString: string = '';
let inputLines: string[] = [];
let currentLine: number = 0;

process.stdin.on('data', function (inputStdin: string): void {
  inputString += inputStdin;
});

process.stdin.on('end', function (): void {
  inputLines = inputString.split('\n');
  inputString = '';

  main();
});

function readLine(): string {
  return inputLines[currentLine++];
}

/*
 * Complete the 'lilysHomework' function below.
 *
 * The function is expected to return an INTEGER.
 * The function accepts INTEGER_ARRAY arr as parameter.
 */

export function lilysHomework(arr: number[]): number {
  // Write your code here
  const desc = [...arr].sort((a, b) => b - a);
  const asc = [...arr].sort((a, b) => a - b);

  const countSwap = (currentArr: number[], finalArr: number[]): number => {
    const valuePositions = currentArr.reduce<Record<number, number>>((acc, val, index) => {
      acc[val] = index;
      return acc;
    }, {});

    let count = 0;
    for (let i = 0; i < currentArr.length; i++) {
      const currentVal = currentArr[i];
      const correctVal = finalArr[i];
      if (currentVal !== correctVal) {
        const swappedPos = valuePositions[correctVal];
        // swap
        [currentArr[i], currentArr[swappedPos]] = [currentArr[swappedPos], currentArr[i]];
        // update store
        valuePositions[currentVal] = swappedPos;
        valuePositions[correctVal] = i;
        count++;
      }
    }

    return count;
  };

  return Math.min(countSwap([...arr], desc), countSwap([...arr], asc));
}

function main() {
  // HackerRank sets OUTPUT_PATH; locally fall back to stdout so `node file.ts < input` works.
  const ws: Writable = process.env['OUTPUT_PATH']
    ? createWriteStream(process.env['OUTPUT_PATH'])
    : process.stdout;
  // The first line only states n, which the next line already implies; it still has to be consumed.
  readLine();

  const arr: number[] = readLine()
    .replace(/\s+$/g, '')
    .split(' ')
    .map((arrTemp) => parseInt(arrTemp, 10));

  const result: number = lilysHomework(arr);

  ws.write(result + '\n');

  ws.end();
}
