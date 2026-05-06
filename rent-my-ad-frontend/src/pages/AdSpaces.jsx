import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAdSpaces } from "../api/adSpaceApi";
import "../Styles/AdSpace.css";

const AdSpaces = () => {
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate(); // ✅ inside component

  useEffect(() => {
    const fetchSpaces = async () => {
      try {
        const res = await getAdSpaces();
        setSpaces(res.data);
      } catch (error) {
        console.error("Failed to fetch ad spaces", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSpaces();
  }, []);

  if (loading) {
    return (
      <div className="adspace-page">
        <h2 className="page-title">Loading Ad Spaces...</h2>
      </div>
    );
  }

  return (
    <div className="adspace-page">
      <h2 className="page-title">Available Ad Spaces</h2>

      {/* Create Ad Space Button */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          className="book-btn"
          style={{ maxWidth: "220px" }}
          onClick={() => navigate("/create")}
        >
          + Create Ad Space
        </button>
      </div>

      <div className="adspace-grid">
        {spaces.length === 0 ? (
          <p style={{ textAlign: "center", width: "100%" }}>
            No ad spaces available
          </p>
        ) : (
          spaces.map((space) => (
            <div className="adspace-card" key={space._id}>
              <img
                src={
                  space.images?.[0] ||
                  "https://via.placeholder.com/400x200?text=Ad+Space"
                }
                alt={space.title}
                className="adspace-img"
              />

              <div className="card-content">
                <h3>{space.title}</h3>

                <p className="location">
                  {space.location?.city}, {space.location?.area}
                </p>

                <p className="type">{space.spaceType}</p>

                <p className="price">₹{space.pricePerDay} / day</p>

                <button className="book-btn">Book Now</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdSpaces;
