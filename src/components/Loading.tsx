import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div className="loading">
      <LoaderCircle className="spinner" size={28} />
      <p>Searching knowledge base...</p>
    </div>
  );
}
