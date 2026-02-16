import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// GET /api/analytics — Get overview analytics across all forms
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const forms = await prisma.form.findMany({
    where: { userId: session.user.id },
    include: {
      responses: {
        select: { id: true, createdAt: true },
        orderBy: { createdAt: "asc" },
      },
      _count: { select: { responses: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const totalForms = forms.length;
  const publishedForms = forms.filter((f) => f.published).length;
  const allResponses = forms.flatMap((f) => f.responses);
  const totalResponses = allResponses.length;

  // Overall daily trend (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const dailyCounts: Record<string, number> = {};
  for (let i = 0; i < 30; i++) {
    const d = new Date(thirtyDaysAgo);
    d.setDate(d.getDate() + i);
    dailyCounts[d.toISOString().split("T")[0]] = 0;
  }

  allResponses.forEach((r) => {
    const date = r.createdAt.toISOString().split("T")[0];
    if (date in dailyCounts) {
      dailyCounts[date]++;
    }
  });

  const responseTrend = Object.entries(dailyCounts).map(([date, count]) => ({
    date,
    count,
  }));

  // Top performing forms
  const topForms = forms
    .map((f) => ({
      id: f.id,
      title: f.title,
      responses: f._count.responses,
      published: f.published,
    }))
    .sort((a, b) => b.responses - a.responses)
    .slice(0, 5);

  // Recent vs previous 7 days
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

  const recentCount = allResponses.filter(
    (r) => r.createdAt >= sevenDaysAgo
  ).length;
  const previousCount = allResponses.filter(
    (r) => r.createdAt >= fourteenDaysAgo && r.createdAt < sevenDaysAgo
  ).length;

  const growthRate =
    previousCount > 0
      ? Math.round(((recentCount - previousCount) / previousCount) * 100)
      : recentCount > 0
      ? 100
      : 0;

  return NextResponse.json({
    totalForms,
    publishedForms,
    totalResponses,
    recentCount,
    growthRate,
    responseTrend,
    topForms,
  });
}
