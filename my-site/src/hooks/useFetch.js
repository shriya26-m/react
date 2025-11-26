import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancel = false;

    fetch(url)
      .then((res) => res.json())
      .then((json) => !cancel && setData(json))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));

    return () => (cancel = true);
  }, [url]);

  return { data, loading, error };
}
