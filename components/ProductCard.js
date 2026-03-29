import { FiHeart } from "react-icons/fi";

export default function ProductCard({ item, outOfStock, index }) {
  return (
    <div className="card">

      {outOfStock && (
        <div className="out-stock">OUT OF STOCK</div>
      )}

      <img src={item.image} alt={item.title} />

      
      <div className="title-row">
        <h3>{item.title}</h3>

        <FiHeart
          className={`heart ${index === 2 ? "active" : ""}`}  
        />
      </div>

      <p className="subtext">${item.price}</p>

    </div>
  );
}