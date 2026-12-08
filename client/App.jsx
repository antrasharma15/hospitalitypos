
import { useEffect, useState } from "react";

function App() {

    const [status, setStatus] = useState("Checking server...");

    useEffect(() => {

        fetch("http://localhost:5000/api/health")
            .then((response) => response.json())
            .then((data) => {
                setStatus(data.status);
            })
            .catch((error) => {
                console.error("Error:", error);
                setStatus("Server unavailable");
            });

    }, []);

    return (
        <div>
            <h1>My Restaurant POS</h1>
            <h2>Server status: {status}</h2>
        </div>
    );
}

export default App;
