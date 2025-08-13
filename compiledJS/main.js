"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderStatus = void 0;
exports.sumArray = sumArray;
exports.createUser = createUser;
exports.getOrderStatus = getOrderStatus;
console.log('#19. TypeScript homework example file (SOLVED)');
/*
 * #1
 * Задача: Розробити функцію `sumArray`, яка приймає масив чисел і повертає їх суму.
 * Вимоги:
 *  - приймає `numbers: number[]`
 *  - повертає суму як `number`
 *  - для порожнього масиву повертає 0
 *  - використовує `reduce`
 */
function sumArray(numbers) {
    return numbers.reduce((acc, n) => acc + n, 0);
}
function createUser(user) {
    // Мінімальна валідація для прикладу
    if (!user.name || typeof user.name !== "string") {
        throw new Error("Invalid name");
    }
    if (typeof user.age !== "number" || !Number.isFinite(user.age) || user.age < 0) {
        throw new Error("Invalid age");
    }
    if (user.email && typeof user.email !== "string") {
        throw new Error("Invalid email");
    }
    // Повертаємо акуратну копію (у реалі можна додати id/createdAt тощо)
    return { ...user };
}
/*
 * #3
 * Задача: Оголосити enum OrderStatus і написати функцію `getOrderStatus`,
 * яка приймає значення enum і повертає читабельний рядок-опис.
 */
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["Pending"] = "PENDING";
    OrderStatus["Shipped"] = "SHIPPED";
    OrderStatus["Delivered"] = "DELIVERED";
    OrderStatus["Cancelled"] = "CANCELLED";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
function getOrderStatus(status) {
    switch (status) {
        case OrderStatus.Pending:
            return "Замовлення очікує обробки";
        case OrderStatus.Shipped:
            return "Замовлення відправлено";
        case OrderStatus.Delivered:
            return "Замовлення доставлено";
        case OrderStatus.Cancelled:
            return "Замовлення скасовано";
        default: {
            // Ніколи не повинно статись, але для безпеки
            const _exhaustive = status;
            return `Невідомий статус: ${_exhaustive}`;
        }
    }
}
/* ----------------------------- DEMO ----------------------------- */
// #1
console.log("sumArray([]) =", sumArray([])); // 0
console.log("sumArray([1,2,3,4]) =", sumArray([1, 2, 3, 4])); // 10
// #2
console.log("createUser:", createUser({ name: "Mykola", age: 25 }));
// #3
console.log("getOrderStatus(Pending)  =", getOrderStatus(OrderStatus.Pending));
console.log("getOrderStatus(Shipped)  =", getOrderStatus(OrderStatus.Shipped));
console.log("getOrderStatus(Delivered)=", getOrderStatus(OrderStatus.Delivered));
console.log("getOrderStatus(Cancelled)=", getOrderStatus(OrderStatus.Cancelled));
//# sourceMappingURL=main.js.map