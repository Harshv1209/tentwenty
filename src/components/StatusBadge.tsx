interface StatusBadgeProps {
  status: "completed" | "incomplete" | "missing";
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusStyles = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "incomplete":
        return "bg-yellow-100 text-yellow-800";
      case "missing":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-sm text-xs font-medium ${getStatusStyles(
        status
      )}`}
    >
      {status.toUpperCase()}
    </span>
  );
}
