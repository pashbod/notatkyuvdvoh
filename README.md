# Нотатки·Вдвох

Спільний нотатник на двох: нотатки + списки з галочками. Працює офлайн, а зміни синхронізуються, коли з'являється інтернет.

## Файли

| Файл | Що робить |
|---|---|
| `index.html` | Весь застосунок: інтерфейс + логіка |
| `firebase-config.js` | Твій Firebase-конфіг та імена (треба заповнити) |
| `sw.js` | Service worker: кешує застосунок для офлайну |
| `manifest.webmanifest`, `icon-*.png` | Щоб можна було «встановити» на головний екран |
| `firestore.rules` | Правила доступу (вставити в Firebase Console) |

## Налаштування (~15 хв)

### 1. Firebase
1. [console.firebase.google.com](https://console.firebase.google.com) → **Add project** (наприклад `notatky-vdvoh`). Analytics не потрібна.
2. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable**.
3. Акаунти можна створити прямо в застосунку на вкладці **«Реєстрація»**. Зареєструватися зможуть лише email із `firestore.rules`.
4. **Build → Firestore Database → Create database** → локація `europe-central2 (Warsaw)` → **production mode**.
5. **Firestore → Rules** → встав вміст `firestore.rules`, заміни email на ваші → **Publish**.
6. **Project settings (⚙️) → Your apps → `</>` (Web)** → зареєструй застосунок → скопіюй `firebaseConfig` у `firebase-config.js`.
7. Ім'я, аватар і тему кожен змінює сам: тап по аватару вгорі праворуч.

### 2. GitHub Pages
1. Новий репозиторій, наприклад `notatky`.
2. Завантаж усі файли в корінь.
3. **Settings → Pages → Deploy from a branch → main / (root)**.
4. Через хвилину сайт буде на `https://<твій-юзер>.github.io/notatky/`.

### 3. iPhone
1. Відкрий посилання в **Safari**, залогінься (перший вхід потребує інтернету).
2. **Поділитися → На початковий екран**.
3. Далі відкривай з іконки.

## Як оновлювати
Змінив щось у файлах → у `sw.js` підніми `CACHE = 'notatky-v2'` → закомітив.
Телефон підтягне нову версію з другого відкриття (перше відкриття показує версію з кешу).

## Як це влаштовано (коротко)
- **Дані**: Firestore із `persistentLocalCache`. Усі зміни спершу пишуться в локальну базу браузера (IndexedDB), а потім Firestore сам відправляє чергу на сервер.
- **Списки**: кожен пункт — окремий документ у `notes/{id}/items`. Тому якщо ви одночасно відмічаєте різні пункти, нічого не перезаписується.
- **Текст нотатки**: одне поле, тобто last write wins. Якщо обоє офлайн редагували одну нотатку, збережеться версія того, хто синхронізувався останнім.
- **Вхід**: Email/Password замість Google. Вхід через Google у popup часто нестабільний у PWA, запущеній з головного екрана iPhone.
