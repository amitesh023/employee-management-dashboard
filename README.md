# Employee Management Dashboard

React, Redux Toolkit, React Router and Axios, built with Vite.

## Setup

Needs Node 18 or newer.

    npm install
    npm run dev     # http://localhost:5173
    npm test
    npm run build

## Redux store

A single `employees` slice:

| Key | Purpose |
| --- | --- |
| `list` | latest GET response |
| `added` | employees created in this session |
| `status`, `error` | GET state |
| `requestId` | id of the newest GET, older responses are ignored |
| `lastUpdated` | time of the last successful fetch |
| `addStatus`, `addError` | POST state |

`added` is kept apart from `list` because DummyJSON does not save new records, so the next poll would wipe them. `selectEmployees` merges both. They are lost on a page reload.

Search, filters, sorting and page number are local state in `useTableData`. Only the listing page uses them, so they don't need to be global. They reset when you leave the page.

## Polling

`usePolling` dispatches the thunk on mount and then every 60 seconds. The cleanup clears the interval and aborts the request in flight, so nothing runs on other routes and there is never more than one timer. Filters live outside the store, so a refresh does not affect them.

## 100,000+ records

Move pagination, search, sorting and filtering to the server and send them as query parameters (`limit`, `skip` or a cursor, `sortBy`, `order`, filter fields). Keep only the current page in Redux, or use RTK Query to cache pages by query. Debounce inputs, abort stale requests, index the filtered columns in the database, and poll only the visible page. DummyJSON supports paging, sorting and search, but not combined multi-column filtering, so this needs a real backend.

## Screenshots

Add `screenshots/employee-list.png` and `screenshots/add-employee.png`.
