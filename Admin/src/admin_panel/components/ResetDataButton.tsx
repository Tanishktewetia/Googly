import React from "react";
import { AlertCircle } from "lucide-react";

interface ResetDataButtonProps {
  onClick: () => void;
  isDark: boolean;
}

export default function ResetDataButton({
  onClick,
  isDark,
}: ResetDataButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
        isDark
          ? "bg-red-900 text-red-100 hover:bg-red-800 border border-red-700"
          : "bg-red-100 text-red-700 hover:bg-red-200 border border-red-300"
      }`}
      title="Reset all view counts to zero"
    >
      <AlertCircle size={18} />
      Reset Data
    </button>
  );
}
