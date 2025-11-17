const { clear } = require("appium/build/lib/logsink");
const { describe } = require("mocha");

describe ('openweb tests', () => {
  it("should load the openweb page", () => {
    cy.visit("http://localhost:3000/openweb");
    cy.contains("Open Web Page").should("be.visible");
  });
}); 