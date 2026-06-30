/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("lotes");
  collection.indexes.push("CREATE UNIQUE INDEX idx_lotes_numero_operacao ON lotes (numero, operacao_id)");
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("lotes");
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_lotes_numero_operacao"));
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
