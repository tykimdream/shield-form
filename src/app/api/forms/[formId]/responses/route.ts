import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// GET /api/forms/[formId]/responses — List encrypted responses (owner only)
export async function GET(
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

  const responses = await prisma.response.findMany({
    where: { formId: params.formId },
    orderBy: { createdAt: "desc" },
  });

  // Also return the private key so the owner can decrypt client-side
  return NextResponse.json({
    responses,
    privateKey: form.privateKey,
  });
}

// POST /api/forms/[formId]/responses — Submit encrypted response (public)
export async function POST(
  req: NextRequest,
  { params }: { params: { formId: string } }
) {
  const form = await prisma.form.findUnique({
    where: { id: params.formId },
  });

  if (!form) {
    return NextResponse.json({ error: "Form not found" }, { status: 404 });
  }

  if (!form.published) {
    return NextResponse.json(
      { error: "Form is not accepting responses" },
      { status: 403 }
    );
  }

  const { encryptedData, iv, encryptedKey } = await req.json();

  if (!encryptedData || !iv || !encryptedKey) {
    return NextResponse.json(
      { error: "Missing encrypted response data" },
      { status: 400 }
    );
  }

  const response = await prisma.response.create({
    data: {
      encryptedData,
      iv,
      encryptedKey,
      formId: params.formId,
    },
  });

  return NextResponse.json(
    { message: "Response submitted successfully", id: response.id },
    { status: 201 }
  );
}
