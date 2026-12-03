export function plannerBffEnabled() {
  return (
    process.env.NODE_ENV !== "production" ||
    process.env.PUBLIC_PLANNER_BFF_ENABLED === "true"
  );
}

export function portfolioPreviewEnabled() {
  return (
    process.env.NODE_ENV !== "production" ||
    process.env.PORTFOLIO_PREVIEW_ENABLED === "true"
  );
}
