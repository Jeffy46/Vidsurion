import type { CastMember } from "../types/Common";
import { getProfileUrl } from "../services/api";

interface CastSectionProps {
  cast: CastMember[];
  maxDisplay?: number;
}

const CastSection = ({ cast, maxDisplay = 12 }: CastSectionProps) => {
  const topCast = cast.slice(0, maxDisplay);

  if (topCast.length === 0) return null;

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-4">Top Cast</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {topCast.map((actor) => {
          const profileUrl = getProfileUrl(actor.profile_path);
          return (
            <div
              key={actor.id}
              className="bg-slate-900/70 border border-slate-700/70 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[2/3] bg-slate-900">
                {profileUrl ? (
                  <img
                    src={profileUrl}
                    alt={actor.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-600 text-xs">
                    No Photo
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="font-semibold text-sm text-white truncate">
                  {actor.name}
                </p>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  {actor.character}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CastSection;
