/**
 * @file task1.ts
 * @description
 * Условие задачи:
 * Сделать функцию, которая будет позволять вызывать себя последовательно для суммирования
 * и/или при выводе и/или математической операции вернет конечный результат func(2)(3)(5) = 10
 */

/**
 * Контракт функции последовательного суммирования.
 *
 * Позволяет:
 * - Принимать следующее число для суммирования.
 * - Возвращать саму себя для последовательного вызова.
 * - Преобразовываться в числовое значение через Symbol.toPrimitive.
 */
type ChainSumFunction = {
    /**
     * @param nextNum - Следующее число для суммирования.
     * @returns Текущая функция для продолжения цепочки вызовов.
     */
    (nextNum?: number): ChainSumFunction;

    /**
     * Преобразует функцию в накопленную сумму.
     *
     * @param hint - Тип запрашиваемого преобразования.
     * @returns Текущая накопленная сумма.
     */
    [Symbol.toPrimitive](hint: string): number;
};

/**
 * Создаёт функцию для последовательного суммирования чисел.
 *
 * Накопленная сумма хранится в замыкании и сохраняется
 * между последовательными вызовами функции.
 *
 * @param num - Начальное число.
 * @returns Функция для продолжения суммирования.
 *
 * @example
 * Number(createSumChain(3)(2)(5)); // 10
 * Number(createSumChain(2)(3)); // 5
 */
function createSumChain(num: number): ChainSumFunction {
    let sum: number = num;

    const chain: ChainSumFunction = (nextNum?: number): ChainSumFunction => {
        if (nextNum !== undefined) {
            sum += nextNum;
        }

        return chain;
    };

    chain[Symbol.toPrimitive] = (_hint: string): number => sum;

    return chain;
}

/**
 * Использование функции.
 */
const result: number = Number(createSumChain(3)(5)(2));
console.log(result); // 10

export {};
