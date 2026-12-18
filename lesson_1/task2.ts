/**
 * @file task2.ts
 * @description
 * Условие задачи:
 * Преобразовать строку в объект, разделяя свойства по точке.
 * Пример строки: const str = 'one.two.three.four.five';
 */

/**
 * Рекурсивный тип вложенного объекта.
 *
 * Каждое свойство содержит другой вложенный объект.
 */
type NestedObject = {
    [key: string]: NestedObject;
};

/**
 * Первый вариант решения.
 *
 * Формирует JSON-строку из последовательности ключей,
 * после чего преобразует её в JavaScript-объект.
 *
 * Ненадёжный подход: зависит от корректности сформированной JSON-строки.
 *
 * @param str - Строка с ключами, разделёнными точками.
 * @returns Вложенный объект.
 *
 * @example
 * splitString("one.two.three");
 * // { one: { two: { three: {} } } }
 */
function splitString(str: string): NestedObject {
    const objectsList: string[] = str.split(".");
    let resultStr: string = "{";

    for (let i: number = 0; i < objectsList.length; i++) {
        resultStr += `"${objectsList[i]}": {`;
    }

    resultStr += "}".repeat(objectsList.length + 1);

    return JSON.parse(resultStr) as NestedObject;
}

/**
 * Второй вариант решения.
 *
 * Создаёт вложенный объект динамически,
 * используя ссылки на объекты и последовательный обход ключей.
 *
 * Не требует сериализации и парсинга JSON.
 *
 * @param str - Строка с ключами, разделёнными точками.
 * @returns Вложенный объект.
 *
 * @example
 * splitString2("one.two.three");
 * // { one: { two: { three: {} } } }
 */
function splitString2(str: string): NestedObject {
    const keys: string[] = str.split(".");
    const result: NestedObject = {};
    let current: NestedObject = result;

    for (const key of keys) {
        current[key] = {};
        current = current[key];
    }

    return result;
}

/**
 * Использование первого решения.
 */
const result: NestedObject = splitString("one.two.three.four.five.six");
console.log(JSON.stringify(result, null, 4));

/**
 * Использование второго решения.
 */
const result2: NestedObject = splitString2("one.two.three.four.five");
console.log(JSON.stringify(result2, null, 4));

export {};
