// ============================================
// TypeScript ジェネリクス - 練習問題
// ============================================
// 実行方法: bun run 02_generics/practice.ts
// 参考:     02_generics/sample.ts を見てもOK

console.log("=== 練習問題1 ===");
// 問題1: ジェネリック関数を実装してください
// 配列を受け取り、最初の要素を返す関数 first<T> を実装してください
// 空配列の場合は undefined を返します
// ヒント: function first<T>(arr: T[]): T | undefined { ... }
//
// テスト（実装後にコメントを外してください）:
// console.log(first([1, 2, 3]));      // 1
// console.log(first(["a", "b"]));     // a
// console.log(first([]));             // undefined

// TODO: ここに実装してください



console.log("\n=== 練習問題2 ===");
// 問題2: ジェネリックなAPIレスポンス型を定義してください
// data(T型), success(boolean), message(string) を持つ
// interface ApiResponse<T> を定義してください
//
// その後、以下の2つの変数を作成して console.log してください:
//   - ApiResponse<string> 型の変数 loginResponse
//     （data: "ログイン成功", success: true, message: "OK"）
//   - ApiResponse<number[]> 型の変数 dataResponse
//     （data: [1, 2, 3], success: true, message: "取得成功"）
// ヒント: interface ApiResponse<T> { data: T; ... }

// TODO: ここに実装してください



console.log("\n=== 練習問題3 ===");
// 問題3: 2つの型パラメータを持つジェネリック関数を実装してください
// キーの配列と値の配列を受け取り、オブジェクトを作る関数
// zipToObject<K extends string, V>(keys: K[], values: V[]): Record<K, V>
// を実装してください
//
// テスト（実装後にコメントを外してください）:
// const person = zipToObject(["name", "city"], ["太郎", "東京"]);
// console.log(person); // { name: '太郎', city: '東京' }
// const scores = zipToObject(["国語", "数学"], [80, 95]);
// console.log(scores); // { 国語: 80, 数学: 95 }

// TODO: ここに実装してください



console.log("\n=== 練習問題4 ===");
// 問題4: 制約付きジェネリクスを使ってください
// { id: number } を持つオブジェクトの配列を id の昇順でソートして返す
// 関数 sortById<T extends { id: number }>(items: T[]): T[] を実装してください
// ヒント: スプレッド構文 [...items] でコピーしてから sort() すると元配列を壊さない
//
// テスト用データ（実装後にコメントを外してください）:
// const meals = [
//   { id: 3, name: "夕食", rating: 3 },
//   { id: 1, name: "朝食", rating: 5 },
//   { id: 2, name: "昼食", rating: 4 },
// ];
// sortById(meals).forEach(m => console.log(`${m.id}: ${m.name}`));
// // 1: 朝食
// // 2: 昼食
// // 3: 夕食

// TODO: ここに実装してください



console.log("\n=== 練習問題5 ===");
// 問題5: ジェネリッククラスを実装してください
// class Cache<T> を定義してください
// 以下の3つのメソッドを実装します:
//   set(key: string, value: T): void   → 値を保存する
//   get(key: string): T | undefined    → 値を取得する（なければ undefined）
//   has(key: string): boolean          → キーが存在するか確認する
// 内部では Map<string, T> を使います（private store = new Map<string, T>()）
//
// テスト（実装後にコメントを外してください）:
// const numCache = new Cache<number>();
// numCache.set("score", 100);
// console.log(numCache.get("score")); // 100
// console.log(numCache.has("score")); // true
// console.log(numCache.get("other")); // undefined
//
// const strCache = new Cache<string>();
// strCache.set("greeting", "こんにちは");
// console.log(strCache.get("greeting")); // こんにちは

// TODO: ここに実装してください
