# CollegeFinder

**[Open the interactive demo ↗](https://groot736.github.io/groot736/colleges/)**

Search sample colleges by city, type and fee limit. Your shortlist stays in this browser.

Students can search for colleges by fees, location, course and institution type, explore a career questionnaire and track enquiries. Administrators manage the catalog and incoming requests.

[Frontend preview](https://frontend-nine-phi-85.vercel.app/) · [Search API](backend/routes/colleges.js) · [Student dashboard](frontend/src/pages/Dashboard.jsx) · [Admin dashboard](frontend/src/pages/AdminDashboard.jsx)

![CollegeFinder interface](assets/demo.png)

## Follow a search

1. [The React client](frontend/src/pages/Colleges.jsx) sends the selected filters through [Axios](frontend/src/services/api.js).
2. [The Express route](backend/routes/colleges.js) translates a budget into an upper fee bound and matches location and course text without case sensitivity. Each query returns up to 50 records.
3. Selecting a college opens its detail page. [Admission requests](backend/routes/requests.js) have their own routes and [data model](backend/models/AdmissionRequest.js).

The Vite development server forwards `/api` to port 5000. The hosted preview shows the interface. Data and account operations depend on the API and MongoDB.

## Run locally

Use Node.js with npm and a separate MongoDB development database.

```sh
git clone https://github.com/groot736/college-finder.git
cd college-finder/backend
npm ci
cp -n .env.example .env
```

Set `MONGO_URI` and `JWT_SECRET` in the local `.env`. For admin access, configure `ADMIN_EMAIL` and `ADMIN_PASSWORD` for a test account. Keep these values out of version control.

```sh
npm run dev
```

In another terminal, from the repository root, start the UI.

```sh
cd frontend
npm ci
npm run dev
```

Open [the web app](http://localhost:5173) and check [API health](http://localhost:5000/api/health). An empty database can return an empty array for a valid search.

**Sample data warning** — [seed-all.js](backend/seed-all.js) deletes the existing college collection before inserting sample records. Only use it with a disposable development database.

## Check the integration

```sh
curl 'http://localhost:5000/api/colleges?budget=200000&course=engineering'
```

Check that each returned entry meets the fee limit and includes a matching course. To test a production frontend build, run `npm run build` from `frontend/`. Set `VITE_API_URL` to the API base including `/api` when hosting the client separately.

[Subhadeep Mondal](https://github.com/groot736)
