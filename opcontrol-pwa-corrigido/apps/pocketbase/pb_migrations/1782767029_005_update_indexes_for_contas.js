/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("contas");
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_contas_chave_pix_site_userId"));
  collection.indexes.push("CREATE UNIQUE INDEX idx_contas_chave_pix_site_operacao_userId ON contas (chave_pix, site_utilizado, operacao_id, userId)");
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("contas");
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_contas_chave_pix_site_operacao_userId"));
  collection.indexes.push("CREATE UNIQUE INDEX idx_contas_chave_pix_site_userId ON contas (chave_pix, site_utilizado, userId)");
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
