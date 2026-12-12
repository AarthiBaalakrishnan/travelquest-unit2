import { useState, useEffect } from "react";
import Button from "../components/button";

function BucketList({bucketList, setBucketList}) {
    const[loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        async function fetchBucketList() {
            try {
                const response = await fetch("/api/bucketlist");
                if(!response.ok) {
                    throw new Error("Could not load bucket list.");
                }
                const data = await response.json();
                const formattedList = data.map((item) => ({
                    id: item.id,
                    name: item.placeName,
                    city: item.city,
                    country: item.country
                }));
                setBucketList(formattedList);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        fetchBucketList();
    }, [setBucketList]);


    async function removeBucketList(placeId) {
        try {
        const response = await fetch(
            `/api/bucketlist/${placeId}`,
            { method: "DELETE" }
        );
        if (!response.ok) {
            throw new Error("Could not remove item.");
        }
        setBucketList((previousList) =>
            previousList.filter((place) => place.id !== placeId)
        );
        } catch (error) {
            setError(error.message);
        }
    }
    return (
<main>
    <h2>My Bucket List</h2>
    {loading ? ( <p>Loading bucket list...</p>
    ) : error ? (
        <p>{error}</p>
    ) :
    bucketList.length === 0 ? (
        <section>
        <p>Bucket List is Empty</p>
        <p>Explore the places and add to the Bucket List</p>
        </section>
    ):
    (
        <section>
            <p>
                Places in my Bucket List
            </p>
            <ul>
                {bucketList.map((place) => (
                    <li key={place.id}>
                        <h3>{place.name}</h3>
                        <p>City: {place.city}</p>
                        <Button onClick={() => removeBucketList(place.id)}>
                            Remove from List
                        </Button>
                    </li>
     ))}
                </ul>
        </section>
    )}

</main>
);

}
export default BucketList;