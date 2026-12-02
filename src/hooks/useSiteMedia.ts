import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const useSiteMedia = (slots: string[]) => {
  const [map, setMap] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    (async () => {
      const { data } = await supabase.from("site_media").select("slot,url").in("slot", slots);
      if (!active || !data) return;
      const next: Record<string, string> = {};
      data.forEach((row: any) => {
        next[row.slot] = row.url;
      });
      setMap(next);
    })();
    return () => {
      active = false;
    };
  }, [slots.join(",")]);

  return map;
};