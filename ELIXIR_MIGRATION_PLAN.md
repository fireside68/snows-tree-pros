# Snow Tree Pros — Elixir/Phoenix Migration Plan

## Why Phoenix

The current site is a static React/Vite app. Moving to Phoenix LiveView is the right call because every new feature you want requires a real backend:

- **Contact form emails** — need a mailer
- **Photo/video uploads** — need file storage and a database
- **Contractor admin** — need authentication and CRUD
- **Hero photo shuffle** — LiveView can drive this server-side, no client state juggling

Phoenix LiveView handles all of this without stitching together a React app + a separate API + a CMS. One stack, one deploy.

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Phoenix 1.7 | LiveView, built-in uploads, great for this pattern |
| Real-time UI | Phoenix LiveView | Photo shuffle, upload progress, admin updates |
| Database | PostgreSQL + Ecto | Job sets, photos, videos, contact submissions |
| Email | Swoosh + Resend (or SMTP) | Transactional, easy to swap providers |
| File storage | Local disk (dev) → Cloudflare R2 / S3 (prod) | LiveView uploads → `ex_aws` |
| Video | Store file path, serve via `<video>` tag or embed YouTube/Vimeo links | Keeps it simple |
| Auth (admin) | `phx.gen.auth` | One contractor account, battle-tested |
| CSS | Migrate existing SCSS → PostCSS/Tailwind or keep SCSS via `sass` | Either works |

---

## Database Schema

### `job_sets`

The primary organizing unit. Each job the contractor completes is a set.

```sql
job_sets
  id            bigserial primary key
  title         text not null                        -- "Garden District Oak Removal"
  description   text
  location      text                                  -- "Garden District"
  category      text not null                        -- "tree_removal" | "tree_health" | "storm_emergency" | "outdoor_carpentry"
  completed_on  date
  featured      boolean default false                 -- appears in hero slideshow
  published     boolean default false                 -- visible on public site
  inserted_at   timestamp
  updated_at    timestamp
```

### `photos`

Photos belong to a job set. The `hero_eligible` flag controls what can rotate in the hero background.

```sql
photos
  id              bigserial primary key
  job_set_id      bigint references job_sets(id) on delete cascade
  filename        text not null
  storage_path    text not null                      -- path on disk or S3 key
  content_type    text                               -- "image/jpeg" etc
  caption         text
  hero_eligible   boolean default false              -- can appear in hero slideshow
  display_order   integer default 0
  inserted_at     timestamp
  updated_at      timestamp
```

### `videos`

Videos can belong to a job set or stand alone. Support both uploaded files and external embeds.

```sql
videos
  id            bigserial primary key
  job_set_id    bigint references job_sets(id) on delete cascade  -- nullable
  title         text
  embed_url     text                                -- YouTube/Vimeo embed URL (nullable)
  storage_path  text                                -- uploaded file path (nullable)
  content_type  text
  display_order integer default 0
  inserted_at   timestamp
  updated_at    timestamp
```

### `contact_submissions`

Store submissions even if email delivery fails. Good for the contractor to reference.

```sql
contact_submissions
  id          bigserial primary key
  name        text not null
  email       text not null
  phone       text
  message     text not null
  emailed_at  timestamp                             -- null until email confirmed sent
  inserted_at timestamp
```

---

## Application Structure

```
snow_tree_pros/
├── config/
│   ├── config.exs          # shared config, swoosh, upload limits
│   ├── dev.exs             # local storage, mailbox preview
│   ├── prod.exs            # R2/S3, real mailer
│   └── runtime.exs         # env vars (DATABASE_URL, MAILER_API_KEY, etc.)
│
├── lib/
│   ├── snow_tree_pros/
│   │   ├── portfolio/               # context — job sets, photos, videos
│   │   │   ├── job_set.ex
│   │   │   ├── photo.ex
│   │   │   └── video.ex
│   │   ├── contacts/                # context — contact form submissions
│   │   │   └── contact_submission.ex
│   │   ├── accounts/                # phx.gen.auth output — contractor login
│   │   │   └── user.ex
│   │   ├── mailer.ex                # Swoosh mailer module
│   │   └── application.ex
│   │
│   └── snow_tree_pros_web/
│       ├── live/
│       │   ├── home_live.ex                  # Public landing page
│       │   ├── home_live.html.heex
│       │   ├── job_set_live.ex               # Public portfolio detail page
│       │   ├── job_set_live.html.heex
│       │   └── admin/
│       │       ├── dashboard_live.ex         # Admin home
│       │       ├── job_set_index_live.ex     # List/manage job sets
│       │       ├── job_set_form_live.ex      # Create/edit job set + upload photos/videos
│       │       └── job_set_form_live.html.heex
│       ├── components/
│       │   ├── layouts/
│       │   │   ├── root.html.heex
│       │   │   └── app.html.heex
│       │   ├── hero_slideshow.ex             # Photo shuffle component
│       │   └── portfolio_grid.ex             # Portfolio grid component
│       ├── router.ex
│       └── endpoint.ex
│
├── priv/
│   ├── repo/migrations/
│   └── static/
│       └── uploads/                          # dev file storage root
│
└── assets/
    ├── css/
    │   └── app.css                           # migrate existing SCSS here
    └── js/
        └── app.js
```

---

## Key Feature Implementations

### 1. Hero Photo Shuffle (LiveView)

In `home_live.ex`, on mount, load all `photos` where `hero_eligible: true` and cycle through them server-side. LiveView pushes the new image index to the client every N seconds via `Process.send_after/3`.

```elixir
# home_live.ex
def mount(_params, _session, socket) do
  hero_photos = Portfolio.list_hero_photos()
  if connected?(socket), do: schedule_next_slide()

  {:ok, assign(socket,
    hero_photos: hero_photos,
    current_slide: 0
  )}
end

def handle_info(:next_slide, socket) do
  schedule_next_slide()
  next = rem(socket.assigns.current_slide + 1, length(socket.assigns.hero_photos))
  {:noreply, assign(socket, current_slide: next)}
end

defp schedule_next_slide do
  Process.send_after(self(), :next_slide, 6_000)
end
```

The HEEX template uses `phx-update="ignore"` on the image wrapper so CSS transitions play smoothly without LiveView thrashing the DOM.

### 2. Contact Form → Email

The contact form LiveView validates on change, saves the submission to the DB, then emails.

```elixir
# In contact form LiveView handle_event
def handle_event("submit", %{"contact_submission" => params}, socket) do
  case Contacts.create_submission(params) do
    {:ok, submission} ->
      SnowTreePros.Emails.contact_notification(submission)
      |> SnowTreePros.Mailer.deliver()

      {:noreply, assign(socket, form_sent: true)}

    {:error, changeset} ->
      {:noreply, assign(socket, form: to_form(changeset))}
  end
end
```

`lib/snow_tree_pros/emails.ex` holds Swoosh email templates. In dev, Swoosh's built-in local mailbox (at `/dev/mailbox`) lets you preview emails without a real provider.

**Recommended provider for prod:** Resend.com — generous free tier, great deliverability, Swoosh adapter available.

### 3. Admin Photo/Video Upload (LiveView Uploads)

LiveView has native chunked upload support. The admin `job_set_form_live.ex` uses `allow_upload/3`:

```elixir
def mount(%{"id" => id}, _session, socket) do
  job_set = Portfolio.get_job_set!(id)

  {:ok, socket
    |> assign(job_set: job_set)
    |> allow_upload(:photos,
        accept: ~w(.jpg .jpeg .png .webp),
        max_entries: 20,
        max_file_size: 20_000_000)       # 20MB
    |> allow_upload(:videos,
        accept: ~w(.mp4 .mov .webm),
        max_entries: 5,
        max_file_size: 500_000_000)}     # 500MB
end
```

On save, iterate `consume_uploaded_entries/3` to copy files to their final location (local disk in dev, R2 in prod) and create `Photo` / `Video` records.

### 4. Portfolio Job Sets (Public)

Each job set gets its own public URL: `/portfolio/:id` or `/portfolio/:slug`. The page shows:
- Title, location, category badge, date
- Photo gallery (click to enlarge)
- Video player (if videos exist)
- Related job sets in the same category

The main portfolio section on the landing page shows a grid of featured/recent sets with the "shuffle" button regenerating a random selection — same as current behavior, but from the database.

### 5. Video Display

Two modes:
- **Uploaded video**: `<video controls>` tag with the storage path as `src`
- **YouTube/Vimeo embed**: store the embed URL and render in an `<iframe>`

The admin form auto-detects which one the contractor is adding (paste a YouTube link vs upload a file).

### 6. Admin Authentication

Run `mix phx.gen.auth Accounts User users` to scaffold a complete login system. Then protect admin routes in the router:

```elixir
scope "/admin", SnowTreeProsWeb.Admin do
  pipe_through [:browser, :require_authenticated_user]

  live "/", DashboardLive
  live "/job-sets", JobSetIndexLive
  live "/job-sets/new", JobSetFormLive, :new
  live "/job-sets/:id/edit", JobSetFormLive, :edit
end
```

The contractor gets one account. No self-registration needed — just create it in seeds or via `iex -S mix`.

---

## Migration Steps

### Phase 1: Project Bootstrap
1. `mix phx.new snow_tree_pros --live --database postgres`
2. Configure `config/dev.exs` with local DB credentials
3. Add Swoosh, ex_aws (for R2/S3 later) to `mix.exs`
4. Run `mix phx.gen.auth Accounts User users`
5. Create Ecto migrations for `job_sets`, `photos`, `videos`, `contact_submissions`
6. Run `mix ecto.setup`

### Phase 2: Port the Public Site
1. Translate `SnowTreePros.jsx` → `home_live.ex` + `home_live.html.heex`
2. Migrate SCSS from `src/styles/` → `assets/css/`
3. Wire up hero slideshow with LiveView (`schedule_next_slide`)
4. Port contact form to LiveView with Ecto changeset validation
5. Portfolio grid section pulls from DB (empty at first, placeholder fallback)

### Phase 3: Contact Email
1. Add `swoosh` adapter + Resend config
2. Create `SnowTreePros.Emails` module with contact notification template
3. Test with Swoosh local mailbox in dev
4. Set `RESEND_API_KEY` env var in prod

### Phase 4: Admin Interface
1. Build `JobSetFormLive` with `allow_upload` for photos + videos
2. Local file storage for dev (copy to `priv/static/uploads/`)
3. Implement `consume_uploaded_entries` → create DB records
4. Build `JobSetIndexLive` — list, publish/unpublish, delete
5. Build public `/portfolio/:id` detail page

### Phase 5: Cloud Storage (prod)
1. Set up Cloudflare R2 bucket (S3-compatible, cheap, no egress fees)
2. Add `ex_aws` + `ex_aws_s3` to mix deps
3. Create `SnowTreePros.Storage` module that swaps between local and R2 based on env
4. Update `consume_uploaded_entries` to upload to R2 in prod

### Phase 6: Deploy
1. Provision a $6/mo Fly.io machine (Elixir deploys great on Fly)
2. Add a Fly Postgres instance
3. Set env vars: `DATABASE_URL`, `SECRET_KEY_BASE`, `RESEND_API_KEY`, `R2_*`
4. `fly deploy`

---

## Environment Variables (prod)

```bash
DATABASE_URL=postgresql://...
SECRET_KEY_BASE=...          # mix phx.gen.secret

# Email
RESEND_API_KEY=re_...

# Cloudflare R2
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
R2_BUCKET=snow-tree-pros
R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
```

---

## Key Dependencies (`mix.exs`)

```elixir
defp deps do
  [
    {:phoenix, "~> 1.7"},
    {:phoenix_ecto, "~> 4.6"},
    {:ecto_sql, "~> 3.12"},
    {:postgrex, ">= 0.0.0"},
    {:phoenix_html, "~> 4.1"},
    {:phoenix_live_reload, "~> 1.2", only: :dev},
    {:phoenix_live_view, "~> 1.0"},
    {:heroicons, "~> 0.5"},          # icon replacement for lucide-react
    {:swoosh, "~> 1.17"},
    {:finch, "~> 0.19"},             # HTTP client for Swoosh/Resend
    {:ex_aws, "~> 2.5"},
    {:ex_aws_s3, "~> 2.5"},
    {:hackney, "~> 1.18"},           # ex_aws HTTP adapter
    {:jason, "~> 1.2"},
    {:dns_cluster, "~> 0.1.1"},
    {:bandit, "~> 1.5"},
  ]
end
```

---

## What Stays the Same

- All the copy, New Orleans local flavor, service categories
- The SCSS — it migrates directly to `assets/css/`, just swap the build step
- The logo and any images already in the repo
- The phone number, email address, all contact info
- The overall page layout and visual design

The React components translate 1:1 to HEEX templates. The main difference is `useState` → LiveView assigns, `useEffect` → `handle_info`, and event handlers become `phx-click` / `handle_event`.

---

## Effort Estimate by Phase

| Phase | Scope |
|---|---|
| 1: Bootstrap | ~1 hour |
| 2: Port public site | ~4-6 hours |
| 3: Contact email | ~1-2 hours |
| 4: Admin interface | ~6-8 hours |
| 5: Cloud storage | ~2-3 hours |
| 6: Deploy | ~1-2 hours |

Total rough range: **15-22 hours** of focused work. Phases 1-3 get you a live site with email. Phases 4-6 add the full contractor CMS.
