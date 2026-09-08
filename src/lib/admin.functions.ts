import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type StaffRole = "school_admin" | "teacher";

export interface ManagedTeacher {
  id: string;
  email: string;
  fullName: string;
  schoolName: string;
  province: string;
  role: string;
  aiConsent: boolean;
  createdAt: string | null;
  lastSignInAt: string | null;
}

async function readOwnRole(
  supabase: { from: (t: "user_roles") => any },
  userId: string,
): Promise<StaffRole | null> {
  const { data } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();
  return (data?.role as StaffRole | undefined) ?? null;
}

/** The signed-in person's staff role. Teachers are the default when unset. */
export const getMyRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const role = await readOwnRole(context.supabase as never, context.userId);
    return { role: role ?? ("teacher" as StaffRole) };
  });

/** Called once, straight after sign-up, to record the account type chosen. */
export const claimRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z.object({ role: z.enum(["school_admin", "teacher"]) }).parse(input),
  )
  .handler(async ({ data, context }) => {
    const existing = await readOwnRole(context.supabase as never, context.userId);
    if (existing) return { role: existing };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: context.userId, role: data.role });
    if (error && !error.message.includes("duplicate")) throw new Error(error.message);
    return { role: data.role };
  });

async function assertAdmin(context: { supabase: unknown; userId: string }) {
  const role = await readOwnRole(context.supabase as never, context.userId);
  if (role !== "school_admin") throw new Error("Forbidden: school administrators only");
}

export const listTeachers = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<ManagedTeacher[]> => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: profiles, error } = await supabaseAdmin
      .from("profiles")
      .select("*")
      .eq("managed_by", context.userId)
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);

    const rows = profiles ?? [];
    return Promise.all(
      rows.map(async (row) => {
        const { data: userData } = await supabaseAdmin.auth.admin.getUserById(row.id);
        return {
          id: row.id,
          email: userData?.user?.email ?? "",
          fullName: row.full_name,
          schoolName: row.school_name,
          province: row.province ?? "",
          role: row.role,
          aiConsent: row.ai_consent,
          createdAt: row.created_at,
          lastSignInAt: userData?.user?.last_sign_in_at ?? null,
        } satisfies ManagedTeacher;
      }),
    );
  });

export const createTeacher = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        email: z.string().email().max(160),
        password: z.string().min(8).max(72),
        fullName: z.string().min(1).max(80),
        role: z.string().min(1).max(60).default("Classroom Teacher"),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: adminProfile } = await supabaseAdmin
      .from("profiles")
      .select("school_name, school_type, province, phase, term_config")
      .eq("id", context.userId)
      .maybeSingle();

    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: data.password,
      email_confirm: true,
      user_metadata: { full_name: data.fullName },
    });
    if (error || !created.user) throw new Error(error?.message ?? "Could not create the account");

    const teacherId = created.user.id;
    const { error: roleError } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: teacherId, role: "teacher" });
    if (roleError) throw new Error(roleError.message);

    const { error: profileError } = await supabaseAdmin.from("profiles").insert({
      id: teacherId,
      full_name: data.fullName,
      role: data.role,
      managed_by: context.userId,
      ...(adminProfile?.school_name ? { school_name: adminProfile.school_name } : {}),
      ...(adminProfile?.school_type ? { school_type: adminProfile.school_type } : {}),
      ...(adminProfile?.province ? { province: adminProfile.province } : {}),
      ...(adminProfile?.phase ? { phase: adminProfile.phase } : {}),
      ...(adminProfile?.term_config ? { term_config: adminProfile.term_config } : {}),
    });
    if (profileError) throw new Error(profileError.message);

    return { id: teacherId, email: data.email };
  });

export const setTeacherPassword = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z.object({ teacherId: z.string().uuid(), password: z.string().min(8).max(72) }).parse(input),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: owned } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("id", data.teacherId)
      .eq("managed_by", context.userId)
      .maybeSingle();
    if (!owned) throw new Error("That teacher is not managed by your school account");

    const { error } = await supabaseAdmin.auth.admin.updateUserById(data.teacherId, {
      password: data.password,
    });
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const removeTeacher = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z.object({ teacherId: z.string().uuid() }).parse(input),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: owned } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("id", data.teacherId)
      .eq("managed_by", context.userId)
      .maybeSingle();
    if (!owned) throw new Error("That teacher is not managed by your school account");

    const { error } = await supabaseAdmin.auth.admin.deleteUser(data.teacherId);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
