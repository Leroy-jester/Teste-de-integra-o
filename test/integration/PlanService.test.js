const PlanService = require("../../src/services/PlanService");

describe("PlanService", () => {
  test("deve resetar o crédito e desbloquear o usuário", () => {
    const service = new PlanService();

    const user = {
      credits: -50,
      isBlocked: true
    };

    const plan = {
      monthlyCredits: 100
    };

    const result = service.applyMonthlyReset(user, plan);

    expect(result.credits).toBe(100);
    expect(result.isBlocked).toBe(false);
  });
});