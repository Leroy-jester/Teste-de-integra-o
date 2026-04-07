const db = require("../../src/database/fakeDB");
const PlanService = require("../../src/services/PlanService");

beforeEach(() => {
  db.users.clear();
  db.plans.clear();
});

describe("Integration - Monthly Reset", () => {
  test("deve resetar os créditos e desbloquear o usuário", () => {
    const planService = new PlanService();

    const user = {
      id: "u1",
      credits: -120,
      isBlocked: true
    };

    const plan = {
      monthlyCredits: 100
    };

    const result = planService.applyMonthlyReset(user, plan);

    expect(result.credits).toBe(100);
    expect(result.isBlocked).toBe(false);
  });
});