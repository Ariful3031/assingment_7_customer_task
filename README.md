<!-- ###Answer to the Question : 1 -->
1. JSX Is a JavaScript XML
2. JSX দিয়ে আমরা সরাসরি JavaScript কোডের ভেতরে UI লিখতে পারি। এরপর React সেই JSX-কে নিয়ে সাধারণ JavaScript অবজেক্টে কনভার্ট করে, আর ব্রাউজারে সেটা রেন্ডার করে।

<!-- ###Answer to the Question : 2 -->
1. Props হলো read-only data → এগুলো parent component থেকে child component এ পাঠানো হয়।
2. State হলো local data storage → যেটা component-এর ভেতরে ম্যানেজ করা হয়।

<!-- ###Answer to the Question : 3 -->

1. useState হলো React-এর special function, যেটা দিয়ে আমরা functional component-এর ভেতরে ডেটা রাখতে পারি।

<!-- ###Answer to the Question : 4 -->
1. Lift State Up =>  state টাকে parent component-এ রাখে, তারপর props এর মাধ্যমে child component-গুলোতে পাঠানো । 

2. Context API => যদি অনেক nested component থাকে, তাহলে Context ব্যবহার করে state globally share করা যায়, props drilling এড়ানো যায়।

3. State Management Libraries => বড় অ্যাপের জন্য Redux, Zustand, Recoil ইত্যাদি লাইব্রেরি ব্যবহার করা হয়।

<!-- ###Answer to the Question : 5 -->

1. camelCase ব্যবহার করতে হয়

* HTML: onclick
* React: onClick

2. ফাংশন দিতে হয়, string দেওয়া যায় না ।