# Lab 3 - Next.js Data Fetching, API Routes, Server Actions, shadcn-style UI

Project nay hoan thanh bai thuc hanh 03 voi cac noi dung:
- Server-side data fetching
- API Routes (Route Handlers)
- Client + Server form handling voi Server Actions
- Zod validation
- UI component theo huong shadcn
- Bai tap nop diem voi public API (REST Countries)

## 1) Cai dat va chay

```bash
npm install
npm run dev
```

Mo trinh duyet tai:
- http://localhost:3000

Build production:

```bash
npm run lint
npm run build
```

## 2) Cau truc tinh nang da lam

### Phan Blog (Data Fetching)
- Danh sach bai viet tu JSONPlaceholder: `/blog`
- Chi tiet bai viet dynamic route: `/blog/[id]`
- Hien thi thong tin tac gia + danh sach comments
- Co xử ly not-found cho id khong ton tai

File chinh:
- `src/app/blog/page.tsx`
- `src/app/blog/[id]/page.tsx`
- `src/app/blog/[id]/not-found.tsx`
- `src/types/post.ts`

### Phan Guestbook (API Routes + Server Actions)
- API GET/POST: `/api/guestbook`
- API DELETE/PUT: `/api/guestbook/[id]`
- GET co ho tro query `?limit=`
- POST co validation do dai ten/loi nhan
- Guestbook page dung Server Component + form Server Action
- Validation bang Zod cho form Guestbook
- Co kiem tra duplicate message trong 1 phut

File chinh:
- `src/app/api/guestbook/route.ts`
- `src/app/api/guestbook/[id]/route.ts`
- `src/app/guestbook/actions.ts`
- `src/app/guestbook/page.tsx`
- `src/components/guestbook-form.tsx`
- `src/components/delete-button.tsx`

### Phan Contact (Server Actions + Zod)
- Form lien he voi 4 truong
- Validation bang Zod
- Hien thi thong bao thanh cong khi submit

File chinh:
- `src/app/contact/actions.ts`
- `src/app/contact/page.tsx`

### UI nang cap (shadcn-style)
- Da su dung cac component UI tu `src/components/ui/`:
	- button
	- card
	- input
	- textarea
	- label
	- badge
	- separator

Trang da nang cap UI:
- `/blog`
- `/projects`
- `/guestbook`
- `/contact`

## 3) Bai tap nop diem (Public API)

Da chon API: REST Countries
- Danh sach: `/countries`
- Chi tiet dynamic route: `/countries/[code]`

Yeu cau ky thuat da dap ung:
- Server Component + server-side fetch
- TypeScript interfaces cho du lieu API
- Dynamic route
- Error handling
- Su dung >= 2 UI components
- Responsive cho mobile/desktop

File chinh:
- `src/app/countries/page.tsx`
- `src/app/countries/[code]/page.tsx`
- `src/types/country.ts`

## 4) Kiem tra nhanh API Guestbook

```bash
# 1. Xem danh sach
curl http://localhost:3000/api/guestbook

# 2. Them moi
curl -X POST http://localhost:3000/api/guestbook \
	-H "Content-Type: application/json" \
	-d '{"name":"Sinh vien A","message":"Bai lab rat bo ich"}'

# 3. Xem 2 phan tu moi nhat
curl "http://localhost:3000/api/guestbook?limit=2"

# 4. Sua theo id
curl -X PUT http://localhost:3000/api/guestbook/<ID> \
	-H "Content-Type: application/json" \
	-d '{"name":"Sinh vien A","message":"Noi dung da cap nhat"}'

# 5. Xoa theo id
curl -X DELETE http://localhost:3000/api/guestbook/<ID>
```

## 5) Ghi chu nop bai

- Neu can commit theo Conventional Commits, co the tach theo nhom:
	- `feat: implement blog data fetching with dynamic post detail`
	- `feat: add guestbook api routes and server actions with zod`
	- `feat: upgrade ui with reusable shadcn-style components`
	- `feat: add countries explorer for grading assignment`

- Sau khi push, gui link repository theo yeu cau cua lop.
