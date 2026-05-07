# Type `any` vs `unknown`

যখন কোনো ভ্যারিয়েবলের সঠিক টাইপ আগে থেকে জানা থাকে না, তখন TypeScript-এ সাধারণত `any` অথবা `unknown` টাইপ ব্যবহার করা হয়। প্রথম দেখায় এই দুইটি টাইপ একই রকম মনে হলেও, বাস্তবে এদের মধ্যে গুরুত্বপূর্ণ পার্থক্য রয়েছে।

## `any` টাইপ

যখন কোনো ভ্যারিয়েবলের টাইপ `any` দেওয়া হয়, তখন TypeScript সেই ভ্যারিয়েবলের জন্য টাইপ চেকিং প্রায় সম্পূর্ণভাবে বন্ধ করে দেয়। অর্থাৎ, সেই ভ্যারিয়েবলের উপর যেকোনো মেথড বা প্রোপার্টি ব্যবহার করা যায় এবং TypeScript কোনো ধরনের সতর্কতা বা error দেখায় না।

```jsx
let value: any = "Hello"

value.toUpperCase()
value.nonExistentMethod()
```

উপরের উদাহরণে `nonExistentMethod()` আসলে অস্তিত্ব না থাকলেও TypeScript কোনো error দেবে না। ফলে রানটাইমে bug বা unexpected error হওয়ার ঝুঁকি বেড়ে যায়।

এ কারণে `any` ব্যবহার করলে টাইপ সেফটির সুবিধা অনেকটাই হারিয়ে যায়।

## `unknown` টাইপ

অন্যদিকে, `unknown` টাইপ `any`-এর তুলনায় অনেক বেশি নিরাপদ। যখন কোনো ভ্যারিয়েবলের টাইপ `unknown` দেওয়া হয়, তখন TypeScript সরাসরি সেই ভ্যারিয়েবলের উপর কোনো মেথড বা প্রোপার্টি ব্যবহার করতে দেয় না যতক্ষণ পর্যন্ত না আমরা নিশ্চিত করছি যে ভ্যারিয়েবলটির আসল টাইপ কী।

```jsx
let value: unknown = "Hello"

value.toUpperCase() // Error
```

এখানে TypeScript error দেখাবে, কারণ `value` আসলে string কিনা তা নিশ্চিত নয়।

তাই `unknown` টাইপ ব্যবহার করলে আগে টাইপ যাচাই করতে হয়। এই প্রক্রিয়াকে বলা হয় **Type Narrowing**।

```jsx
let value: unknown = "Hello"

if (typeof value === "string") {
  console.log(value.toUpperCase())
}
```

এখানে `typeof value === "string"` চেক করার মাধ্যমে TypeScript বুঝতে পারে যে `value` একটি string। এরপর নিরাপদভাবে `toUpperCase()` ব্যবহার করা যায়।

### এবার দেখা যাক  Type Narrowing কী?

Type Narrowing হলো এমন একটি প্রক্রিয়া যেখানে TypeScript কোনো ভ্যারিয়েবলের সম্ভাব্য টাইপগুলোর মধ্যে থেকে নির্দিষ্ট একটি টাইপ নিশ্চিত করে ফেলে।অর্থাৎ যখন কোনো ভ্যারিয়েবলের টাইপ একাধিক হয় যেমন  (`string | number`, `unknown` ), তখন বিভিন্ন condition check-এর মাধ্যমে TypeScript বুঝে নেয় বর্তমানে ভ্যারিয়েবলটি কোন টাইপের। এই টাইপ নির্ধারণ করার প্রসেসকেই  বলা হয় **Type Narrowing**।