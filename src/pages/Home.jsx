import { Link } from "react-router-dom";
import Button from "../components/button";

function Home() {
    return (
        <main>
            <section>
                <h1>Your Adventure Starts Here!</h1>
                <p>Discover amazing cities, explore famous places,
                    test your travel knowledge, and save the places you dream of visiting.
                </p>
                <div>
                    <Link to="/explore">
                    <Button>Explore Cities</Button>
                    </Link>
                </div>
            </section>
            <section className="home-destinations">
                <h2>Explore the world</h2>
                <div className="city-grid">
                    <article className="city-card">
                    <h3>Paris</h3>
                    <p>Eiffel Tower</p>
                     <img
                            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80"
                            alt="Eiffel Tower in Paris"
                        />
                    </article>
                <article className="city-card">
                    <h3>Japan</h3>
                    <p>Mount Fuji</p>
                    <img
        src="https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=800&q=80"
        alt="Mount Fuji in Japan"
    />
                </article>
                </div>
            </section>
        </main>
    );
}

export default Home;