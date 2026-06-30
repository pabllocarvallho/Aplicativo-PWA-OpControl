/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const operacoesCollection = app.findCollectionByNameOrId("operacoes");
  const collection = app.findCollectionByNameOrId("contas");

  const existing = collection.fields.getByName("operacao_id");
  if (existing) {
    if (existing.type === "relation") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("operacao_id"); // exists with wrong type, remove first
  }

  collection.fields.add(new RelationField({
    name: "operacao_id",
    required: true,
    collectionId: operacoesCollection.id
  }));

  return app.save(collection);
}, (app) => {
  try {
    const collection = app.findCollectionByNameOrId("contas");
    collection.fields.removeByName("operacao_id");
    return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
