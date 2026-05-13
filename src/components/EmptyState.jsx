function EmptyState() {
  return (
    <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">
        No Companies Found
      </h2>

      <p className="text-gray-600 text-lg">
        Try adjusting your search or filters.
      </p>
    </div>
  );
}

export default EmptyState;