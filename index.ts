import path from "node:path";
import fs from "node:fs/promises";

// Type for a city CEP range from the list.txt file
type City = {
  city: string;
  startCEP: string;
  endCEP: string;
};

// Use path to make list.txt an absolut file path
const LIST_FILE = path.resolve("list.txt");

// Read file and return content as string
const fileContent = await fs.readFile(LIST_FILE, "utf-8");

// Split fileContent into lines and remove extra whitespace
const fileLines = fileContent.split("\n").map((line) => line.trim());

const cityRanges: City[] = [];

for (const line of fileLines) {
  if (line === "--") {
    break;
  }

  const [city, startCEP, endCEP] = line.split(",");

  if (!city || !startCEP || !endCEP) {
    continue;
  }

  cityRanges.push({
    city,
    startCEP,
    endCEP,
  });
}

console.log(cityRanges);
