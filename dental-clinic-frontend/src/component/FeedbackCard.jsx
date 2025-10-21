export default function FeedbackCard({ data }) {
  return (
    <div className="bg-white shadow-md p-4 rounded">
      <h3 className="text-blue-700 font-semibold">{data.name}</h3>
      <p className="text-yellow-500">⭐ {data.rating}/5</p>
      <p className="text-gray-600 mt-2">{data.comment}</p>
    </div>
  );
}
