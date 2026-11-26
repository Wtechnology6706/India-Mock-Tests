import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin-auth";
import {
  listUsersForAdmin,
  createUserByAdmin,
  updateUserByAdmin,
  deleteUserByAdmin,
  deleteUsersBulkByAdmin,
  type AuthRole,
} from "../../../../lib/auth-store";
import { isBotAccount } from "../../../../lib/anti-bot";
import { recordAuditEvent } from "../../../../lib/audit";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if ("response" in auth) return auth.response;

  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? undefined;
  const role = searchParams.get("role") ?? undefined;
  const status = searchParams.get("status") ?? undefined;

  const users = await listUsersForAdmin({ query, role, status });
  return NextResponse.json({ users });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if ("response" in auth) return auth.response;

  try {
    const body = await request.json();
    const email = String(body.email ?? "");
    const password = String(body.password ?? "");
    const displayName = String(body.displayName ?? "");
    const role = (body.role ?? "student") as AuthRole;

    const result = await createUserByAdmin(email, password, displayName, role);
    if ("error" in result && result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    await recordAuditEvent({
      actorId: auth.user.id || auth.user.email,
      action: "CREATE_USER",
      entityType: "user",
      entityId: result.user?.id ?? "unknown",
      details: { email, role, displayName },
    });

    return NextResponse.json({ user: result.user }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create user" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin(request);
  if ("response" in auth) return auth.response;

  try {
    const body = await request.json();
    const id = String(body.id ?? "");
    if (!id) return NextResponse.json({ error: "User ID is required" }, { status: 400 });

    const result = await updateUserByAdmin(id, {
      displayName: body.displayName,
      role: body.role,
      status: body.status,
      password: body.password,
      subscriptionTier: body.subscriptionTier,
      durationDays: body.durationDays,
      targetExamSlug: body.targetExamSlug,
      targetExamName: body.targetExamName,
    });

    if ("error" in result && result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    await recordAuditEvent({
      actorId: auth.user.id || auth.user.email,
      action: "UPDATE_USER",
      entityType: "user",
      entityId: id,
      details: body,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update user" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const auth = await requireAdmin(request);
  if ("response" in auth) return auth.response;

  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get("action");
    const id = searchParams.get("id");

    // Case 1: Purge bot accounts
    if (action === "purge-bots") {
      let idsToDelete: string[] = [];
      try {
        const body = await request.json();
        if (Array.isArray(body?.ids)) {
          idsToDelete = body.ids.filter((i: unknown) => typeof i === "string" && i !== auth.user.id);
        }
      } catch {
        // No body provided, scan database for bot accounts
      }

      if (idsToDelete.length === 0) {
        const allUsers = await listUsersForAdmin();
        idsToDelete = allUsers
          .filter((u) => u.role !== "admin" && u.id !== auth.user.id && isBotAccount({ email: u.email, displayName: u.displayName }))
          .map((u) => u.id);
      }

      if (idsToDelete.length === 0) {
        return NextResponse.json({ success: true, count: 0, message: "No bot accounts found to purge." });
      }

      const result = await deleteUsersBulkByAdmin(idsToDelete);
      if (!result.success) {
        return NextResponse.json({ error: result.error || "Failed to purge bot accounts." }, { status: 500 });
      }

      await recordAuditEvent({
        actorId: auth.user.id || auth.user.email,
        action: "PURGE_BOT_USERS",
        entityType: "user",
        entityId: idsToDelete.join(","),
        details: { count: result.count, userIds: idsToDelete },
      });

      return NextResponse.json({ success: true, count: result.count, deletedIds: idsToDelete });
    }

    // Case 2: Bulk delete by array of IDs
    if (action === "bulk") {
      const body = await request.json();
      const ids: string[] = Array.isArray(body?.ids)
        ? body.ids.filter((i: unknown) => typeof i === "string" && i !== auth.user.id)
        : [];

      if (ids.length === 0) {
        return NextResponse.json({ error: "No user IDs provided for bulk deletion." }, { status: 400 });
      }

      const result = await deleteUsersBulkByAdmin(ids);
      if (!result.success) {
        return NextResponse.json({ error: result.error || "Failed to bulk delete users." }, { status: 500 });
      }

      await recordAuditEvent({
        actorId: auth.user.id || auth.user.email,
        action: "BULK_DELETE_USERS",
        entityType: "user",
        entityId: ids.join(","),
        details: { count: result.count, userIds: ids },
      });

      return NextResponse.json({ success: true, count: result.count, deletedIds: ids });
    }

    // Case 3: Single user deletion
    if (!id) return NextResponse.json({ error: "User ID is required" }, { status: 400 });

    // Prevent deleting oneself
    if (auth.user.id === id) {
      return NextResponse.json({ error: "Cannot delete your own active administrator account." }, { status: 400 });
    }

    const result = await deleteUserByAdmin(id);
    if ("error" in result && result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    await recordAuditEvent({
      actorId: auth.user.id || auth.user.email,
      action: "DELETE_USER",
      entityType: "user",
      entityId: id,
      details: { deletedUserId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete user" },
      { status: 500 }
    );
  }
}
