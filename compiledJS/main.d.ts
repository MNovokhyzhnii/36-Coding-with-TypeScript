export declare function sumArray(numbers: number[]): number;
export type NewUser = {
    name: string;
    age: number;
    email?: string;
};
export declare function createUser(user: NewUser): {
    name: string;
    age: number;
    email?: string;
};
export declare enum OrderStatus {
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED",
    Cancelled = "CANCELLED"
}
export declare function getOrderStatus(status: OrderStatus): string;
//# sourceMappingURL=main.d.ts.map