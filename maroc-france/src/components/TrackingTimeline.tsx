"use client";

import { formatDate, getStatusLabel } from "@/lib/utils";
import { MapPin, Clock } from "lucide-react";

interface TrackingUpdate {
  id: number;
  status: string;
  location: string | null;
  notes: string | null;
  created_at: string;
}

interface TrackingTimelineProps {
  updates: TrackingUpdate[];
}

export function TrackingTimeline({ updates }: TrackingTimelineProps) {
  if (!updates || updates.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <Clock className="h-8 w-8 mx-auto mb-2 text-gray-200" />
        Aucune mise à jour de suivi disponible.
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {updates.map((update, index) => {
        const isFirst = index === 0;
        return (
          <div key={update.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 ${
                  isFirst
                    ? "border-marine-600 bg-marine-600 text-white"
                    : "border-gray-200 bg-white text-gray-400"
                }`}
              >
                <span className="text-xs font-bold">{updates.length - index}</span>
              </div>
              {index < updates.length - 1 && (
                <div className="w-0.5 flex-1 bg-gray-200 my-1" />
              )}
            </div>

            <div className={`pb-5 ${isFirst ? "text-gray-900" : "text-gray-500"}`}>
              <div className="flex items-center gap-2 mb-0.5">
                <span className={`text-sm font-semibold ${isFirst ? "text-marine-700" : ""}`}>
                  {getStatusLabel(update.status)}
                </span>
                <span className="text-xs text-gray-400">{formatDate(update.created_at)}</span>
              </div>
              {update.location && (
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <MapPin className="h-3 w-3" />
                  {update.location}
                </div>
              )}
              {update.notes && <p className="text-xs text-gray-500 mt-0.5">{update.notes}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
