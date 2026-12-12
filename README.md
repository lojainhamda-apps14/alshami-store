# متجر الشامي للوازم الأفراح

Next.js 15 + Prisma (SQLite). الواجهة عربية، والأدمن على `/admin`.

## التشغيل أول مرة

```bash
npm install
npm run setup      # بيعمل قاعدة البيانات وبيعبّيها بالأقسام والمنتجات
npm run dev -- -p 3100
```

- الموقع: http://localhost:3100
- الأدمن: http://localhost:3100/admin (اسم المستخدم وكلمة السر من `.env`: `ADMIN_USERNAME` / `ADMIN_PASSWORD`)

## قبل النشر

- غيّري `ADMIN_PASSWORD` و`AUTH_SECRET` بـ `.env` لقيم طويلة وسرية.
- الصور المرفوعة بتنحفظ بـ `public/uploads` وقاعدة البيانات بـ `prisma/dev.db`، فلازم استضافة فيها تخزين دائم (VPS)، أو ننقلهم لخدمة سحابية.
