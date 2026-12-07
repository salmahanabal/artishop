const { expect } = require("chai");
const { calculerTotal, verifierQuantite } = require("../../src/panier");

describe("Panier – verifierQuantite", () => {
  const stock = 12;

  it("TC01 – refuse une quantité de 0", () => {
    expect(() => verifierQuantite(0, stock)).to.throw(RangeError);
  });

  it("TC02 – accepte une quantité de 1", () => {
    expect(() => verifierQuantite(1, stock)).to.not.throw();
  });

  it("TC03 – accepte une quantité égale au stock (12)", () => {
    expect(() => verifierQuantite(12, stock)).to.not.throw();
  });

  it("TC04 – refuse une quantité de 13 : stock insuffisant", () => {
    expect(() => verifierQuantite(13, stock)).to.throw(RangeError, "Stock insuffisant");
  });
});

describe("Panier – calculerTotal", () => {
  let tajines;

  beforeEach(() => {
    tajines = { price: 250, quantity: 2 };
  });

  it("TC05 – ajoute la livraison de Rabat sous 1 000 MAD", () => {
    const total = calculerTotal([tajines], { ville: "Rabat" });
    expect(total).to.equal(535);
  });

  it("TC06 – offre la livraison dès 1 000 MAD", () => {
    tajines.quantity = 4;
    const total = calculerTotal([tajines], { ville: "Rabat" });
    expect(total).to.equal(1000);
  });

  it("applique RAMADAN20 (−20 %)", () => {
    const total = calculerTotal([tajines], { ville: "Rabat", codes: ["RAMADAN20"] });
    expect(total).to.equal(435);
  });

  it("TC07 – n'applique RAMADAN20 qu'une seule fois", () => {
    const total = calculerTotal([tajines], { ville: "Rabat", codes: ["RAMADAN20", "RAMADAN20"] });
    expect(total).to.equal(435);
  });
});
