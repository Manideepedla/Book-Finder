import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 max-w-2xl mx-auto"
    >
      <div className="relative flex-1">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          type="text"
          placeholder="Search by book title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-12 pr-4 py-3 h-12 text-lg border-2 border-border bg-card shadow-book hover:shadow-elevated transition-all duration-300 focus:border-primary"
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="h-12 px-8 bg-gradient-hero hover:opacity-90 shadow-book hover:shadow-elevated transition-all duration-300"
      >
        Search
      </Button>
    </form>
  );
};