import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// PATCH /api/forms/[formId]/publish — Toggle form published state
export async function PATCH(
  _req: NextRequest,
  { params }: { params: { formId: string } }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await prisma.form.findUnique({
    where: { id: params.formId },
  });

  if (!form || form.userId !== session.user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const updated = await prisma.form.update({
    where: { id: params.formId },
    data: { published: !form.published },
  });

  return NextResponse.json({
    published: updated.published,
    message: updated.published ? "Form published" : "Form unpublished",
  });
}
