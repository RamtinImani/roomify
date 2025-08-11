import { LoaderIcon } from "react-hot-toast";

export default function Loader() {
  return (
    <div
      style={{
        color: "var(--primary-600)",
        display: "flex",
        alignItems: "center",
        gap: ".5rem",
        margin: "1rem auto",
      }}
    >
      <p> Loading</p>
      <LoaderIcon style={{ width: "1.3rem", height: "1.3rem" }} />
    </div>
  );
}
