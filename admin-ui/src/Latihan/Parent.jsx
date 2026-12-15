import { useState } from "react";
import { Link } from "react-router-dom";
import Child from "./Child.jsx";

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <main className="min-h-screen bg-special-mainBg px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-3xl" aria-labelledby="prop-drilling-heading">
        <Link className="text-sm font-medium text-primary hover:underline" to="/">
          Kembali ke beranda
        </Link>
        <header className="mb-6 mt-5">
          <p className="mb-1 text-sm font-medium text-secondary">Latihan React</p>
          <h1
            className="text-2xl font-bold text-defaultBlack sm:text-3xl"
            id="prop-drilling-heading"
          >
            Prop Drilling
          </h1>
          <p className="mt-2 text-sm text-secondary">
            State count berada di Parent dan diteruskan ke komponen anak melalui
            props.
          </p>
        </header>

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

        <Child count={count} />
      </section>
    </main>
  );
}

export default Parent;