import MainLayout from "../components/Layouts/MainLayout.jsx";
import { useCounterContext } from "../context/counterContext.jsx";
import Child from "./Child.jsx";

function Parent() {
  const { count, setCount } = useCounterContext();

  return (
    <MainLayout>
      <section aria-labelledby="prop-drilling-heading">
        <header className="mb-6">
          <p className="mb-1 text-sm font-medium text-secondary">
            Latihan React
          </p>
          <h1
            className="text-2xl font-bold text-defaultBlack sm:text-3xl"
            id="prop-drilling-heading"
          >
            React Context
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-secondary">
            State count disediakan secara global oleh context dan dapat dipakai
            oleh komponen mana pun tanpa prop drilling.
          </p>
        </header>

        <div className="max-w-3xl space-y-4">
          <section className="rounded-lg border border-primary/30 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-primary">Parent</p>
            <p className="mt-2 text-sm text-secondary">
              Parent memiliki state <code>count</code>:
            </p>
            <p
              aria-live="polite"
              className="my-3 text-3xl font-bold text-defaultBlack"
            >
              {count}
            </p>
            <div className="flex gap-2">
              <button
                className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                onClick={() => setCount((currentCount) => currentCount + 1)}
                type="button"
              >
                Tambah
              </button>
              <button
                className="rounded-md border border-gray-05 px-4 py-2 text-sm font-medium text-defaultBlack transition-colors hover:bg-gray-06 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                onClick={() => setCount((currentCount) => currentCount - 1)}
                type="button"
              >
                Kurangi
              </button>
            </div>
          </section>

          <Child />
        </div>
      </section>
    </MainLayout>
  );
}

export default Parent;