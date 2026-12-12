import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import cities from "../data/cities";
import Button from "../components/button";
import "../styles/Explore.css";

function Explore({bucketList, setBucketList}) {

    //user can search places
    const [selectedCity, setSelectedCity] = useState(null);
    const [places, setPlaces] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("");

    useEffect(() => {
        if (!selectedCity) {
            setPlaces([]);
            return;
        }
        async function fetchPlaces() {
            setLoading(true);
            setError("");

            try {
                const response = await fetch(
                    `/api/places/city/${encodeURIComponent(selectedCity.name)}`
                );
                if (!response.ok) {
                    throw new Error("Could not load places.");
                }
                const data = await response.json();
                setPlaces(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        fetchPlaces();
    }, [selectedCity]);
    async function addToBucketList(place, selectedCity) {
        const alreadyAdded = bucketList.some(
            (item) =>
                item.name.toLowerCase() === place.name.toLowerCase() &&
                item.city === selectedCity.name
        );
        if (alreadyAdded) {
            setMessage(
                `${place.name} already in your bucket list`
            );
            return;
        }
        try {
            const response = await fetch("/api/bucketlist", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    placeName: place.name,
                    city: selectedCity.name,
                    country: place.country
                })
            });
            if (!response.ok) {
                throw new Error("Could not add item to bucket list");
            }

            const savedItem = await response.json();
            const newPlace = {
                id: place.id,
                name: place.name,
                city: selectedCity.name
            };
            setBucketList((previousList) => [...bucketList, newPlace]);
            setMessage(`${place.name} added to your bucket list`);
        } catch (error) {
            setMessage(error.message);
        }
    }
    return (
        <main>
            <h2>Explore the Cities</h2>
            {!selectedCity && (
                <section>
                    {cities.map((city) => (
                        <div key={city.id}>
                            <h3>{city.name}</h3>
                            <Button onClick={() => {setSelectedCity(city); setMessage("");}}>Explore {city.name}</Button>
                
                </div>
            ))}
            </section>
            )}

            {selectedCity && (
                <section>
                    <Button onClick={() => {setSelectedCity(null); setMessage("");}}>
                        Back to Cities
                    </Button>
                    <h2>{selectedCity.name}</h2>
                    <h3>Places to visit</h3>
                    {message && (
                        <div className="message">{message}</div>
                    )}
                    {loading && <p>Loading places...</p>}
                    {error && <p>{error}</p>}
                    {!loading && !error && places.length === 0 && (
                        <p>No places found for this city.</p>
                    )}
                    {!loading && places.map((place) => (
                            <div key={place.id}>
                            <h4>{place.name}</h4>
                            <Button
                            onClick={() => addToBucketList(place, selectedCity)}>
                                Add to bucketlist
                            </Button>
                            <Link className="quiz-link"
                                  to={`/quiz/${selectedCity.id}/${encodeURIComponent(place.name)}`}>
                            Take Quiz
                            </Link>
                        </div>
                    ))}
                </section>
            )}
        </main>
    );

}

export default Explore;