// ============================================
// TypeScript ジェネリクス - サンプルコード
// ============================================

// === 1. ジェネリック関数の基本 ===
console.log("=== ジェネリック関数 ===");

// <T> は「型パラメータ」。呼び出し時に決まる。
// どんな型の配列でも最初の要素を返せる関数
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

console.log(first([10, 20, 30]));       // 10
console.log(first(["a", "b", "c"]));    // a
console.log(first<boolean>([]));        // undefined（空配列）

// 型は通常、推論されるので明示しなくてよい
const result = first([true, false]);    // result の型は boolean | undefined
console.log(result);                    // true

// === 2. ジェネリックインターフェース ===
console.log("\n=== ジェネリックインターフェース ===");

// APIレスポンスを汎用的に表現する型
interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
}

// 文字列データを持つレスポンス
const stringResponse: ApiResponse<string> = {
  data: "ログイン成功",
  success: true,
  message: "OK",
};

// 数値配列データを持つレスポンス
const numbersResponse: ApiResponse<number[]> = {
  data: [1, 2, 3],
  success: true,
  message: "データ取得成功",
};

console.log(stringResponse.data);   // ログイン成功
console.log(numbersResponse.data);  // [ 1, 2, 3 ]

// === 3. 複数の型パラメータ ===
console.log("\n=== 複数の型パラメータ ===");

// K（キー）と V（バリュー）の2つの型パラメータを持つ
function zipToObject<K extends string, V>(keys: K[], values: V[]): Record<K, V> {
  const result = {} as Record<K, V>;
  keys.forEach((key, i) => {
    result[key] = values[i];
  });
  return result;
}

const obj = zipToObject(["name", "city"], ["太郎", "東京"]);
console.log(obj); // { name: '太郎', city: '東京' }

const scores = zipToObject(["math", "english", "science"], [90, 85, 78]);
console.log(scores); // { math: 90, english: 85, science: 78 }

// === 4. 制約付きジェネリクス (extends) ===
console.log("\n=== 制約付きジェネリクス ===");

// T は { id: number } を持つオブジェクトでなければならない
function sortById<T extends { id: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.id - b.id);
}

const meals = [
  { id: 3, name: "夕食" },
  { id: 1, name: "朝食" },
  { id: 2, name: "昼食" },
];

const sorted = sortById(meals);
sorted.forEach(m => console.log(`${m.id}: ${m.name}`));
// 1: 朝食
// 2: 昼食
// 3: 夕食

// id さえあれば他のフィールドが違っても使える
const users = [
  { id: 100, username: "alice", age: 30 },
  { id: 10,  username: "bob",   age: 25 },
];
const sortedUsers = sortById(users);
console.log(sortedUsers[0].username); // bob（id: 10 が先頭）

// === 5. ジェネリッククラス ===
console.log("\n=== ジェネリッククラス ===");

// 何でも格納できる汎用キャッシュクラス
class Cache<T> {
  private store = new Map<string, T>();

  set(key: string, value: T): void {
    this.store.set(key, value);
  }

  get(key: string): T | undefined {
    return this.store.get(key);
  }

  has(key: string): boolean {
    return this.store.has(key);
  }
}

// 数値キャッシュ
const numberCache = new Cache<number>();
numberCache.set("count", 42);
console.log(numberCache.get("count")); // 42
console.log(numberCache.has("count")); // true
console.log(numberCache.get("other")); // undefined

// オブジェクトキャッシュ
const userCache = new Cache<{ name: string }>();
userCache.set("user:1", { name: "田中" });
console.log(userCache.get("user:1")?.name); // 田中
