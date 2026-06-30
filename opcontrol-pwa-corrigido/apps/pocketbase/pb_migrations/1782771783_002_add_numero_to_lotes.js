/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("lotes");

  const existing = collection.fields.getByName("numero");
  if (existing) {
    if (existing.type === "text") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("numero"); // exists with wrong type, remove first
  }

  collection.fields.add(new TextField({
    name: "numero",
    required: true,
    min: 1,
    max: 3
  }));

  return app.save(collection);
}, (app) => {
  try {
    const collection = app.findCollectionByNameOrId("lotes");
    collection.fields.removeByName("numero");
    return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
