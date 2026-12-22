import { Link } from "react-router";

interface ErrorDisplayProps {
  title?: string;
  message?: string;
  showHomeButton?: boolean;
}

const ErrorDisplay = ({
  title = "Something went wrong",
  message = "Unable to load data. Please try again later.",
  showHomeButton = true,
}: ErrorDisplayProps) => {
  return (
    <section className="bg-slate-800 flex-1 min-h-[50vh] flex items-center justify-center text-slate-200 px-4">
      <div className="text-center space-y-4 max-w-md">
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <p className="text-slate-400 text-sm leading-relaxed">{message}</p>
        {showHomeButton && (
          <Link
            to="/"
            className="inline-block px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
          >
            Back to Home
          </Link>
        )}
      </div>
    </section>
  );
};

export default ErrorDisplay;
