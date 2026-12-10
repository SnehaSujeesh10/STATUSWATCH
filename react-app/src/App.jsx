import { useState } from "react";
import "./App.css";

function App() {
    const services = ["Login", "Fees", "Timetable", "Results", "Hostel"];

    const [results, setResults] = useState([]);
    const [status, setStatus] = useState("Not checked yet");
    const [experiments, setExperiments] = useState("");
    const [timing, setTiming] = useState("");

    function checkService(name) {
        return new Promise((resolve, reject) => {
            let time = Math.floor(Math.random() * 2801) + 200;

            setTimeout(() => {
                if (Math.random() < 0.2) {
                    reject("Service Failed");
                } else {
                    resolve({ name: name, ms: time });
                }
            }, time);
        });
    }

    function withTimeout(promise, ms) {
        let timer;

        let timeout = new Promise((resolve, reject) => {
            timer = setTimeout(() => reject("Timeout"), ms);
        });

        return Promise.race([promise, timeout])
            .finally(() => clearTimeout(timer));
    }

    async function checkDashboard() {
        let start = Date.now();

        let data = await Promise.allSettled(
            services.map(name =>
                withTimeout(checkService(name), 2000)
            )
        );

        let failed = 0;

        let table = data.map((item, index) => {
            if (item.status === "fulfilled") {
                return {
                    name: services[index],
                    status: "Up",
                    time: item.value.ms + " ms"
                };
            }

            failed++;

            return {
                name: services[index],
                status: item.reason === "Timeout" ? "Timeout" : "Down",
                time: "-"
            };
        });

        setResults(table);

        if (failed >= 3) {
            setStatus("Major outage");
        } else if (failed > 0) {
            setStatus("Partial outage");
        } else {
            setStatus("All systems operational");
        }

        let parallelTime = Date.now() - start;

        let secondStart = Date.now();

        for (let name of services) {
            try {
                await withTimeout(checkService(name), 2000);
            } catch (error) {
                // Continue checking
            }
        }

        let sequentialTime = Date.now() - secondStart;

        setTiming(
            "Parallel: " + parallelTime +
            " ms | Sequential: " + sequentialTime + " ms"
        );
    }

    async function runExperiments() {
        let output = [];

        output.push("PROMISE.ALL");

        for (let i = 1; i <= 5; i++) {
            try {
                await Promise.all([
                    Promise.resolve("Login"),
                    Promise.reject("Fees Failed")
                ]);
            } catch (error) {
                output.push("Run " + i + ": Rejected - " + error);
            }
        }

        output.push("PROMISE.RACE");

        for (let i = 1; i <= 5; i++) {
            let result = await Promise.race([
                new Promise(resolve =>
                    setTimeout(() => resolve("Service A finished first"), 100)
                ),
                new Promise(resolve =>
                    setTimeout(() => resolve("Service B finished later"), 300)
                )
            ]);

            output.push("Run " + i + ": " + result);
        }

        output.push("PROMISE.ANY");

        for (let i = 1; i <= 5; i++) {
            let result = await Promise.any([
                Promise.reject("Service A failed"),
                Promise.resolve("Service B worked")
            ]);

            output.push("Run " + i + ": " + result);
        }

        setExperiments(output.join("\n"));
    }

    return (
        <div>
            <header>
                <h1>STATUSWATCH</h1>
                <p>College ERP Service Monitoring</p>
            </header>

            <main>
                <section>
                    <h2>System Status</h2>
                    <h3>{status}</h3>
                    <button onClick={checkDashboard}>
                        Check Services
                    </button>
                </section>

                <section>
                    <h2>Service Details</h2>

                    <table>
                        <thead>
                            <tr>
                                <th>Service</th>
                                <th>Status</th>
                                <th>Response Time</th>
                            </tr>
                        </thead>

                        <tbody>
                            {results.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.name}</td>
                                    <td>{item.status}</td>
                                    <td>{item.time}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                <section>
                    <h2>Promise Experiments</h2>
                    <button onClick={runExperiments}>
                        Run Experiments
                    </button>
                    <pre>{experiments}</pre>
                </section>

                <section>
                    <h2>Time Comparison</h2>
                    <p>{timing || "Waiting for results..."}</p>
                </section>
            </main>

            <footer>
                Case Study 47 | Full Stack Development
            </footer>
        </div>
    );
}

export default App;