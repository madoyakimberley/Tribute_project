import downloadImg from "../../images/download.jpeg";

function ImageSection() {
  return (
    <div className="max-w-md mx-auto overflow-hidden rounded-xl shadow-md">
      <img
        src={downloadImg}
        alt="Harriet Tubman"
        className="w-full h-auto object-cover"
      />
    </div>
  );
}

export default ImageSection;
