export default function MainLoading() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-24 bg-muted" />
      <div className="h-10  bg-muted w-3/4" />
      <div className="h-20 bg-muted" />
      <div className="space-y-2">
        <div className="h-16 bg-muted" />
        <div className="h-16 bg-muted" />
        <div className="h-16 bg-muted" />
      </div>
    </div>
  );
}
