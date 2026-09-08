import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getMyRole, type StaffRole } from "./admin.functions";

/** Reads the signed-in person's staff role once per session. */
export function useStaffRole() {
  const [role, setRole] = useState<StaffRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (!data.session) {
          if (active) setRole(null);
          return;
        }
        const result = await getMyRole();
        if (active) setRole(result.role);
      } catch {
        if (active) setRole("teacher");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return { role, loading, isSchoolAdmin: role === "school_admin" };
}
