const db = require("../../src/database/fakeDB");

const CreditService = require("../../src/services/CreditService");
const UsageService = require("../../src/services/UsageService");

beforeEach(() => {
  db.users.clear();
  db.plans.clear();
});

describe("Integration - Overage Block", () => {
  test("deve bloquear o usuário quando atingir -100 créditos", () => {
    const creditService = new CreditService();
    const usageService = new UsageService(creditService);

    const user = {
      id: "u1",
      credits: 5,
      isBlocked: false
    };

    const plan = {
      overageAllowed: true
    };

    while (!user.isBlocked) {
      usageService.registerUsage(user, "REPORT", plan);
    }

    expect(user.isBlocked).toBe(true);
    expect(user.credits).toBeLessThanOrEqual(-100);
  });
});