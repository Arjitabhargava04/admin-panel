import axios from "axios";
import { useEffect, useState } from "react";

/* ---------- TYPES ---------- */

interface RestCountry {
  name: {
    common: string;
  };
  cca2: string;
}

export interface Country {
  name: string;
  code: string;
}

export function useCountries(): Country[] {
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    axios
      .get<RestCountry[]>(
        "https://restcountries.com/v3.1/all?fields=name,cca2"
      )
      .then((res) => {
        const list = res.data
          .map((c) => ({
            name: c.name.common,
            code: c.cca2,
          }))
          .sort((a, b) => a.name.localeCompare(b.name));

        setCountries(list);
      })
      .catch(() => setCountries([]));
  }, []);

  return countries;
}
