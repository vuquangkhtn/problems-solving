// https://www.hackerrank.com/challenges/sherlock-and-anagrams/problem?isFullScreen=true

'use strict';

import * as fs from 'fs';
import type { Writable } from 'stream';

process.stdin.resume();
process.stdin.setEncoding('utf-8');

let inputString = '';
let inputLines: string[] = [];
let currentLine = 0;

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

function getAllSubstrings(str: string): string[] {
  const result: string[] = [];

  for (let i = 0; i < str.length; i++) {
    for (let j = i + 1; j < str.length + 1; j++) {
      result.push(str.slice(i, j));
    }
  }
  return result;
}

function isAnagram(str1: string, str2: string): boolean {
  const hist: Record<string, number> = {};

  for (let i = 0; i < str1.length; i++) {
    const char = str1[i];
    if (hist[char]) {
      hist[char]++;
    } else {
      hist[char] = 1;
    }
  }

  for (let j = 0; j < str2.length; j++) {
    const char = str2[j];
    if (hist[char]) {
      hist[char]--;
    } else {
      return false;
    }
  }

  return true;
}

function countAnagrams(currentIndex: number, arr: string[]): number {
  const currentElement = arr[currentIndex];
  const arrRest = arr.slice(currentIndex + 1);
  let counter = 0;

  for (let i = 0; i < arrRest.length; i++) {
    if (currentElement.length === arrRest[i].length && isAnagram(currentElement, arrRest[i])) {
      counter++;
    }
  }

  return counter;
}

/*
 * Complete the 'sherlockAndAnagrams' function below.
 *
 * The function is expected to return an INTEGER.
 * The function accepts STRING s as parameter.
 */

export function sherlockAndAnagrams(s: string): number {
  const duplicatesCount = s.split('').filter((v, i) => s.indexOf(v) !== i).length;

  if (!duplicatesCount) return 0;
  let anagramsCount = 0;

  const arr = getAllSubstrings(s);

  for (let i = 0; i < arr.length; i++) {
    anagramsCount += countAnagrams(i, arr);
  }

  return anagramsCount;
}

function main() {
  // HackerRank sets OUTPUT_PATH; locally fall back to stdout so `node file.ts < input` works.
  const ws: Writable = process.env['OUTPUT_PATH']
    ? fs.createWriteStream(process.env['OUTPUT_PATH'])
    : process.stdout;

  const q = parseInt(readLine().trim(), 10);

  for (let qItr = 0; qItr < q; qItr++) {
    const s = readLine();

    const result = sherlockAndAnagrams(s);

    ws.write(result + '\n');
  }

  ws.end();
}
