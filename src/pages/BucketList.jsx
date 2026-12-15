import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import Button from "../components/button";
import FormField from "../components/FormField.jsx";
import StatusMessage from "../components/StatusMessage.jsx";

function BucketList({ bucketList, setBucketList }) {
    const[loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [filter, setFilter] = useState("all");
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        placeName: "",
        city: "",
        country: "",
        visited:false
    });

    useEffect(() => {
        async function fetchBucketList() {
            try {
                const response = await fetch("/api/bucketlist");
                if(!response.ok) {
                    throw new Error("Could not load bucket list.");
                }
                const data = await response.json();

                setBucketList(data.map((item) => ({
                    id: item.id,
                    name: item.placeName,
                    city: item.city,
                    country: item.country,
                    visited: item.visited
                })));

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchBucketList();
    }, [setBucketList]);

    function startEditing(place) {
        setEditingId(place.id);

        setFormData({
            placeName: place.name,
            city: place.city,
            country: place.country,
            visited: place.visited
        });

        setMessage("");
        setError("");
    }

    async function saveChanges(event) {
        event.preventDefault();

        if (
            !formData.placeName.trim() ||
            !formData.city.trim() ||
            !formData.country.trim()
        ) {
            setError("Please complete all required fields.");
            return;
        }

        try {
            const response = await fetch(
                `/api/bucketlist/${editingId}`,
                {
                    method: "PUT",
                    headers: {
                        "content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        placeName: formData.placeName.trim(),
                        city: formData.city.trim(),
                        country: formData.country.trim(),
                        visited: formData.visited
                    })
                }
            );
                if (!response.ok) {
                    throw new Error("Could not update item.");
                }
                const updatedItem = await response.json();

                setBucketList((previousList) =>
                    previousList.map((place) =>
                        place.id === updatedItem.id
                    ? {
                        id: updatedItem.id,
                        name: updatedItem.placeName,
                        city: updatedItem.city,
                        country: updatedItem.country,
                        visited: updatedItem.visited
                            }
                            :place
                    )
                );

                setEditingId(null);
                setMessage("Bucket list item updated successfully.");
                setError("");

        } catch (err) {
            setError(err.message);
        }
    }

    async function toggleVisited(place) {
        try {
            const response = await fetch(
                `/api/bucketlist/${place.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        placeName: place.name,
                        city: place.city,
                        country: place.country,
                        visited: !place.visited
                    })
                }
            );
            if (!response.ok) {
                throw new Error("Could not update visited status.");
            }

            const updatedItem = await response.json();

            setBucketList((previousList) =>
                previousList.map((item) =>
                    item.id === updatedItem.id
                        ? {
                            ...item,
                            visited: updatedItem.visited
                        }
                        : item
                )
            );

            setError("");
            setMessage("Visited status updated.");
        } catch (err) {
            setError(err.message);
        }
    }

    async function removeBucketList(id) {
        try {
        const response = await fetch(
            `/api/bucketlist/${id}`,
            { method: "DELETE" }
        );
        if (!response.ok) {
            throw new Error("Could not remove item.");
        }
        setBucketList((previousList) =>
            previousList.filter((place) => place.id !== id)
        );

        setMessage("Place removed from your bucket list.");
        setError("");

        } catch (err) {
            setError(err.message);
        }
    }

    const filteredList = bucketList.filter((place) => {
        if (filter === "visited") {
            return place.visited;
        }
        if (filter === "notVisited") {
            return !place.visited;
        }
        return true;
    });
    return (
<main>
    <h2>My Travel Bucket List</h2>
    <StatusMessage message={message} />
    <StatusMessage message={error} type="error" />

    {loading ? ( <p>Loading bucket list...</p>
    ) : (
        <>
        <FormField
            label="Filter places"
            name="filter"
            type="select"
            value={filter}
            onChange={setFilter}
            options={[
                { value: "all", label: "All places" },
                { value: "visited", label: "Visited" },
                { value: "notVisited", label: "Not visited" }
            ]}
            />
    {filteredList.length === 0 ? (
        <section>
            <h2>No places found</h2>
            <p>
                Add places from Explore to build your travel bucket list.
        </p>
        <Link to="/explore">Explore cities</Link>
        </section>
        ) : (
            <section>
        <h2>Saved places</h2>

        <ul>
            {filteredList.map((place) => (
                <li key={place.id}>
                    <h3>{place.name}</h3>

            <p>City: {place.city}</p>
            <p>Country: {place.country}</p>

            <p>
                Status: {place.visited
                    ? "Visited"
                    : "Not visited"}
            </p>

            <Button
                onClick={() =>
                    toggleVisited(place)
            }>
                {place.visited
                    ? "Mark not visited"
                    : "Mark visited"}
            </Button>

        <Button
            onClick={() =>
                startEditing(place)
        }>
            Edit
        </Button>
    <Button
        onClick={() =>
            removeBucketList(place.id)}>
        Remove
    </Button>

    {editingId === place.id && (
        <form onSubmit={saveChanges}>
            <h4>Edit saved place</h4>

            <FormField
                label="Place name"
                name="placeName"
                value={formData.placeName}
                onChange={(value) =>
                    setFormData((previous) => ({
                        ...previous,
                        placeName: value

                }))
            }
                required
                minLength={2}
                />

            <FormField
                label="City"
                name="city"
                value={formData.city}
                onChange={(value) =>
                    setFormData((previous) => ({
                        ...previous,
                        city: value
                }))
            }
                required
                />
            <FormField
                label="Country"
                name="country"
                value={formData.country}
                onChange={(value) =>
                    setFormData((previous) => ({
                        ...previous,
                        country: value
                }))
            } required
                />
            <FormField
                label="Already visited?"
                name="visited"
                type="checkbox"
                value={formData.visited}
                onChange={(value) =>
                    setFormData((previous) => ({
                    ...previous,
                        visited: value
                }))
            }
                />
            <button type="submit">
                Save Changes
            </button>

            <button
                type="button"
                onClick={() =>
                    setEditingId(null)
            }>
                Cancel
            </button>
        </form>
    )}
</li>
    ))}
</ul>
</section>
)}
</>
)}
</main>
);
}

export default BucketList;