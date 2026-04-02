# PostgreSQL 16.2-alpine + pgAdmin on Docker (Mac)

A step-by-step guide to running a lightweight PostgreSQL 16.2-alpine container alongside pgAdmin 4 on Docker Desktop for Mac.

---

## Prerequisites

- Docker Desktop installed and running on your Mac
- Terminal access

https://docs.docker.com/desktop/setup/install/mac-install/

---

## Step 1 — Create a Docker Network

Creates a shared network so PostgreSQL and pgAdmin can communicate by container name.

```bash
docker network create pg-network
```

---

## Step 2 — Pull & Run PostgreSQL 16.2-alpine

### Pull the image

```bash
docker pull postgres:16.2-alpine
```

**Why alpine?** The alpine image is ~85 MB vs ~400 MB for the standard Debian-based image — same PostgreSQL, much lighter footprint.

### Run the container

```bash
docker run -d \
  --name postgres16 \
  --network pg-network \
  -e POSTGRES_USER=app_user \
  -e POSTGRES_PASSWORD=app_password \
  -e POSTGRES_DB=mydb \
  -v pgdata:/var/lib/postgresql/data \
  -p 5432:5432 \
  postgres:16.2-alpine
```

| Flag | Purpose |
|------|---------|
| `-d` | Run in detached (background) mode |
| `--name postgres16` | Assign a recognizable container name |
| `--network pg-network` | Attach to the shared Docker network |
| `-e POSTGRES_USER` | Create a superuser with this name |
| `-e POSTGRES_PASSWORD` | Set the superuser password |
| `-e POSTGRES_DB` | Create this database on first start |
| `-v pgdata:/var/lib/postgresql/data` | Persist data in a named Docker volume |
| `-p 5432:5432` | Expose PostgreSQL port to the host |

---

## Step 3 — Pull & Run pgAdmin 4

### Pull the image

```bash
docker pull dpage/pgadmin4
```

### Run the container

```bash
docker run -d \
  --name pgadmin4 \
  --network pg-network \
  -e PGADMIN_DEFAULT_EMAIL=admin@admin.com \
  -e PGADMIN_DEFAULT_PASSWORD=admin \
  -p 5050:80 \
  dpage/pgadmin4
```

| Flag | Purpose |
|------|---------|
| `--network pg-network` | Same network as the PostgreSQL container |
| `-e PGADMIN_DEFAULT_EMAIL` | Login email for the pgAdmin UI |
| `-e PGADMIN_DEFAULT_PASSWORD` | Login password for the pgAdmin UI |
| `-p 5050:80` | Access pgAdmin at `http://localhost:5050` |

---

## Step 4 — Connect pgAdmin to PostgreSQL

1. Open your browser and go to [http://localhost:5050](http://localhost:5050)
2. Log in with `admin@admin.com` / `admin`
3. Click **Add New Server**
4. Fill in the **General** tab:
   - **Name:** `postgres16` (any label you prefer)
5. Fill in the **Connection** tab:

   | Field | Value |
   |-------|-------|
   | Host name/address | `postgres16` (the container name) |
   | Port | `5432` |
   | Maintenance database | `mydb` |
   | Username | `app_user` |
   | Password | `app_password` |

6. Click **Save** — you should see the server appear in the left panel.

---

## Useful Commands

```bash
# Check running containers
docker ps

# Stop containers
docker stop postgres16 pgadmin4

# Start containers again
docker start postgres16 pgadmin4

# Remove containers (data volume is preserved)
docker rm postgres16 pgadmin4

# Connect via psql inside the container
docker exec -it postgres16 psql -U app_user -d mydb
```

---

## Clean Up

```bash
# Remove containers and the named volume (WARNING: deletes all data)
docker rm -f postgres16 pgadmin4
docker volume rm pgdata
docker network rm pg-network
```
---

---

## Log in to the PgAdmin UI tool, connect to the PostgreSQL database using the credentials provided in Docker, and execute the following SQL scripts to set up the data.

sql
-- Create the schema
CREATE SCHEMA my_test;

-- Create Table
CREATE TABLE my_test.cars (
  id      SERIAL       PRIMARY KEY,
  make    VARCHAR(100) NOT NULL,
  model   VARCHAR(100) NOT NULL,
  year    SMALLINT     NOT NULL CHECK (year >= 1886 AND year <= EXTRACT(YEAR FROM NOW()) + 1)
);

-- Insert seed data 
INSERT INTO my_test.cars (make, model, year) VALUES
  ('Toyota', 'Camry',   2020),
  ('Honda',  'Civic',   2019),
  ('Ford',   'Mustang', 2021);

-- Verify
SELECT * FROM my_test.cars;

---