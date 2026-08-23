/* Task 1: Five Classic Functions */

function fizzBuzz(n) {
  const results = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) results.push("FizzBuzz");
    else if (i % 3 === 0) results.push("Fizz");
    else if (i % 5 === 0) results.push("Buzz");
    else results.push(String(i));
  }
  return results;
}

function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

function isPalindrome(str) {
  const clean = str.toLowerCase();
  return clean === reverseString(clean);
}

function findLargest(arr) {
  let largest = arr[0];
  for (const num of arr) {
    if (num > largest) largest = num;
  }
  return largest;
}

function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (const char of str) {
    if (vowels.includes(char)) count++;
  }
  return count;
}

console.log(" TASK 1: Five Classic Functions ");
console.log(`fizzBuzz(15): ${fizzBuzz(15).join(", ")}`);
console.log(`fizzBuzz(5): ${fizzBuzz(5).join(", ")}`);

console.log(`reverseString("nairobi"): "${reverseString("nairobi")}"`);
console.log(`reverseString("mombasa"): "${reverseString("mombasa")}"`);

console.log(`isPalindrome("Racecar"): ${isPalindrome("Racecar")}`);
console.log(`isPalindrome("hello"): ${isPalindrome("hello")}`);

console.log(`findLargest([10, 45, 2, 67, 23]): ${findLargest([10, 45, 2, 67, 23])}`);
console.log(`findLargest([-5, -1, -20]): ${findLargest([-5, -1, -20])}`);

console.log(`countVowels("JavaScript"): ${countVowels("JavaScript")}`);
console.log(`countVowels("Nairobi"): ${countVowels("Nairobi")}`);
console.log("");

/* Task 2: Kenyan County Object */

const nairobiCounty = {
  name: "Nairobi",
  capital: "Nairobi City",
  population: 4397073,
  area: 696, // km²
  borders: ["Kiambu", "Machakos", "Kajiado"],
};

const mombasaCounty = {
  name: "Mombasa",
  capital: "Mombasa City",
  population: 1208333,
  area: 230, // km²
  borders: ["Kwale", "Kilifi"],
};

function formatPopulation(num) {
  return num.toLocaleString("en-US");
}

function displayCounty(county) {
  return `${county.name} County | Capital: ${county.capital} | Population: ${formatPopulation(
    county.population
  )} | Area: ${county.area} km²`;
}

function bordersString(county) {
  const { name, borders } = county;
  if (borders.length === 0) return `${name} has no bordering counties listed`;
  if (borders.length === 1) return `${name} borders ${borders[0]}`;
  const allButLast = borders.slice(0, -1).join(", ");
  const last = borders[borders.length - 1];
  return `${name} borders ${allButLast}, and ${last}`;
}

console.log(" TASK 2: Kenyan County Object ");
console.log(displayCounty(nairobiCounty));
console.log(bordersString(nairobiCounty));
console.log(`formatPopulation(4397073): ${formatPopulation(4397073)}`);
console.log("");
console.log(displayCounty(mombasaCounty));
console.log(bordersString(mombasaCounty));
console.log(`formatPopulation(1208333): ${formatPopulation(1208333)}`);
console.log("");

/* Task 3: Matatu Route System */

const routes = [
  { name: "Route 11 - Eastleigh", fare: 50, stops: ["CBD", "Pangani", "Eastleigh", "Mathare"] },
  { name: "Route 23 - Langata", fare: 80, stops: ["CBD", "Uhuru Gardens", "Langata", "Karen"] },
  { name: "Route 33 - Rongai", fare: 100, stops: ["CBD", "Langata", "Ongata Rongai", "Rimpa"] },
  { name: "Route 34 - South B", fare: 40, stops: ["CBD", "South B", "South C", "Nairobi West"] },
  { name: "Route 44 - Buruburu", fare: 50, stops: ["CBD", "Jogoo Road", "Hamza", "Buruburu"] },
  { name: "Route 46 - Donholm", fare: 60, stops: ["CBD", "Jogoo Road", "Donholm", "Kayole"] },
  { name: "Route 58 - Kikuyu", fare: 120, stops: ["CBD", "Westlands", "Kinoo", "Kikuyu"] },
  { name: "Route 100 - Githurai", fare: 70, stops: ["CBD", "Thika Road", "Roysambu", "Githurai"] },
  { name: "Route 125 - Thika", fare: 200, stops: ["CBD", "Thika Road", "Ruiru", "Juja", "Thika"] },
  { name: "Route 14 - Westlands", fare: 30, stops: ["CBD", "University Way", "Museum Hill", "Westlands"] },
];

function cheapestRoute(routeList) {
  let cheapest = routeList[0];
  for (const route of routeList) {
    if (route.fare < cheapest.fare) cheapest = route;
  }
  return cheapest;
}

function routesThroughStop(routeList, stop) {
  return routeList.filter((route) => route.stops.includes(stop));
}

function journeyFare(routeList, routeNames) {
  let total = 0;
  for (const rName of routeNames) {
    const found = routeList.find((r) => r.name === rName);
    if (found) total += found.fare;
  }
  return total;
}

console.log(" TASK 3: Matatu Route System ");
const cheapest = cheapestRoute(routes);
console.log(`Cheapest: ${cheapest.name} at KES ${cheapest.fare}`);

const westlandsRoutes = routesThroughStop(routes, "Westlands");
console.log(`Routes through Westlands: ${westlandsRoutes.map((r) => r.name).join(", ")}`);

const cbdRoutes = routesThroughStop(routes, "CBD");
console.log(`Routes through CBD: ${cbdRoutes.length} routes (every route passes through CBD)`);

const fare = journeyFare(routes, ["Route 14 - Westlands", "Route 58 - Kikuyu"]);
console.log(`Journey fare (Westlands → Kikuyu): KES ${fare}`);
console.log("");

/* Bonus Challenge: numberToWords */

function numberToWords(amount) {
  if (amount === 0) return "zero shillings";

  const ones = [
    "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
    "seventeen", "eighteen", "nineteen",
  ];
  const tens = [
    "", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety",
  ];

  // Converts a number from 0-999 into words (no "shillings" suffix, no trailing "and" handling for outer scope)
  function convertBelowThousand(n) {
    let result = "";
    const hundredsDigit = Math.floor(n / 100);
    const remainder = n % 100;

    if (hundredsDigit > 0) {
      result += `${ones[hundredsDigit]} hundred`;
    }

    if (remainder > 0) {
      let remainderWords = "";
      if (remainder < 20) {
        remainderWords = ones[remainder];
      } else {
        const tensDigit = Math.floor(remainder / 10);
        const onesDigit = remainder % 10;
        remainderWords = tens[tensDigit];
        if (onesDigit > 0) remainderWords += `-${ones[onesDigit]}`;
      }

      if (hundredsDigit > 0) {
        result += ` and ${remainderWords}`;
      } else {
        result = remainderWords;
      }
    }

    return result;
  }

  // Break the number into groups of three digits (units, thousands, millions)
  const scales = ["", "thousand", "million"];
  const groups = [];
  let remainingAmount = Math.floor(amount);
  while (remainingAmount > 0) {
    groups.push(remainingAmount % 1000);
    remainingAmount = Math.floor(remainingAmount / 1000);
  }
  // groups[0] = units chunk, groups[1] = thousands chunk, groups[2] = millions chunk

  const parts = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const chunkValue = groups[i];
    if (chunkValue === 0) continue;
    const chunkWords = convertBelowThousand(chunkValue);
    const scaleWord = scales[i];
    parts.push({ words: chunkWords, scale: scaleWord, value: chunkValue });
  }

  let sentence = "";
  parts.forEach((part, idx) => {
    const isLastPart = idx === parts.length - 1;
    const chunkText = part.scale ? `${part.words} ${part.scale}` : part.words;

    if (idx === 0) {
      sentence = chunkText;
    } else if (isLastPart && !part.scale && part.value < 100) {
      // Final units chunk under 100, with earlier groups present: prefix "and"
      sentence += ` and ${chunkText}`;
    } else {
      sentence += ` ${chunkText}`;
    }
  });

  return `${sentence} shillings`;
}

console.log(" BONUS: numberToWords ");
console.log(`numberToWords(1500): "${numberToWords(1500)}"`);
console.log(`numberToWords(250): "${numberToWords(250)}"`);
console.log(`numberToWords(42): "${numberToWords(42)}"`);
console.log(`numberToWords(1000000): "${numberToWords(1000000)}"`);
console.log(`numberToWords(1234567): "${numberToWords(1234567)}"`);
console.log(`numberToWords(9999999): "${numberToWords(9999999)}"`);
console.log(`numberToWords(1050): "${numberToWords(1050)}"`);
console.log(`numberToWords(100): "${numberToWords(100)}"`);
