import styles from "./styles.module.css";
import { useEffect, useState } from "react";
import axios from "axios";
const BASE_URL = "https://api.thecatapi.com/v1/images/search";

function CatImage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const res = await axios.get("https://api.thecatapi.com/v1/images/search");
      setData(res.data[0]);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  console.log(data);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <>
      <div className={styles.mainContainer}>
        {" "}
        {data && <img src={data.url} alt="A random cat" />}
      </div>
      <button onClick={fetchData}>Next Image</button>
    </>
  );
}

export default CatImage;
