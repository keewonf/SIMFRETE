import path from "node:path";
import fs from "node:fs/promises";

type City = {
  city: string;
  startCEP: string;
  endCEP: string;
};

const LIST_FILE = path.resolve("list.txt");

const file = await readFile(LIST_FILE);
const fileLines = parseFileLines(file);
const cityRanges = parseCityRanges(fileLines);
const searchedCEP = extractSearchedCEP(fileLines);

console.log(
  `O CEP procurado pertence à cidade: ${findCityByCEP(cityRanges, searchedCEP)}`,
);

// Functions
async function readFile(file: string): Promise<string> {
  return fs.readFile(file, "utf-8");
}

function parseFileLines(file: string): string[] {
  return file
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");
}

function parseCityRanges(lines: string[]): City[] {
  const cityRanges: City[] = [];

  for (const line of lines) {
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
  return cityRanges;
}

function extractSearchedCEP(lines: string[]): string {
  const separatorIndex = lines.indexOf("--");

  if (separatorIndex === -1) {
    throw new Error("Separator '--' not found.");
  }

  const searchedCEP = lines[separatorIndex + 1];

  if (!searchedCEP) {
    throw new Error("CEP not found after separator.");
  }

  return searchedCEP;
}

function findCityByCEP(cities: City[], CEP: string) {
  if (!CEP) {
    throw new Error("CEP não informado");
  }

  const cepNumber = Number(CEP);

  const foundCity = cities.find(
    (city) =>
      cepNumber >= Number(city.startCEP) && cepNumber <= Number(city.endCEP),
  );

  if (!foundCity) {
    throw new Error("Cidade não encontrada");
  }

  return foundCity.city;
}
