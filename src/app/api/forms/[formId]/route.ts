import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// GET /api/forms/[formId] — Get form details
export async function GET(
  _req: NextRequest,
  { params }: { params: { formId: string } }
) {
  const form = await prisma.form.findUnique({
    where: { id: params.formId },
    include: {
      _count: { select: { responses: true } },
    },
  });

  if (!form) {
    return NextResponse.json({ error: "Form not found" }, { status: 404 });
  }

  // Don't expose private key to public requests
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { privateKey, ...publicForm } = form;
  return NextResponse.json(publicForm);
}

// PUT /api/forms/[formId] — Update form
export async function PUT(
  req: NextRequest,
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

  const body = await req.json();

  const updated = await prisma.form.update({
    where: { id: params.formId },
    data: {
      title: body.title ?? form.title,
      description: body.description ?? form.description,
      fields: body.fields !== undefined ? JSON.stringify(body.fields) : form.fields,
    },
  });

  return NextResponse.json(updated);
}

// DELETE /api/forms/[formId] — Delete form
export async function DELETE(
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

  await prisma.form.delete({ where: { id: params.formId } });

  return NextResponse.json({ message: "Form deleted" });
}
