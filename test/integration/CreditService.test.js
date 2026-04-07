const CreditService = require("../../src/services/CreditService");

describe("CreditService", () => {
  let service;
  let user;
  let plan;

  beforeEach(() => {
    service = new CreditService();
    user = { id: 1, credits: 50, isBlocked: false };
    plan = { overageAllowed: true };
  });

  test("deve consumir o crédito normalmente", () => {
    service.consumeCredits(user, 20, plan);
    expect(user.credits).toBe(30);
  });

  test("deve permitir o limite negativo", () => {
    user.credits = 10;

    service.consumeCredits(user, 20, plan);

    expect(user.credits).toBe(-10);
  });

  test("deve bloquear o usuário em -100", () => {
    user.credits = -90;

    service.consumeCredits(user, 20, plan);

    expect(user.isBlocked).toBe(true);
    expect(user.credits).toBe(-110);
  });

  test("deve lançar erro se estiver bloqueado", () => {
    user.isBlocked = true;

    expect(() => {
      service.consumeCredits(user, 10, plan);
    }).toThrow("Usuário está bloqueado");
  });

  test("should throw if no overage", () => {
    plan.overageAllowed = false;
    user.credits = 10;

    expect(() => {
      service.consumeCredits(user, 20, plan);
    }).toThrow("Saldo insuficiente");
  });
});