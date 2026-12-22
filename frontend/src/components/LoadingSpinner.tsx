interface LoadingSpinnerProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-6 h-6 border-2",
  md: "w-10 h-10 border-3",
  lg: "w-12 h-12 border-4",
};

const LoadingSpinner = ({ className = "", size = "lg" }: LoadingSpinnerProps) => {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`border-indigo-500 border-t-transparent rounded-full animate-spin ${sizeClasses[size]} ${className}`}
    />
  );
};

export default LoadingSpinner;
