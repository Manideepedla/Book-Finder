import { Card, CardContent } from "@/components/ui/card";

interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

interface BookCardProps {
  book: Book;
}

export const BookCard = ({ book }: BookCardProps) => {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/150x220/f5f5f0/8b5a3c?text=No+Cover";

  return (
    <Card className="group overflow-hidden border-0 shadow-book hover:shadow-elevated transition-all duration-300 bg-card hover:scale-105">
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={coverUrl}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <CardContent className="p-4 space-y-2">
        <h3 className="font-bold text-lg text-primary line-clamp-2 leading-tight">
          {book.title}
        </h3>
        <p className="text-muted-foreground text-sm font-medium">
          {book.author_name ? book.author_name.slice(0, 2).join(", ") : "Unknown Author"}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
            {book.first_publish_year || "Unknown Year"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};