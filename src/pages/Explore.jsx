
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import cities from "../data/cities";
import Button from "../components/button";
import StatusMessage from "../components/StatusMessage";

import "../styles/Explore.css";

function Explore({ setBucketList }) {
    const [selectedCity, setSelectedCity] = useState(null);
    const [places, setPlaces] = useState([]);
    const [search, setSearch] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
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

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchPlaces();
    }, [selectedCity]);

    async function addToBucketList(place) {
        try {
            const existingResponse = await fetch("/api/bucketlist");

            if (!existingResponse.ok) {
                throw new Error("Could not check your bucket list.");
            }

            const existingItems = await existingResponse.json();

            const alreadyAdded = existingItems.some(
                (item) =>
                    item.placeName.toLowerCase() ===
                    place.name.toLowerCase() &&
                    item.city.toLowerCase() ===
                    place.city.toLowerCase()
            );

            if (alreadyAdded) {
                setMessage(`${place.name} is already saved.`);
                return;
            }

            const response = await fetch("/api/bucketlist", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    placeName: place.name,
                    city: place.city,
                    country: place.country,
                    visited: false
                })
            });

            if (!response.ok) {
                throw new Error("Could not add place.");
            }

            const savedItem = await response.json();

            const newItem = {
                id: savedItem.id,
                name: savedItem.placeName,
                city: savedItem.city,
                country: savedItem.country,
                visited: savedItem.visited
            };

            setBucketList((previousList) => [
                ...previousList,
                newItem
            ]);

            setMessage(`${place.name} added successfully!`);
            setError("");

        } catch (err) {
            setError(err.message);
        }
    }

    const filteredPlaces = places.filter((place) => {
        const searchText = search.toLowerCase();

        return (
            place.name.toLowerCase().includes(searchText) ||
            (place.description || "").toLowerCase().includes(searchText) ||
            (place.category || "").toLowerCase().includes(searchText)
        );
    });

    return (
        <main>
            <h1>Explore Cities and Attractions</h1>

            {!selectedCity && (
                <section className="city-grid">
                    {cities.map((city) => (
                        <article key={city.id} className="city-card">
                            <h2>{city.name}</h2>

                            <Button
                                onClick={() => {
                                    setSelectedCity(city);
                                    setSearch("");
                                    setMessage("");
                                    setError("");
                                }}
                            >
                                Explore {city.name}
                            </Button>
                        </article>
                    ))}
                </section>
            )}

            {selectedCity && (
                <section>
                    <Button
                        onClick={() => {
                            setSelectedCity(null);
                            setSearch("");
                            setMessage("");
                            setError("");
                        }}
                    >
                        Back to Cities
                    </Button>

                    <h2>{selectedCity.name}</h2>

                    <StatusMessage message={message} />
                    <StatusMessage message={error} type="error" />

                    <label htmlFor="place-search">
                        Search attractions
                    </label>

                    <input
                        id="place-search"
                        type="search"
                        placeholder="Search by name, description or category"
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                    />

                    {loading && <p>Loading places...</p>}

                    {!loading && !error && (
                        <section className="place-grid">
                            {filteredPlaces.length === 0 ? (
                                <p>No matching attractions found.</p>
                            ) : (
                                filteredPlaces.map((place) => (
                                    <article
                                        key={place.id}
                                        className="place-card"
                                    >
                                        {place.imageUrl && (
                                            <img
                                                src={place.imageUrl}
                                                alt={`${place.name} attraction`}
                                            />
                                        )}

                                        <h3>{place.name}</h3>

                                        <p>
                                            {place.city}, {place.country}
                                        </p>

                                        <p>
                                            Category: {place.category || "Attraction"}
                                        </p>

                                        <p>{place.description}</p>

                                        <Button
                                            onClick={() =>
                                                addToBucketList(place)
                                            }
                                        >
                                            Add to Bucket List
                                        </Button>

                                        <Link
                                            className="quiz-link"
                                            to={`/quiz/${selectedCity.id}/${encodeURIComponent(place.name)}`}
                                        >
                                            Take Quiz
                                        </Link>
                                    </article>
                                ))
                            )}
                        </section>
                    )}
                </section>
            )}
        </main>
    );
}

export default Explore;
