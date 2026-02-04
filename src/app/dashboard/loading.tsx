export default function DashboardLoading() {
  return (
    <div className="p-6">
      <div className="mb-8 space-y-2">
        <div className="h-8 w-48 bg-muted animate-pulse rounded" />
        <div className="h-5 w-72 bg-muted animate-pulse rounded" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-card rounded-xl p-6 border animate-pulse"
          >
            <div className="h-10 w-10 bg-muted rounded-lg mb-4" />
            <div className="h-8 w-16 bg-muted rounded mb-2" />
            <div className="h-4 w-24 bg-muted rounded" />
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl p-6 border animate-pulse">
          <div className="h-6 w-40 bg-muted rounded mb-4" />
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-muted rounded" />
            ))}
          </div>
        </div>
        <div className="bg-card rounded-xl p-6 border animate-pulse">
          <div className="h-6 w-32 bg-muted rounded mb-4" />
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
