import path from "node:path";
import fs from "node:fs/promises";

// Type for a city CEP range from the list.txt file
type City = {
  city: string;
  startCEP: string;
  endCEP: string;
};

// Use path to make list.txt an absolute file path
const LIST_FILE = path.resolve("list.txt");

// Read the input file as a UTF-8 string
const fileContent = await fs.readFile(LIST_FILE, "utf-8");

// Split fileContent into lines and remove extra whitespace
const fileLines = fileContent
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line !== "");

const cityRanges: City[] = [];

const separatorIndex = fileLines.indexOf("--");

if (separatorIndex === -1) {
  throw new Error("Separator '--' not found.");
}

const searchedCep = fileLines[separatorIndex + 1];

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

function findCityByCEP(CEP: string) {
  if (!CEP) {
    throw new Error("CEP não informado");
  }

  const cepNumber = Number(CEP);

  const foundCity = cityRanges.find((city) => {
    if (
      cepNumber >= Number(city.startCEP) &&
      cepNumber <= Number(city.endCEP)
    ) {
      return city;
    }
  });

  if (!foundCity) {
    throw new Error("Cidade não encontrada");
  }

  return foundCity.city;
}

console.log(`O CEP procurado pertence à cidade: ${findCityByCEP(searchedCep)}`);
