export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 border-4 border-red-200 border-t-red-600 rounded-full animate-spin" />
        <p className="text-gray-600">Đang tải...</p>
      </div>
    </div>
  );
}
