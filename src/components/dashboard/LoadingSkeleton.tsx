export function LoadingSkeleton() {
  return (
    <div className="p-6 space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card-industrial p-6 h-24">
            <div className="h-3 w-20 bg-muted rounded mb-3" />
            <div className="h-8 w-16 bg-muted rounded" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="card-industrial p-5 h-72">
            <div className="h-3 w-24 bg-muted rounded mb-4" />
            <div className="h-48 bg-muted rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
