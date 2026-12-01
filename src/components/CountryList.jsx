
import CountryCard from "./CountryCard";

function CountryList({ countries }) {
  return (
    <div className="countries-grid">
      {countries.map((country) => (
        <CountryCard
          key={country.alpha2Code}
          country={country}
        />
      ))}
    </div>
  );
}

export default CountryList;
