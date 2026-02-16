# MiniBank API

Bilgisayar muhendisligi dersi icin yaptigim basit bankacilik API projesi.

Node.js + TypeScript + PostgreSQL + TypeORM kullanildi.

## Kurulum

```
npm install
```

.env dosyasi olustur:
```
cp .env.example .env
```

## Calistirma

```
npm run dev
```

## Ozellikler

- Kullanici kayit / giris (JWT)
- Hesaplar arasi para transferi
- Hesap bakiye sorgulama
- Admin ve normal kullanici rolleri

## Notlar

- Veritabani icin PostgreSQL gerekli
- Docker ile de calistirilabilir: `docker-compose up`
- Ornek veriler icin: `npm run seed`
