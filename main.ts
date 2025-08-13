console.log('#19. TypeScript homework example file (SOLVED)')

/*
 * #1
 * Задача: Розробити функцію `sumArray`, яка приймає масив чисел і повертає їх суму.
 * Вимоги:
 *  - приймає `numbers: number[]`
 *  - повертає суму як `number`
 *  - для порожнього масиву повертає 0
 *  - використовує `reduce`
 */
export function sumArray(numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}

/*
 * #2
 * Задача: Створити функцію `createUser`, яка приймає дані користувача і повертає об'єкт користувача.
 * Приклад простого контракту (можеш розширити за потреби):
 *   input: { name: string; age: number; email?: string }
 *   output: { name: string; age: number; email?: string }
 */
export type NewUser = { name: string; age: number; email?: string };

export function createUser(user: NewUser) {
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
export enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
  Cancelled = "CANCELLED",
}

export function getOrderStatus(status: OrderStatus): string {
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
      const _exhaustive: never = status as never;
      return `Невідомий статус: ${_exhaustive}`;
    }
  }
}

/* ----------------------------- DEMO ----------------------------- */

// #1
console.log("sumArray([]) =", sumArray([]));                // 0
console.log("sumArray([1,2,3,4]) =", sumArray([1,2,3,4]));  // 10

// #2
console.log("createUser:", createUser({ name: "Mykola", age: 25 }));

// #3
console.log("getOrderStatus(Pending)  =", getOrderStatus(OrderStatus.Pending));
console.log("getOrderStatus(Shipped)  =", getOrderStatus(OrderStatus.Shipped));
console.log("getOrderStatus(Delivered)=", getOrderStatus(OrderStatus.Delivered));
console.log("getOrderStatus(Cancelled)=", getOrderStatus(OrderStatus.Cancelled));
