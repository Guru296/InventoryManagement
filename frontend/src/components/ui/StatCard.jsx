function StatCard({
  title,
  value,
  icon,
  iconBg,
}) {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100">
      <div
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-4"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>

      <p className="text-gray-500 text-sm font-medium">
        {title}
      </p>

      <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-gray-800">
        {value}
      </h2>
    </div>
  );
}

export default StatCard;