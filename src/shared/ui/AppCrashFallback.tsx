import "./AppErrorBoundary.css";

interface AppCrashFallbackProps {
  message: string;
}

export function AppCrashFallback(props: AppCrashFallbackProps) {
  return (
    <main className="app-crash">
      <div className="app-crash__card">
        <p className="app-crash__eyebrow">Application error</p>
        <h1>Something crashed</h1>
        <p>{props.message}</p>
        <button onClick={() => window.location.reload()}>Reload app</button>
      </div>
    </main>
  );
}
