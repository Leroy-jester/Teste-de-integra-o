const UsageService = require("../../src/services/UsageService");

describe("UsageService", () => {
  let creditServiceMock;
  let service;
  let user;
  let plan;

  beforeEach(() => {
    creditServiceMock = {
      consumeCredits: jest.fn()
    };

    service = new UsageService(creditServiceMock);

    user = { id: "1" };
    plan = {};
  });

  test("Deve chamar o serviço de crédito com custo de REPORT", () => {
    service.registerUsage(user, "REPORT", plan);

    expect(creditServiceMock.consumeCredits).toHaveBeenCalledWith(
      user,
      10,
      plan
    );
  });

  test("Deve chamar o serviço de crédito com custo de EXPORT", () => {
    service.registerUsage(user, "EXPORT", plan);

    expect(creditServiceMock.consumeCredits).toHaveBeenCalledWith(
      user,
      25,
      plan
    );
  });

  test("Deve registrar o uso", () => {
    service.registerUsage(user, "REPORT", plan);

    expect(service.logs.length).toBe(1);
  });

  test("Deve lançar erro para ação inválida", () => {
    expect(() => {
      service.registerUsage(user, "INVALID", plan);
    }).toThrow("Invalid action");
  });
});