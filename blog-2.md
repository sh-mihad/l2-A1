`Pick` utility এর মাধ্যমে আমরা existing কোনো interface বা type থেকে নির্দিষ্ট কিছু property নিয়ে নতুন একটি type তৈরি করতে পারি।

`Omit` utility এর মাধ্যমে আমরা existing কোনো interface বা type থেকে নির্দিষ্ট কিছু property বাদ দিয়ে নতুন একটি type তৈরি করতে পারি।

এই দুইটি utility ব্যবহার করলে আমাদের কোডে একই টাইপ বারবার লিখতে হয় না, ফলে **duplication কমে যায়** এবং **maintainability বেড়ে যায়**।

একটু কোডের মাধ্যমে দেখা যাক

```jsx
type User = {
  id: number
  name: string
  email: string
  password: string
  role: string
}
```

মনে করি আমাদের ইউজার নামের একটা টাইপ আছে যেখানে আমাদের কিছু property রয়েছে। এখন এমন যদি কোনো কেস আসে যে আমাদের আরো দুইটা টাইপ বানাতে হবে একটি `AdminUser` ও `PublicUser` যার প্রোপার্টি প্রায় সেম হবে কিন্তু দুই একটা প্রোপার্টি এদিক সেদিক হবে তাইলে আমরা ট্রেডিশনাল ওয়েতে যেভাবে লিখতামঃ

```jsx
type AdminUser = {
  id: number
  name: string
  email: string
  role: string  
}
type PublicUser = {
  name: string
  email: string
}
```

উপরের কোড একটু খেয়াল করলে আমরা দেখতে পাই সেইম প্রোপার্টি দুই জায়গায় ইউজ করা হয়েছে যার ফলে কোড বেড়ে গেছে এবং একই ধরনের কোড আমরা ৩ বার লিখলাম। আর সেই  ডুপ্লিকেশন কমানোর জন্য আমরা `pick` ও `omit` ব্যাবহার করে নতুন টাইপ তৈরি করতে পারি যেমনঃ

```jsx
type AdminUser = Omit<User, "password">
type PublicUser = Pick<User, "name"|"email">
```