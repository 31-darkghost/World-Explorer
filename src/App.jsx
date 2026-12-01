
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import CountryList from "./components/CountryList";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://countries.dev/countries?fields=name,alpha2Code,capital,region,population"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch countries");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid API response");
        }

        setCountries(data);
      } catch (err) {
        setError(
          "Oops! We couldn't load the countries. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, [retry]);

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      <main className="container">
        <section className="hero">
          <p className="subtitle">EXPLORE OUR PLANET</p>

          <h1>Discover the world, one country at a time.</h1>

          <p className="description">
            Explore countries, discover their capitals,
            regions and populations.
          </p>
        </section>

        <div className="search-section">
          <input
            type="text"
            placeholder="Search for a country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading && (
          <p className="status">Loading countries...</p>
        )}

        {error && (
          <div className="error">
            <p>{error}</p>

            <button onClick={() => setRetry(retry + 1)}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="results-count">
              {filteredCountries.length} countries found
            </p>

            {filteredCountries.length === 0 ? (
              <p className="status">No countries found.</p>
            ) : (
              <CountryList countries={filteredCountries} />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
