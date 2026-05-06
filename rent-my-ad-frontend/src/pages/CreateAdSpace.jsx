import { useState } from "react";
import { createAdSpace } from "../api/adSpaceApi";
import "../Styles/CreateAdSpace.css";

const CreateAdSpace = () => {
  const [data, setData] = useState({
    title: "",
    location: "",
    price: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await createAdSpace(data);
      alert("Ad space created successfully");
      setData({ title: "", location: "", price: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to create ad space");
    }
  };

  return (
    <div className="create-adspace-page">
      <h2 className="page-title">Create Ad Space</h2>

      <form className="create-adspace-card" onSubmit={submit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter ad space title"
            value={data.title}
            onChange={(e) =>
              setData({ ...data, title: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            placeholder="City / Area"
            value={data.location}
            onChange={(e) =>
              setData({ ...data, location: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Price per Day (₹)</label>
          <input
            type="number"
            placeholder="Enter price"
            value={data.price}
            onChange={(e) =>
              setData({ ...data, price: e.target.value })
            }
            required
          />
        </div>

        <button type="submit" className="book-btn full-width">
          Create Ad Space
        </button>
      </form>
    </div>
  );
};

export default CreateAdSpace;
