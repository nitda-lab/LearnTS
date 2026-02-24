// ============================================
// TypeScript 型システム - サンプルコード
// ============================================

// === 1. プリミティブ型とアノテーション ===
console.log("=== プリミティブ型 ===");

const name: string = "田中花子";
const age: number = 25;
const isLoggedIn: boolean = true;

console.log(name);       // 田中花子
console.log(age);        // 25
console.log(isLoggedIn); // true

// === 2. リテラル型 ===
console.log("\n=== リテラル型 ===");

// 文字列リテラル型：特定の文字列しか入らない
type Direction = "north" | "south" | "east" | "west";
const myDirection: Direction = "north";
console.log(myDirection); // north

// 数値リテラル型
type DiceValue = 1 | 2 | 3 | 4 | 5 | 6;
const rolled: DiceValue = 4;
console.log(rolled); // 4

// === 3. ユニオン型 (Union Type) ===
console.log("\n=== ユニオン型 ===");

// string か number のどちらか
type StringOrNumber = string | number;
const value1: StringOrNumber = "hello";
const value2: StringOrNumber = 42;
console.log(value1, value2); // hello 42

// === 4. interface でオブジェクトの型を定義 ===
console.log("\n=== interface ===");

interface User {
  id: number;
  name: string;
  email: string;
  age?: number; // ? を付けると省略可能（オプショナル）
}

const user: User = {
  id: 1,
  name: "山田太郎",
  email: "yamada@example.com",
  // age は省略可能なので書かなくてもOK
};

console.log(user.name);  // 山田太郎
console.log(user.age);   // undefined（省略したため）

// === 5. type エイリアス ===
console.log("\n=== type エイリアス ===");

// type は interface と似ているが、ユニオン型・交差型など複雑な型も作れる
type Point = {
  x: number;
  y: number;
};

const origin: Point = { x: 0, y: 0 };
console.log(origin); // { x: 0, y: 0 }

// === 6. 型ガード (typeof) ===
console.log("\n=== 型ガード ===");

function describe(value: string | number): string {
  if (typeof value === "string") {
    // この中では value は string として扱われる
    return `文字列: "${value}" (長さ: ${value.length})`;
  } else {
    // この中では value は number として扱われる
    return `数値: ${value} (2倍: ${value * 2})`;
  }
}

console.log(describe("こんにちは")); // 文字列: "こんにちは" (長さ: 5)
console.log(describe(10));           // 数値: 10 (2倍: 20)

// === 7. 交差型 (Intersection Type) ===
console.log("\n=== 交差型 ===");

interface HasId {
  id: number;
}

interface HasName {
  name: string;
}

// & で2つの型を合体させる
type Entity = HasId & HasName;

const entity: Entity = {
  id: 1,
  name: "エンティティ", // id と name 両方が必要
};

console.log(entity); // { id: 1, name: 'エンティティ' }

// 実用例: 基本型に追加情報を付け足す
interface Product {
  name: string;
  price: number;
}

interface Timestamped {
  createdAt: Date;
  updatedAt: Date;
}

type ProductRecord = Product & Timestamped;

const product: ProductRecord = {
  name: "りんご",
  price: 150,
  createdAt: new Date("2024-01-01"),
  updatedAt: new Date("2024-01-15"),
};

console.log(product.name, product.price); // りんご 150
console.log(product.createdAt);           // 2024-01-01T00:00:00.000Z
