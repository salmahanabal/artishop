const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande – paiement simulé (stub)", () => {
  let lignes;

  beforeEach(() => {
    lignes = [{ price: 250, quantity: 2 }];
  });

  it("passe la commande si le paiement est accepté", async () => {
    const paiement = { debiter: sinon.stub().resolves({ ok: true, id: "TX-42" }) };

    const commande = await passerCommande(lignes, { ville: "Rabat" }, paiement);

    expect(commande.statut).to.equal("PAYEE");
    expect(commande.transaction).to.equal("TX-42");
    expect(paiement.debiter.calledOnceWith(535)).to.be.true;
  });

  it("refuse la commande si le paiement est refusé", async () => {
    const paiement = { debiter: sinon.stub().resolves({ ok: false }) };

    const commande = await passerCommande(lignes, { ville: "Rabat" }, paiement);

    expect(commande.statut).to.equal("REFUSEE");
    expect(commande.total).to.equal(535);
  });
});
