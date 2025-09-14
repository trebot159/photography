import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <div className="my-10">
        <p className="text-center text-lg">
          A collection of fast, accessible, and shareable photo tools.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/nd-calculator"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/30"
        >
          <h2 className="mb-3 text-2xl font-semibold">
            ND Calculator{" "}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className="m-0 max-w-[30ch] text-sm opacity-50">
            Calculate the correct exposure time when using an ND filter.
          </p>
        </Link>

        <Link
          href="/dof-fov-visualizer"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/30"
        >
          <h2 className="mb-3 text-2xl font-semibold">
            DOF/FOV Visualizer{" "}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className="m-0 max-w-[30ch] text-sm opacity-50">
            Visualize depth of field and field of view for your camera setup.
          </p>
        </Link>
      </div>
    </div>
  );
}
