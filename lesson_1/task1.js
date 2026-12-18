/*
    Условие задачи:
    Сделать функцию, которая будет позволять вызывать себя последовательно для суммирования
    и/или при выводе и/или математической операции вернет конечный результат func(2)(3)(5) = 10
 */

function func(num) {
    let sum = num;

    const subFunc = (nextNum) => {
        if (nextNum !== undefined) {
            sum += nextNum;
        }
        return subFunc;
    };

    subFunc[Symbol.toPrimitive] = () => sum;

    return subFunc;
}

console.log(func(3)(2)(5) + 0);