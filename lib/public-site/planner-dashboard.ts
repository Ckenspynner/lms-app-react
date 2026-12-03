import { load } from "cheerio";

export type PlannerPlan = {
  id: string;
  title: string;
  created: string;
  type: string;
  duration: string;
  status: string;
  viewUrl: string;
  deleteUrl: string;
};

export type PlannerDashboard = {
  name: string;
  initials: string;
  plans: PlannerPlan[];
  totals: { total: number; regular: number; modularized: number };
};

export function parsePlannerDashboard(html: string, baseUrl: string): PlannerDashboard {
  const $ = load(html);
  const base = baseUrl.replace(/\/$/, "");
  const plans: PlannerPlan[] = [];

  $("table tbody tr").each((_, row) => {
    const checkbox = $(row).find("input.plan-checkbox").first();
    const id = checkbox.attr("value") ?? "";
    const title = $(row).find(".plan-title").first().text().trim();
    if (!id || !title) return;

    const created = $(row)
      .find(".isax-clock")
      .first()
      .parent()
      .text()
      .replace(/\s+/g, " ")
      .trim();

    const type = $(row)
      .find(".badge")
      .filter((_, el) => /Modularized|Regular/i.test($(el).text()))
      .first()
      .text()
      .replace(/\s+/g, " ")
      .trim();

    const duration = $(row)
      .find(".text-muted")
      .filter((_, el) => /weeks?/i.test($(el).text()))
      .first()
      .text()
      .replace(/\s+/g, " ")
      .trim();

    const status = $(row)
      .find(".badge")
      .filter((_, el) => /Locked|Published|Draft|Unlocked/i.test($(el).text()))
      .first()
      .text()
      .replace(/\s+/g, " ")
      .trim();

    const viewHref = $(row).find('a[title="View/Edit Plan"]').attr("href") ?? "";
    const deleteAction = $(row).find('form[action*="/delete/"]').attr("action") ?? "";

    plans.push({
      id,
      title,
      created,
      type,
      duration,
      status,
      viewUrl: viewHref ? new URL(viewHref, base).toString() : "",
      deleteUrl: deleteAction ? new URL(deleteAction, base).toString() : "",
    });
  });

  const modularized = plans.filter((plan) => /modularized/i.test(plan.type)).length;

  const name =
    $(".instructor-profile h5, .profile-card h5, .user-name").first().text().trim() ||
    "Planner";
  const words = name.split(/\s+/).filter(Boolean);
  const initials = (words[0]?.[0] ?? "P") + (words[1]?.[0] ?? "");

  return {
    name,
    initials: initials.toUpperCase(),
    plans,
    totals: {
      total: plans.length,
      regular: plans.length - modularized,
      modularized,
    },
  };
}
