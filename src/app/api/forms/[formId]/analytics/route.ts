import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// GET /api/forms/[formId]/analytics — Get form analytics (metadata only, no decryption)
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
    include: {
      responses: {
        select: {
          id: true,
          createdAt: true,
        },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!form || form.userId !== session.user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const totalResponses = form.responses.length;

  // Response trend: group by date
  const dailyCounts: Record<string, number> = {};
  form.responses.forEach((r) => {
    const date = r.createdAt.toISOString().split("T")[0];
    dailyCounts[date] = (dailyCounts[date] || 0) + 1;
  });

  const responseTrend = Object.entries(dailyCounts).map(([date, count]) => ({
    date,
    count,
  }));

  // Responses by hour of day
  const hourlyDistribution = new Array(24).fill(0);
  form.responses.forEach((r) => {
    const hour = r.createdAt.getHours();
    hourlyDistribution[hour]++;
  });

  // Responses by day of week
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const weekdayDistribution = weekdays.map((day) => ({ day, count: 0 }));
  form.responses.forEach((r) => {
    const dayIndex = r.createdAt.getDay();
    weekdayDistribution[dayIndex].count++;
  });

  // Recent activity (last 7 days vs previous 7 days)
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

  const recentCount = form.responses.filter(
    (r) => r.createdAt >= sevenDaysAgo
  ).length;
  const previousCount = form.responses.filter(
    (r) => r.createdAt >= fourteenDaysAgo && r.createdAt < sevenDaysAgo
  ).length;

  const growthRate =
    previousCount > 0
      ? Math.round(((recentCount - previousCount) / previousCount) * 100)
      : recentCount > 0
      ? 100
      : 0;

  return NextResponse.json({
    totalResponses,
    recentCount,
    previousCount,
    growthRate,
    responseTrend,
    hourlyDistribution: hourlyDistribution.map((count, hour) => ({
      hour: `${hour}:00`,
      count,
    })),
    weekdayDistribution,
    formTitle: form.title,
    published: form.published,
    createdAt: form.createdAt,
  });
}
