// ============================================
// TypeScript ユーティリティ型 - 練習問題
// ============================================
// 実行方法: bun run 03_utility_types/practice.ts
// 参考:     03_utility_types/sample.ts を見てもOK

// 以下の MealRecord 型を使います（変更しないでください）
interface MealRecord {
  id: number;
  category: "朝食" | "昼食" | "夕食" | "間食";
  name: string;
  location: string;
  rating: number;
  notes: string;
}

console.log("=== 練習問題1 ===");
// 問題1: Partial と Required を使ってください
//
// ① Partial<MealRecord> を使って型 MealDraft を定義してください
//    全フィールドが省略可能になります
//    MealDraft 型の変数 draft を作成し、name だけ入れて console.log してください
//
// ② Required<MealDraft> を使って型 CompleteMeal を定義してください
//    全フィールドが必須に戻ります
//    CompleteMeal 型の変数に MealRecord のオブジェクトを代入できることを確認してください
//    （代入してから console.log してください）
// ヒント: type MealDraft = Partial<MealRecord>

// TODO: ここに実装してください



console.log("\n=== 練習問題2 ===");
// 問題2: Pick と Omit を使ってください
//
// ① Pick<MealRecord, "id" | "name" | "category"> を使って
//    型 MealSummary を定義してください（一覧表示用の軽量な型）
//    MealSummary 型のオブジェクトを1つ作って console.log してください
//
// ② Omit<MealRecord, "id"> を使って
//    型 NewMealInput を定義してください（id はサーバーが採番する）
//    NewMealInput 型のオブジェクトを1つ作って console.log してください
// ヒント: type MealSummary = Pick<MealRecord, "id" | "name" | "category">

// TODO: ここに実装してください



console.log("\n=== 練習問題3 ===");
// 問題3: Record を使ってください
// Record<"朝食" | "昼食" | "夕食" | "間食", MealRecord[]> を使って
// 型 MealsByCategory を定義してください
// その後、全カテゴリに空配列を持つオブジェクト mealsByCategory を作成して
// console.log してください
// ヒント: type MealsByCategory = Record<MealRecord["category"], MealRecord[]>
//        （MealRecord["category"] で MealRecord の category フィールドの型を参照できる）

// TODO: ここに実装してください



console.log("\n=== 練習問題4 ===");
// 問題4: ReturnType と Parameters を使ってください
// 以下の関数宣言を使います（実装は不要、型取得の練習）:
declare function fetchMeal(id: number, includeNotes: boolean): Promise<MealRecord>;
//
// ① ReturnType<typeof fetchMeal> を使って型 FetchMealReturn を定義してください
// ② Parameters<typeof fetchMeal> を使って型 FetchMealParams を定義してください
// ③ FetchMealParams 型の変数 params に [1, true] を代入して console.log してください
// ヒント: type FetchMealReturn = ReturnType<typeof fetchMeal>

// TODO: ここに実装してください



console.log("\n=== 練習問題5 ===");
// 問題5: Awaited を使ってください
//
// ① type AsyncMeal = Promise<MealRecord> を定義してください
// ② Awaited<AsyncMeal> を使って型 ResolvedMeal を定義してください
//    ResolvedMeal は MealRecord と同じ型になるはずです
// ③ ResolvedMeal 型の変数に MealRecord のオブジェクトを代入して console.log してください
// ④ おまけ: Awaited<Promise<Promise<string>>> が string になることを確認してください
//    （型エイリアスで定義して console.log("型チェック完了") と出力するだけでOK）
// ヒント: type ResolvedMeal = Awaited<AsyncMeal>

// TODO: ここに実装してください
