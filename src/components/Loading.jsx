function Loading() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 animate-pulse"
        >
          <div className="w-16 h-16 bg-gray-200 rounded-2xl mb-6"></div>

          <div className="h-6 bg-gray-200 rounded w-2/3 mb-4"></div>

          <div className="space-y-3 mb-6">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>

          <div className="h-12 bg-gray-200 rounded-2xl"></div>
        </div>
      ))}
    </section>
  );
}

export default Loading;