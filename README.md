# Discover Nanchang City — Hero City of China

A dynamic city introduction & travel website built as a university web
development team project. Built with **Node.js + Express** (backend),
**MySQL** (database), and **HTML5 + CSS3 + JavaScript + Bootstrap 5**
(frontend). Includes a full **CRUD admin panel** for managing scenic spot
and local food data stored in the database.

---

## 1. Project Structure

```
nanchang-website/
├── server.js                 # Express app entry point
├── package.json              # Node.js dependencies
├── .env.example               # Copy to .env and fill in your DB credentials
├── config/
│   └── db.js                 # MySQL connection pool
├── routes/
│   ├── scenery.js            # CRUD API for scenic spots
│   └── food.js               # CRUD API for local food
├── database/
│   └── nanchang.sql          # Full database creation script + seed data
└── public/                   # Front-end static files
    ├── index.html            # Homepage
    ├── scenery.html          # Scenic Spots page (dynamic)
    ├── food.html              # Local Food page (dynamic)
    ├── guide.html             # Travel Guide page
    ├── admin.html              # Admin CRUD panel
    ├── css/style.css
    └── js/
        ├── main.js            # Fetches & renders public data
        └── admin.js            # Full CRUD logic for the admin panel
```

---

## 2. Requirements

- [Node.js](https://nodejs.org/) v18 or later
- [MySQL](https://dev.mysql.com/downloads/) 5.7 or later (8.0 recommended)
- A code editor (VS Code recommended)

---

## 3. Setup Steps (Local Machine)

### Step 1 — Install MySQL and create the database

1. Make sure your local MySQL server is running.
2. Open a terminal (or MySQL Workbench / command line client) and log in:
   ```bash
   mysql -u root -p
   ```
3. Run the provided SQL script to create the database, tables, and seed data:
   ```bash
   source /full/path/to/nanchang-website/database/nanchang.sql;
   ```
   Or from your regular terminal (not inside the mysql client):
   ```bash
   mysql -u root -p < database/nanchang.sql
   ```
4. Verify it worked:
   ```sql
   USE nanchang_db;
   SELECT * FROM nanchang_scenery;
   SELECT * FROM nanchang_food;
   ```
   You should see 5 rows in each table.

### Step 2 — Configure environment variables

1. In the project root, copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in your own MySQL username/password:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=nanchang_db
   DB_PORT=3306
   PORT=3000
   ```

### Step 3 — Install Node.js dependencies

From the project root:
```bash
npm install
```
This installs `express`, `mysql2`, `cors`, `dotenv`, and `body-parser`.

### Step 4 — Run the server

```bash
npm start
```
You should see:
```
✅ Connected to MySQL database: nanchang_db
🚀 Discover Nanchang City server running at http://localhost:3000
```

### Step 5 — Open the website

Go to **http://localhost:3000** in your browser. Navigate between:
- **Home** — overview + featured scenic spots/food pulled from the database
- **Scenic Spots** — all scenic spots, loaded dynamically
- **Local Food** — all local food, loaded dynamically
- **Travel Guide** — static travel tips
- **Admin** — full CRUD management panel

> Optional (development only): run `npm run dev` instead of `npm start` if
> you have `nodemon` installed — it auto-restarts the server on file changes.

---

## 4. Using the Admin Panel (CRUD)

Go to **http://localhost:3000/admin.html**

- **Create**: Fill in the form on the left (under either the "Scenic Spots"
  or "Local Food" tab) and click **Save**.
- **Read**: All records automatically appear in the table on the right.
- **Update**: Click the pencil icon on any row to load it into the form,
  edit the fields, then click **Update**.
- **Delete**: Click the trash icon on any row, then confirm in the popup
  dialog.

All changes are written directly to MySQL and instantly reflected on the
public Scenic Spots / Local Food pages (refresh the page to see it).

---

## 5. API Reference

| Method | Endpoint             | Description                  |
|--------|-----------------------|-------------------------------|
| GET    | `/api/scenery`         | Get all scenic spots          |
| GET    | `/api/scenery/:id`     | Get one scenic spot           |
| POST   | `/api/scenery`         | Create a new scenic spot      |
| PUT    | `/api/scenery/:id`     | Update a scenic spot          |
| DELETE | `/api/scenery/:id`     | Delete a scenic spot          |
| GET    | `/api/food`             | Get all food items            |
| GET    | `/api/food/:id`         | Get one food item             |
| POST   | `/api/food`             | Create a new food item        |
| PUT    | `/api/food/:id`         | Update a food item            |
| DELETE | `/api/food/:id`         | Delete a food item            |

All endpoints return JSON in the shape `{ success: true/false, data / message }`.

---

## 6. Database Design

### Table: `nanchang_scenery`

| Column        | Type          | Description                              |
|---------------|---------------|-------------------------------------------|
| id            | INT, PK, AI    | Unique scenic spot ID                     |
| name          | VARCHAR(100)   | Scenic spot name                          |
| introduction  | TEXT           | Description / history                     |
| address       | VARCHAR(200)   | Physical address                          |
| opening_time  | VARCHAR(100)   | Opening hours                             |
| ticket_price  | VARCHAR(50)    | Ticket price (or "Free")                  |
| image_url     | VARCHAR(255)   | Picture URL                               |
| created_at    | TIMESTAMP      | Row creation time (auto)                  |
| updated_at    | TIMESTAMP      | Last update time (auto)                   |

### Table: `nanchang_food`

| Column          | Type          | Description                              |
|-----------------|---------------|--------------------------------------------|
| id              | INT, PK, AI    | Unique food item ID                        |
| name            | VARCHAR(100)   | Dish name                                  |
| feature         | VARCHAR(200)   | Short highlight / tag                      |
| taste           | VARCHAR(100)   | Taste profile                              |
| introduction    | TEXT           | Description / origin                       |
| recommend_shop  | VARCHAR(150)   | Recommended restaurant                     |
| image_url       | VARCHAR(255)   | Picture URL                                |
| created_at      | TIMESTAMP      | Row creation time (auto)                   |
| updated_at      | TIMESTAMP      | Last update time (auto)                    |

---

## 7. Troubleshooting

| Problem | Fix |
|---|---|
| `❌ Failed to connect to MySQL database` | Check `.env` values match your local MySQL username/password; make sure MySQL is running. |
| Pages load but show "Could not load..." | The server isn't running, or the database/tables weren't created — re-run `database/nanchang.sql`. |
| Port 3000 already in use | Change `PORT` in `.env` to another value, e.g. `3001`. |
| `npm install` fails | Make sure you have an internet connection and Node.js v18+ installed. |

---

## 8. Tech Stack Summary

- **Frontend**: HTML5, CSS3 (custom design tokens), vanilla JavaScript (Fetch API), Bootstrap 5
- **Backend**: Node.js, Express.js (REST API, CRUD routes)
- **Database**: MySQL (`mysql2` driver, connection pool, parameterized queries)
- **Other**: dotenv (config), cors (cross-origin support during development)
