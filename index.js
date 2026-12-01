// Array metodlariga prototype yozish

//  1. push
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myPush = function (...items) {
//     for (let i = 0; i < items.length; i++) {
//         this[this.length] = items[i];
//     }
//     return this.length;
// };
// console.log(arr.myPush(6, 7, 8));
// console.log(arr);


// 2. length
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myLength = function () {
//     let count = 0;
//     for (let i = 0; this[i] !== undefined; i++) {
//         count++;
//     }
//     return count;
// };
// console.log(arr.myLength());
// console.log(arr);


// 3. shift
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myShift = function () {
//     if (this.length === 0) {
//         return undefined;
//     }
//     let first = this[0];
//     for (let i = 0; i < this.length - 1; i++) {
//         this[i] = this[i + 1];
//     }
//     this.length = this.length - 1;
//     return first;
// };
// console.log(arr.myShift());
// console.log(arr);


// 4. unshift
// let arr = [1, 2, 3, 4, 5];

// Array.prototype.myUnshift = function (...items) {
//     let count = items.length;
//     for (let i = this.length - 1; i >= 0; i--) {
//         this[i + count] = this[i];
//     }

//     for (let j = 0; j < count; j++) {
//         this[j] = items[j];
//     }

//     return this.length;
// };
// console.log(arr.myUnshift(10, 20));
// console.log(arr);


// 5. pop
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myPop = function () {
//     if (this.length === 0) {
//         return undefined;
//     }

//     let last = this[this.length - 1];
//     this.length = this.length - 1;

//     return last;
// };
// console.log(arr.myPop());
// console.log(arr);


// 7. reverse
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myReverse = function () {
//     let left = 0;
//     let right = this.length - 1;
//     for (let i = 0; i < this.length / 2; i++) {
//         let temp = this[left];
//         this[left] = this[right];
//         this[right] = temp;

//         left++;
//         right--;
//     }

//     return this;
// };
// console.log(arr.myReverse());
// console.log(arr);


// 8. at()
// let arr = [1, 2, 3, 4, 5];

// Array.prototype.myAt = function (index) {
//     let idx = index;

//     if (idx < 0) {
//         idx = this.length + idx;
//     }

//     if (idx < 0 || idx >= this.length) {
//         return undefined;
//     }

//     return this[idx];
// };
// console.log(arr.myAt(1));


// 10. indexOf
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myIndexOf = function (searchElement, fromIndex = 0) {
//     let start = fromIndex;
//     if (start < 0) {
//         start = this.length + start;
//         if (start < 0) {
//             start = 0;
//         }
//     }

//     for (let i = start; i < this.length; i++) {
//         if (this[i] === searchElement) {
//             return i;
//         }
//     }
//     return -1;
// };
// console.log(arr.myIndexOf(3));


// 12. join
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myJoin = function (separator = ",") {
//     let result = "";
//     for (let i = 0; i < this.length; i++) {
//         if (this[i] === null || this[i] === undefined) {
//             result += "";
//         } else {
//             result += this[i];
//         }

//         if (i < this.length - 1) {
//             result += separator;
//         }
//     }
//     return result;
// };
// console.log(arr.myJoin());


// 13. toString
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myToString = function () {
//     let result = "";
//     for (let i = 0; i < this.length; i++) {
//         if (this[i] === null || this[i] === undefined) {
//             result += "";
//         } else {
//             result += this[i];
//         }

//         if (i < this.length - 1) {
//             result += ",";
//         }
//     }
//     return result;
// };
// console.log(arr.myToString());


//  14. filter
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myFilter = function (callback) {
//     let result = [];

//     for (let i = 0; i < this.length; i++) {
//         if (callback(this[i], i, this)) {
//             result[result.length] = this[i];
//         }
//     }

//     return result;
// };

// let juftSonlar = arr.myFilter(function (item) {
//     return item % 2 === 0;
// });
// console.log(juftSonlar);
// console.log(arr);


// 15. find
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myFind = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         if (callback(this[i], i, this)) {
//             return this[i];
//         }
//     }
//     return undefined;
// };
// let birinchiJuft = arr.myFind(function (item) {
//     return item % 2 === 0;
// });
// let kattaSon = arr.myFind(function (item) {
//     return item > 10;
// });
// console.log(birinchiJuft);
// console.log(kattaSon);
// console.log(arr);


// 18. map
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myMap = function (callback) {
//     let result = [];
//     for (let i = 0; i < this.length; i++) {
//         result[result.length] = callback(this[i], i, this);
//     }
//     return result;
// };
// let ikkiBarobar = arr.myMap(function (item) {
//     return item * 2;
// });
// console.log(ikkiBarobar);
// console.log(arr);


// 19. forEach
// let arr = [1, 2, 3, 4, 5];

// Array.prototype.myForEach = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         callback(this[i], i, this);
//     }
// };
// arr.myForEach(function (item, index) {
//     console.log(index + "-indeksdagi qiymat: " + item);
// });


// 20. some
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.mySome = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         if (callback(this[i], i, this)) {
//             return true;
//         }
//     }

//     return false;
// };

// let juftBormi = arr.mySome(function (item) {
//     return item % 2 === 0;
// });

// let kattaBormi = arr.mySome(function (item) {
//     return item > 10;
// });

// console.log(juftBormi);
// console.log(kattaBormi);
// console.log(arr);


// 21. every
// let arr = [1, 2, 3, 4, 5];
// Array.prototype.myEvery = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         if (!callback(this[i], i, this)) {
//             return false;
//         }
//     }

//     return true;
// };
// let hammasiMusbatmi = arr.myEvery(function (item) {
//     return item > 0;
// });
// let hammasiJuftmi = arr.myEvery(function (item) {
//     return item % 2 === 0;
// });
// console.log(hammasiMusbatmi);
// console.log(hammasiJuftmi);
// console.log(arr);


// 22. for of
// let arr = [1, 2, 3, 4, 5];

// for (let item of arr) {
//     console.log(item);
// }

// Array.prototype.myForOf = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         callback(this[i]);
//     }
// };

// arr.myForOf(function (item) {
//     console.log("Element:", item);
// });


// 23. for in
// let arr = [1, 2, 3, 4, 5];

// for (let index in arr) {
//     console.log(index, arr[index]);
// }

// Array.prototype.myForIn = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         if (i in this) {
//             callback("" + i);
//         }
//     }
// };

// arr.myForIn(function (index) {
//     console.log("Indeks:", index, "| Qiymat:", arr[index]);
// });
