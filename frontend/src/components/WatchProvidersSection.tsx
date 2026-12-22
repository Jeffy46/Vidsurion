import type { CountryWatchProviders, WatchProvider } from "../types/Common";
import { getProviderLogoUrl } from "../services/api";

interface ProviderGroupProps {
  heading: string;
  providers: WatchProvider[];
}

// Renders a labeled list of watch provider badges.
const ProviderGroup = ({ heading, providers }: ProviderGroupProps) => {
  if (providers.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {heading}
      </h3>
      <div className="flex flex-wrap gap-3">
        {providers.map((provider) => {
          const logoUrl = getProviderLogoUrl(provider.logo_path);
          return (
            <div
              key={provider.provider_id}
              className="flex items-center gap-3 bg-slate-800/90 border border-slate-700 rounded-xl pr-4 p-2"
            >
              {logoUrl && (
                <img
                  src={logoUrl}
                  alt={provider.provider_name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
              )}
              <span className="text-sm font-medium text-slate-100">
                {provider.provider_name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface WatchProvidersSectionProps {
  providers?: CountryWatchProviders;
  mediaTypeLabel?: string;
}

// Removes duplicate providers while preserving the first occurrence of each ID.
const dedupeProviders = (providers: WatchProvider[]): WatchProvider[] => {
  return providers.filter(
    (provider, index, self) =>
      index === self.findIndex((p) => p.provider_id === provider.provider_id),
  );
};

// Displays streaming, rental, and purchase availability for a title.
const WatchProvidersSection = ({
  providers,
  mediaTypeLabel = "title",
}: WatchProvidersSectionProps) => {
  const streamProviders = dedupeProviders([
    ...(providers?.flatrate || []),
    ...(providers?.free || []),
    ...(providers?.ads || []),
  ]);

  const buyRentProviders = dedupeProviders([
    ...(providers?.buy || []),
    ...(providers?.rent || []),
  ]);

  const hasAnyProviders =
    streamProviders.length > 0 || buyRentProviders.length > 0;

  return (
    <div className="bg-slate-900/60 border border-slate-700/70 rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white">Where to Watch</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Streaming & digital availability (US) • Data via JustWatch
          </p>
        </div>
        {providers?.link && (
          <a
            href={providers.link}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition"
          >
            View all options on TMDB →
          </a>
        )}
      </div>

      {!hasAnyProviders ? (
        <p className="text-sm text-slate-400">
          No streaming or purchase options currently listed for this{" "}
          {mediaTypeLabel}.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProviderGroup heading="Stream" providers={streamProviders} />
          <ProviderGroup heading="Buy or Rent" providers={buyRentProviders} />
        </div>
      )}
    </div>
  );
};

export default WatchProvidersSection;
