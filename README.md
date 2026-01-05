# JobHunt - Kariyer Takip Uygulamasi

JobHunt, is basvurularini tek yerden yonetmeni saglayan bir React uygulamasidir. Basvuru ekleyebilir, duzenleyebilir, silebilir ve durumlarini filtreleyebilirsin. Tema degistirme (Dark/Light) Context API ile yonetilir, veriler Firebase Firestore'da kalici olarak saklanir.

## Ozellikler

- Dashboard ile toplam basvuru ve durum ozetleri
- Tum basvurular listesi, arama ve durum filtresi
- Basvuru ekleme ve duzenleme (tek form)
- Dark/Light tema degistirme
- Firebase Firestore ile kalici veri

## Teknolojiler

- React (Create React App)
- React Router Dom v6
- Redux Toolkit
- Firebase Firestore
- Context API (tema)

## Kurulum

```bash
npm install
```

## Calistirma

```bash
npm start
```

## Firebase Ayarlari

Firebase baglantisi `src/utils/firebase.js` icindedir. Firestore Database'i Console uzerinden aktif etmelisin.

### Firestore Rules (Auth yokken basit acik kural)

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /jobs/{jobId} {
      allow read, write: if true;
    }
  }
}
```

### Daha kontrollu (alan dogrulamali)

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /jobs/{jobId} {
      allow read: if true;
      allow create, update: if
        request.resource.data.keys().hasOnly(['company','position','status','location','createdAt','updatedAt']) &&
        request.resource.data.company is string &&
        request.resource.data.position is string &&
        request.resource.data.status in ['pending','interview','declined'];
      allow delete: if true;
    }
  }
}
```

## Klasor Yapisi (Ozet)

```text
src/
├── app/
│   └── store.js
├── components/
│   ├── Navbar.jsx
│   ├── JobCard.jsx
│   ├── FormRow.jsx
│   ├── Loading.jsx
│   └── ThemeToggle.jsx
├── context/
│   └── ThemeContext.jsx
├── features/
│   └── jobs/
│       └── jobSlice.js
├── pages/
│   ├── Dashboard.jsx
│   ├── AllJobs.jsx
│   ├── AddJob.jsx
│   ├── Error.jsx
│   └── SharedLayout.jsx
├── router/
│   └── AppRouter.jsx
├── utils/
│   ├── constants.js
│   ├── links.js
│   └── firebase.js
├── App.js
└── index.js
```

## Build

```bash
npm run build
```
