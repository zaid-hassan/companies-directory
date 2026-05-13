function Loading() {
  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-6"
        >
          <div className="animate-pulse">
            <div className="mb-6 h-16 w-16 rounded-2xl bg-gray-200"></div>

            <div className="mb-4 h-7 w-2/3 rounded-xl bg-gray-200"></div>

            <div className="mb-6 space-y-3">
              <div className="h-4 rounded bg-gray-200"></div>
              <div className="h-4 rounded bg-gray-200"></div>
              <div className="h-4 w-5/6 rounded bg-gray-200"></div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="h-10 rounded-2xl bg-gray-200"></div>
              <div className="h-10 rounded-2xl bg-gray-200"></div>
            </div>

            <div className="h-12 rounded-2xl bg-gray-300"></div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Loading;