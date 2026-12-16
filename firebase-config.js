// 1) Встав сюди конфіг із Firebase Console → Project settings → Your apps → Web app.
//    Ці ключі не секретні: доступ до даних захищають Security Rules (файл firestore.rules).
export const firebaseConfig = {
  apiKey: "ВСТАВ_СЮДИ",
  authDomain: "ВСТАВ_СЮДИ.firebaseapp.com",
  projectId: "ВСТАВ_СЮДИ",
  storageBucket: "ВСТАВ_СЮДИ.appspot.com",
  messagingSenderId: "ВСТАВ_СЮДИ",
  appId: "ВСТАВ_СЮДИ"
};

// 2) Як показувати імена ("змінено 5 хв тому · Я", "✓ Вона"). Email — маленькими літерами.
export const NAMES = {
  "your.email@gmail.com": "Я",
  "her.email@gmail.com": "Вона"
};
