import Facts from "./Facts";
import History from "./History";

function InfoSection() {
  return (
    <div>
      <h3 className="font-bold text-center mt-4 ">More Info:</h3>
      <Facts />
      <History />
    </div>
  );
}

export default InfoSection;
