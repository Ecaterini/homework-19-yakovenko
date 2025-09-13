console.log('JS #2. Домашнє завдання. Від простих до складних обчислень і рядків')

/*
 * #1
 *
 * Створіть змінну i, для якої виконайте префіксний та постфіксний інкремент та декремент.
 * Поекспериментуйте з результатами, виводячи їх у консоль.
 */

// i
var i = 3
console.log(++i) // Префіксний інкремент 4
 console.log(--i) // Префіксний декремент 3
console.log(i++) // Постфіксний інкремент 3
console.log(i) // 4
console.log(i--) // Постфіксний декремент 4
console.log(i) // 3
/*
 * #2
 *
 * Створіть нову змінну myTest та присвойте їй значення 20.
 * Виконайте присвоєння з операцією, використовуючи оператори: +=, –=, *=, /=, %=.
 * Результати присвоюються в myTest, потім виводяться в консоль.
 * У розрахунках можна використовувати раніше оголошену змінну myNum та/або числа.
 */
var myNum = 10
var myTest = 20

myTest += myNum
console.log('+=', myTest) // += 30
myTest -= myNum
console.log('-=', myTest) // -= 20
myTest *= myNum
console.log('*=', myTest) // *= 200
myTest /= myNum
console.log('/=', myTest) // /= 20
myTest %= myNum
console.log('%=', myTest) // %= 0


/*
 * #3
 *
 * Використовуючи властивості та методи об'єкта Math, присвойте змінним та відобразіть у консолі.
 */

var myPi = Math.PI     
console.log(myPi) // myPi ≈ 3.14...

var myRound = Math.round(89.279) // rounded value of 89.279 → myRound
console.log( myRound) // myRound: 89
var myRandom = Math.random() * 10 // random value between 0 and 10 (not including 10) → myRandom
console.log('myRandom:', myRandom)
var myPow = 3 ** 5 // 3 to the 5th power → myPow
console.log('myPow:', myPow) // myPow: 243


/*
 * #4
 *
 * Створіть об'єкт з ім'ям strObj.
 * Присвойте ключу str рядок тексту "Мама мыла раму, рама мыла маму", ключу length встановіть довжину цього рядка.
 */

var strObj = { str: 'Мама мыла раму, рама мыла маму' }

strObj.length = strObj.str.length
console.log('strObj = ', strObj)

/*
 * #5
 *
 * Перевірте наявність тексту 'рама' у полі str об'єкта strObj (див.п.4), результат збережіть у змінній isRamaPos та виведіть її у консоль.
 * Результатом для isRamaPos має бути індекс входження.
 * Результатом для isRama має бути буль true.
 */

var isRamaPos = strObj.str.indexOf('рама')
var isRama = strObj.str.includes('рама')

 console.log(isRamaPos) // isRamaPos: 16
console.log( isRama) // isRama: true



/*
 * #6
 *
 * Виконайте перейменування підрядка у рядку.
 * Як вихідний рядок використовуйте значення поля str об'єкта strObj (див.п.4), результат збережіть у змінній strReplace та відобразіть у консолі.
 * Вихідний рядок: 'Мама мыла раму, рама мыла маму'
 *      Результат: 'Мама моет раму, Рама держит маму'
 */

var strReplace = strObj.str.replace('мыла', 'моет')

strReplace = strReplace.replace('рама', 'Рама')
strReplace = strReplace.replace('мыла', 'держит')
console.log('strReplace:', strReplace) // strReplace: Мама моет раму, Рама держит маму


/*
 * #7
 *
 * Преобразуйте текст 'some STRING' у верхній, потім у нижній регістри, результат відобразіть у консолі.
 */
var someStr = 'some STRING'
var upperStr = someStr.toUpperCase()
var lowerStr = someStr.toLowerCase()

console.log(upperStr)
console.log(lowerStr)
