export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div>
        <div className="mb-2 h-8 w-48 rounded-md bg-muted" />
        <div className="h-4 w-64 rounded-md bg-muted" />
      </div>
      <div className="rounded-lg border bg-card p-6">
        <div className="mb-4 h-6 w-32 rounded-md bg-muted" />
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-14 rounded-md bg-muted" />
          ))}
        </div>
      </div>
    </div>
  );
}
