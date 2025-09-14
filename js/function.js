// function.js
export function getRandomNumber(num) {
  return Math.trunc(Math.random() * num) + 1;
}

export function getRandomNumberArray(num, res) {
  const result = [];

  while (result.length < num) {
    let randomNum = getRandomNumber(99);
    if (randomNum !== res) {
      result.push(randomNum);
    }
  }
  return result;
}

export function readyRandomNumbers(array, res) {
  const randomIndex = getRandomNumber(array.length - 1);
  array[randomIndex] = res;
  return array;
}

export function calc(expression) {
  let result = null;
  eval(`result=${expression}`);
  return result;
}
