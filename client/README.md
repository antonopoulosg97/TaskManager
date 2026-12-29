# TaskManager frontend

The React frontend of TaskManager. See the [main README](../README.md#frontend) for what it does and how it is organised.

## Settings

Create the file `.env.local` in this folder with the address of the API. It is not committed.

```
VITE_API_URL=https://localhost:7000/api/v1
```

Use `http://localhost:8081/api/v1` instead for the API of the Docker deploy. Restart `npm run dev` after changing it.

## Commands

```bash
npm install      # install the dependencies
npm run dev      # start the development server on http://localhost:5173
npm run build    # check the types and build for production into dist/
npm run lint     # check the code with Oxlint
```
