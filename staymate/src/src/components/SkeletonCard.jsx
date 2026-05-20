const SkeletonCard = () => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
    <div className="skeleton h-48 w-full" />
    <div className="p-4 space-y-3">
      <div className="flex justify-between">
        <div className="skeleton h-5 w-40 rounded-lg" />
        <div className="skeleton h-5 w-16 rounded-lg" />
      </div>
      <div className="skeleton h-4 w-32 rounded-lg" />
      <div className="flex gap-2">
        <div className="skeleton h-6 w-14 rounded-full" />
        <div className="skeleton h-6 w-10 rounded-full" />
        <div className="skeleton h-6 w-16 rounded-full" />
      </div>
      <div className="flex justify-between items-center pt-2 border-t border-gray-100">
        <div className="skeleton h-7 w-24 rounded-lg" />
        <div className="skeleton h-8 w-24 rounded-lg" />
      </div>
    </div>
  </div>
);

export default SkeletonCard;
