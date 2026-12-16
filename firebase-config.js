// 1) Встав сюди конфіг із Firebase Console → Project settings → Your apps → Web app.
//    Ці ключі не секретні: доступ до даних захищають Security Rules (файл firestore.rules).
export const firebaseConfig = {
    apiKey: "AIzaSyAbPonYtVQoh4ruWWBcAUXm-q-j6RP_iAI",
  authDomain: "notatky-vdvoh.firebaseapp.com",
  projectId: "notatky-vdvoh",
  storageBucket: "notatky-vdvoh.firebasestorage.app",
  messagingSenderId: "423234985237",
  appId: "1:423234985237:web:df9804fabf3f16c338dd1c"
}
// 2) Як показувати імена ("змінено 5 хв тому · Я", "✓ Вона"). Email — маленькими літерами.
export const NAMES = {
  "your.email@gmail.com": "Я",
  "her.email@gmail.com": "Вона"
};
