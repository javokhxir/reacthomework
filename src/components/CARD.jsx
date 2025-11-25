
const Card = ({ title, text, img }) => {
  return (
    <div className="card">
      <img
        src={img || "https://picsum.photos/300/400"}
        alt="Image"
        className="card-img"
      />
      <div className="card-body">
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  );
};

export default Card;
