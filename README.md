# Case Study No. 47 – STATUSWATCH – CHECKING SERVICE HEALTH WITH PROMISE COMBINATORS

## 1. Project Overview

STATUSWATCH is a React-based service monitoring dashboard developed for a College ERP system.

It checks the health of five services: Login, Fees, Timetable, Results, and Hostel. It displays whether each service is Up, Down, or Timeout.

The project demonstrates JavaScript Promise combinators to handle multiple asynchronous operations.

## 2. Objectives

- Monitor the health of multiple ERP services.
- Use `Promise.allSettled()` to check all services independently.
- Use `Promise.race()` to implement timeout handling.
- Experiment with `Promise.all()`, `Promise.race()`, and `Promise.any()`.
- Compare parallel and sequential execution times.

## 3. Technologies Used

- React.js
- JavaScript
- HTML
- CSS
- Vite
- JavaScript Promises

## 4. Project Structure

```text
Case_Study_47/
│
├── react-app/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   │
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── screenshots/
│   ├── dashboard.png
│   ├── experiments.png
│   └── timing.png
│
└── README.md
```

## 5. Features

1. Checks five College ERP services.
2. Displays service status as Up, Down, or Timeout.
3. Uses a 2000 ms timeout limit.
4. Shows the overall system status:
   - All systems operational
   - Partial outage
   - Major outage
5. Demonstrates Promise combinators.
6. Compares parallel and sequential execution time.

## 6. Promise Combinators Used

### Promise.all()

Waits for all promises to complete successfully. If one promise fails, the entire operation rejects.

### Promise.allSettled()

Waits for every promise to finish, whether successful or failed. It is used in the main dashboard.

### Promise.race()

Returns the result of the first promise that settles. It is used for timeout handling.

### Promise.any()

Returns the first successfully fulfilled promise, even if other promises fail.

## 7. Execution Steps

1. Open the project folder in VS Code.
2. Open the terminal.
3. Navigate to the React application:

```bash
cd react-app
```

4. Install dependencies:

```bash
npm install
```

5. Start the application:

```bash
npm run dev
```

6. Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

7. Click **Check Services** to check the ERP services.
8. Click **Run Experiments** to test the Promise combinators.

## 8. Time Comparison

The dashboard checks all five services in parallel and compares the execution time with sequential checking.

Example result:

- Parallel Execution: 2001 ms
- Sequential Execution: 6977 ms

Parallel execution is faster because all service checks run at the same time.

## 9. Analytical Questions

### Q1. Why is Promise.all() unsuitable for a status page?

Promise.all() rejects when even one promise fails. Therefore, it cannot independently display the status of all services.

Promise.allSettled() is more suitable because it gives the result of every service.

### Q2. Does withTimeout() cancel the slow operation?

No. Promise.race() only decides which result is returned first. The original operation continues running in the background.

### Q3. When would Promise.any() be useful in a real application?

Promise.any() is useful when an application has multiple backup servers or services. It returns the first successful response.

## 10. Screenshots

The screenshots are stored in the `screenshots` folder.

1. Dashboard – Displays the overall system status and service details.
2. Promise Experiments – Displays the results of Promise.all(), Promise.race(), and Promise.any().
3. Time Comparison – Displays parallel and sequential execution times.

## 11. Outcome

The STATUSWATCH project successfully demonstrates service monitoring using JavaScript Promise combinators in a React application.

It shows how asynchronous operations can be handled efficiently, how service failures can be detected independently, and how parallel execution improves performance.