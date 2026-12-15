import { Link, useLocation } from "react-router-dom";

function Results() {
    const location = useLocation();
    const score = location.state?.score ?? 0;
    const total = location.state?.total ?? 0;
    const place = location.state?.place ?? "Travel Quiz";
    const category = location.state?.category ?? "All";

    return (
        <main>
            <h2>Quiz complete!</h2>
            <h2>{place}</h2>
            <p>Category: {category}</p>
            <p>Your Score: {score}/{total}</p>
            <p>
                {total > 0 && score === total
                ? "Excellent work!"
                : "Keep practicing and learning!"}
            </p>
            <Link to="/explore">Explore more places</Link>
        </main>
    );
}

export default Results;