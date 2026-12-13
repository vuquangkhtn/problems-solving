// https://www.hackerrank.com/challenges/bear-and-steady-gene/problem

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
 * Complete the 'steadyGene' function below.
 *
 * The function is expected to return an INTEGER.
 * The function accepts STRING gene as parameter.
 */
interface KeyPair {
  [key: string]: number;
}

export function steadyGene(gene: string): number {
  // Write your code here
  if (gene.length % 4 !== 0) return -1;

  const geneCount: KeyPair = gene.split('').reduce<Record<string, number>>((acc, val) => {
    if (!acc[val]) {
      acc[val] = 0;
    }
    acc[val]++;
    return acc;
  }, {});

  const hasMatchedRequirements = (currentCount: KeyPair, requirements: KeyPair): boolean => {
    for (const key in requirements) {
      if (requirements[key] > currentCount[key]) {
        return false;
      }
    }

    return true;
  };

  // excess chars -> we need to move all to 0 for expected gene
  const requirements: KeyPair = {};
  const expectedGene = gene.length / 4;
  for (const key in geneCount) {
    const val = geneCount[key] - expectedGene;
    if (val > 0) {
      requirements[key] = val;
    }
  }

  // console.log(requirements)
  let left = 0,
    right = 0,
    min = gene.length;
  const count: KeyPair = { A: 0, G: 0, C: 0, T: 0 };
  // Once `right` reaches the end, keep shrinking: the smallest window may end at the last character.
  while (left <= right && (right < gene.length || hasMatchedRequirements(count, requirements))) {
    if (!hasMatchedRequirements(count, requirements)) {
      count[gene[right]] = (count[gene[right]] || 0) + 1;
      right++;
    } else {
      if (right - left < min) {
        min = right - left;
      }
      count[gene[left]]--;
      left++;
    }
  }
  return min;
}

function main() {
  // HackerRank sets OUTPUT_PATH; locally fall back to stdout so `node file.ts < input` works.
  const ws: Writable = process.env['OUTPUT_PATH']
    ? createWriteStream(process.env['OUTPUT_PATH'])
    : process.stdout;
  // The first line only states n, which the next line already implies; it still has to be consumed.
  readLine();

  const gene: string = readLine();

  const result: number = steadyGene(gene);

  ws.write(result + '\n');

  ws.end();
}
