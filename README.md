# UserForge — Full-Stack User Management System

A production-grade user management system built with **Next.js 14**, **TypeScript**, **Prisma ORM**, and **PostgreSQL**. Features a clean dark UI with full CRUD operations, search, pagination, and toast notifications.

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Framework  | Next.js 14 (App Router)             |
| Language   | TypeScript                          |
| Styling    | Tailwind CSS v3                     |
| ORM        | Prisma                              |
| Database   | PostgreSQL (or MySQL)               |
| Toasts     | react-hot-toast                     |
| Icons      | Inline SVG                          |

---

## Features

- **Dashboard** — paginated user table with stats (total, admins, users)
- **Add User** — form with validation to create new users
- **Edit User** — pre-filled form to update existing users
- **Delete User** — confirmation modal before deletion
- **Search** — debounced real-time search by name or email
- **Filter** — filter users by role (Admin / User)
- **Pagination** — server-side pagination (8 per page)
- **Toast Notifications** — success/error feedback on all actions
- **Loading States** — skeleton loaders for async data
- **Form Validation** — client-side + server-side validation
- **Responsive** — works on mobile and desktop
- **TypeScript** — fully typed throughout

---

## Project Structure

```
user-management/
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed data
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── users/
│   │   │       ├── route.ts         # GET all, POST create
│   │   │       └── [id]/route.ts    # GET one, PUT update, DELETE
│   │   ├── dashboard/
│   │   │   └── page.tsx     # Dashboard page
│   │   ├── users/
│   │   │   ├── add/page.tsx         # Add user page
│   │   │   └── [id]/page.tsx        # Edit user page
│   │   ├── globals.css      # Global design system styles
│   │   └── layout.tsx       # Root layout with sidebar
│   ├── components/
│   │   ├── Sidebar.tsx      # Navigation sidebar
│   │   ├── UserTable.tsx    # Data table with actions
│   │   └── UserForm.tsx     # Shared add/edit form
│   ├── lib/
│   │   └── prisma.ts        # Prisma client singleton
│   └── types/
│       └── index.ts         # TypeScript types
├── .env.example
├── .gitignore
├── next.config.mjs
├── package.json
└── tsconfig.json
```

---

## REST API Reference

| Method   | Endpoint          | Description           |
|----------|-------------------|-----------------------|
| `GET`    | `/api/users`      | Fetch all users (supports `?search=`, `?role=`, `?page=`, `?pageSize=`) |
| `POST`   | `/api/users`      | Create a new user     |
| `GET`    | `/api/users/:id`  | Fetch a single user   |
| `PUT`    | `/api/users/:id`  | Update a user         |
| `DELETE` | `/api/users/:id`  | Delete a user         |

### Query Parameters for GET /api/users

| Param      | Type   | Default | Description                     |
|------------|--------|---------|---------------------------------|
| `search`   | string | `""`    | Search by name or email         |
| `role`     | string | `""`    | Filter by `Admin` or `User`     |
| `page`     | number | `1`     | Page number                     |
| `pageSize` | number | `10`    | Results per page                |

### Request Body for POST / PUT

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "role": "Admin"
}
```

---

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [PostgreSQL](https://www.postgresql.org/) (or MySQL — see note below)
- npm or yarn

---

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/user-management.git
cd user-management
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and set your database connection string:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/user_management"
```

> **Using MySQL instead?**
> Change the `provider` in `prisma/schema.prisma` from `"postgresql"` to `"mysql"` and update the `DATABASE_URL` accordingly.

### 4. Create the database

Make sure your PostgreSQL server is running, then create the database:

```bash
createdb user_management
# or in psql: CREATE DATABASE user_management;
```

### 5. Run Prisma migrations

```bash
npm run db:push
# Or for a tracked migration:
npm run db:migrate
```

### 6. Generate Prisma Client

```bash
npm run db:generate
```

### 7. (Optional) Seed the database

```bash
npm run db:seed
```

This inserts 5 sample users (mix of Admin and User roles).

### 8. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Database Schema

```prisma
model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  role      String   @default("User")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

## Available Scripts

| Script            | Description                            |
|-------------------|----------------------------------------|
| `npm run dev`     | Start development server               |
| `npm run build`   | Build for production                   |
| `npm run start`   | Start production server                |
| `npm run db:push` | Push schema to database (no migration) |
| `npm run db:migrate` | Create and apply a migration        |
| `npm run db:generate` | Generate Prisma client             |
| `npm run db:studio` | Open Prisma Studio (DB GUI)          |
| `npm run db:seed` | Seed database with sample data         |

---

## Screenshots

> See `/screenshots` folder in the repository.

- `dashboard.png` — Main user table with stats, search, and pagination
- `add-user.png` — Add user form with validation
- `edit-user.png` — Edit user form pre-filled
- `delete-modal.png` — Confirmation modal before deletion

---

## Validation Rules

**Client-side & Server-side:**
- `name` — Required, minimum 2 characters
- `email` — Required, valid email format, must be unique
- `role` — Required, must be `"Admin"` or `"User"`

---

## License

MIT
