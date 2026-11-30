import UnderConstruction from "../../images/UnderConstruction";

export default function Placeholder() {
  return (
    <div className="flex flex-col items-center justify-center text-xl p-4 text-[#373636]">
      <div className="font-semibold py-4 px-1">
        <p>Still stretching into this space</p>
      </div>
      <hr className="text-[#D9D9D9]" />
      <UnderConstruction />
    </div>
  );
}
