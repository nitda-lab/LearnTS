// ============================================
// TypeScript 型システム - 練習問題
// ============================================
// 実行方法: bun run 01_types/practice.ts
// 参考:     01_types/sample.ts を見てもOK

console.log("=== 練習問題1 ===");
// 問題1: 食事カテゴリのユニオン型を定義してください
// "朝食" | "昼食" | "夕食" | "間食" の4つの文字列リテラルからなる
// ユニオン型 MealCategory を type で定義してください
// その後、変数 breakfast に "朝食" を代入して console.log で出力してください
// ヒント: type MealCategory = "..." | "..." | ...

// TODO: ここに実装してください

console.log("\n=== 練習問題2 ===");
// 問題2: 食事記録の型を interface で定義してください
// 以下のフィールドを持つ interface MealRecord を定義してください:
//   id       : number
//   category : MealCategory（問題1で定義した型）
//   name     : string（食事の名前）
//   location : string（食べた場所）
//   rating   : number（1〜5の評価）
//   notes    : string | undefined（メモ、省略可能 → ? を使う）
// ヒント: interface MealRecord { ... }

// TODO: ここに実装してください

console.log("\n=== 練習問題3 ===");
// 問題3: MealRecord 型に準拠したオブジェクトを作成してください
// 変数 myMeal に MealRecord 型のオブジェクトを代入し、
// id=1, category="昼食", name="すき家のネギトロ丼", location="すき家", rating=5, notes="最高"
// として console.log で出力してください
// ヒント: const myMeal: MealRecord = { ... }

// TODO: ここに実装してください



console.log("\n=== 練習問題4 ===");
// 問題4: 型ガードを使った関数を実装してください
// string | number を受け取る関数 processValue を定義してください
// - string を受け取った場合: その文字数を返す（例: "hello" → 5）
// - number を受け取った場合: 2倍の値を返す（例: 7 → 14）
// 戻り値の型は number です
// ヒント: typeof を使って分岐してください
//
// テスト（実装後にコメントを外してください）:
// console.log(processValue("こんにちは")); // 5
// console.log(processValue(7));            // 14

// TODO: ここに実装してください



console.log("\n=== 練習問題5 ===");
// 問題5: 交差型を使ってください
// まず以下の interface を定義してください:
//   interface Timestamped { createdAt: Date; updatedAt: Date }
//
// 次に MealRecord と Timestamped を & で合体させた型を
// type MealRecordWithTimestamp として定義してください
//
// その型に準拠したオブジェクトを変数 savedMeal に作成して console.log してください
// （MealRecord の全フィールド + createdAt と updatedAt を含む）
// ヒント: type MealRecordWithTimestamp = MealRecord & Timestamped

// TODO: ここに実装してください
