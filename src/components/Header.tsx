import { BrainCircuit, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="header">
      <div className="brand">
        <BrainCircuit size={30} />
        <h2>KnowledgeAI</h2>
      </div>

      <div className="header-label">
        <Search size={16} />
        <span>Intelligent Knowledge Search</span>
      </div>
    </header>
  );
}
