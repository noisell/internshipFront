/*
    Условие задачи:
    Преобразовать строку в объект, разделяя свойства по точке.
    const str = 'one.two.three.four.five';
 */

// Первый вариант решения задачи. Ненадежный.
function splitString(str) {
    const objectsList = str.split(".")
    let resultStr = "{";

    for (let i = 0; i < objectsList.length; i++) {
        resultStr += `"${objectsList[i]}": {`
    }

    resultStr += `${('}'.repeat(objectsList.length + 1))}`

    return JSON.parse(resultStr);
}

const result = splitString("one.two.three.four.five.six");
console.log(JSON.stringify(result, null, 4));

// Второй, более правильный вариант решения задачи.
function splitString2(str) {
    const keys = str.split(".");
    const result = {};
    let current = result;

    for (const key of keys) {
        current[key] = {};
        current = current[key];
    }

    return result;
}

const result2 = splitString2("one.two.three.four.five");
console.log(JSON.stringify(result2, null, 4));