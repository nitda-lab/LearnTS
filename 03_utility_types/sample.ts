// ============================================
// TypeScript ユーティリティ型 - サンプルコード
// ============================================

// 以下の型を使ってサンプルを示します
interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
}

// === 1. Partial<T> - 全フィールドをオプショナルに ===
console.log("=== Partial ===");

// User の全フィールドが省略可能になる
type UserUpdate = Partial<User>;

// id だけ指定した部分更新データもOK
const updateData: UserUpdate = {
  name: "新しい名前",
  // email, role, id は省略可能
};

console.log(updateData); // { name: '新しい名前' }

// === 2. Required<T> - 全フィールドを必須に ===
console.log("\n=== Required ===");

interface Config {
  host?: string;
  port?: number;
  debug?: boolean;
}

// Config の全フィールドが必須になる
type RequiredConfig = Required<Config>;

const config: RequiredConfig = {
  host: "localhost", // 必須
  port: 3000,        // 必須
  debug: false,      // 必須
};

console.log(config); // { host: 'localhost', port: 3000, debug: false }

// === 3. Readonly<T> - 全フィールドを読み取り専用に ===
console.log("\n=== Readonly ===");

type ReadonlyUser = Readonly<User>;

const frozenUser: ReadonlyUser = {
  id: 1,
  name: "田中",
  email: "tanaka@example.com",
  role: "user",
};

// frozenUser.name = "変更"; // ← エラー: 読み取り専用なので変更不可
console.log(frozenUser.name); // 田中

// === 4. Pick<T, K> - 指定フィールドだけ抽出 ===
console.log("\n=== Pick ===");

// User から id と name だけを持つ型を作る
type UserSummary = Pick<User, "id" | "name">;

const summary: UserSummary = {
  id: 1,
  name: "山田",
  // email と role は存在しない
};

console.log(summary); // { id: 1, name: '山田' }

// === 5. Omit<T, K> - 指定フィールドを除外 ===
console.log("\n=== Omit ===");

// User から id を除いた型（新規作成時に使う）
type NewUserInput = Omit<User, "id">;

const newUser: NewUserInput = {
  name: "佐藤",
  email: "sato@example.com",
  role: "user",
  // id はない
};

console.log(newUser); // { name: '佐藤', email: '...', role: 'user' }

// === 6. Record<K, V> - キーと値の型を指定したオブジェクト型 ===
console.log("\n=== Record ===");

// カテゴリをキー、配列を値にするオブジェクト型
type Category = "fruits" | "vegetables" | "meat";
type StockByCategory = Record<Category, string[]>;

const stock: StockByCategory = {
  fruits: ["りんご", "バナナ"],
  vegetables: ["にんじん", "玉ねぎ"],
  meat: ["牛肉", "鶏肉"],
};

console.log(stock.fruits);     // [ 'りんご', 'バナナ' ]
console.log(stock.vegetables); // [ 'にんじん', '玉ねぎ' ]

// === 7. ReturnType<T> と Parameters<T> ===
console.log("\n=== ReturnType / Parameters ===");

function createUser(name: string, age: number): User {
  return { id: Date.now(), name, email: `${name}@example.com`, role: "user" };
}

// 関数の戻り値の型を取得
type CreateUserReturn = ReturnType<typeof createUser>;  // User
// 関数の引数の型を取得（タプル型）
type CreateUserParams = Parameters<typeof createUser>;  // [string, number]

const params: CreateUserParams = ["田中", 25];
console.log(params); // [ '田中', 25 ]

const created: CreateUserReturn = createUser(...params);
console.log(created.name); // 田中

// === 8. Awaited<T> - Promise を解決した型 ===
console.log("\n=== Awaited ===");

// 非同期関数の戻り値型を「解決後」の型として取得できる
async function fetchUser(): Promise<User> {
  return { id: 1, name: "fetchedUser", email: "a@b.com", role: "user" };
}

// Awaited で Promise を剥がして中の型を取得
type FetchedUser = Awaited<ReturnType<typeof fetchUser>>; // User

// ネストした Promise も解決できる
type Nested = Awaited<Promise<Promise<string>>>; // string

console.log("型チェック完了");
