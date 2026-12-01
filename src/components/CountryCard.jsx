
function CountryCard({ country }) {
  const flagUrl = `https://flagcdn.com/w320/${country.alpha2Code.toLowerCase()}.png`;

  return (
    <div className="country-card">
      <img
        src={flagUrl}
        alt={`Flag of ${country.name}`}
        className="country-flag"
      />

      <div className="country-info">
        <h3>{country.name}</h3>

        <p><strong>Capital:</strong> {country.capital || "No capital"}</p>
        <p><strong>Region:</strong> {country.region}</p>
        <p>
          <strong>Population:</strong>{" "}
          {country.population?.toLocaleString() || "Unknown"}
        </p>
      </div>
    </div>
  );
}

export default CountryCard;
