import UnderConstruction from "../../images/UnderConstruction";

export default function Placeholder({
  SecondaryText,
}: {
  SecondaryText: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-xl p-4 text-[#373636]">
      <div className="font-semibold py-4 px-1">
        <p>Still stretching into this space</p>
        <p className="text-base font-normal">{SecondaryText}</p>
      </div>
      <UnderConstruction />
    </div>
  );
}
