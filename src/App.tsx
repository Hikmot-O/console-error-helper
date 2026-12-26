import ConsolePanel from "./ConsolePanel.tsx";
import Shop from "./Shop.tsx";

function App() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold text-brand">Console Error Helper</h1>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <div className="grid gap-6">
          <Shop />
          <ConsolePanel />
        </div>
      </div>
    </main>
  );
}

export default App;
