export function romanToInteger(str) {
    let result = 0;

    const map = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000,
    };

    for (let i = str.length - 1; i >= 0; i--) {
        if (i == 0) {
            result += map[str[i]];
            break;
        }
        if (map[str[i - 1]] < map[str[i]]) {
            result += map[str[i]] - map[str[i - 1]];
            --i;
        } else {
            result += map[str[i]];
        }
    }
    /*
    Напишите код, преобразующий число из римской записи в арабскую.
    На вход вы получите строку, ответом должно быть число.
     */
    return result;
}
