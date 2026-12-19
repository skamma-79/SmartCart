import { Buffer } from "node:buffer";
import { readFile, writeFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import storefronts from "../src/data/storefronts.js";
import productPhotos from "../src/data/productPhotos.js";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const supportedFormats = new Set([".avif", ".jpg", ".jpeg", ".png", ".webp"]);
const storefrontNames = new Map(
  Object.entries(storefronts).map(([key, store]) => [key, store.name]),
);
const products = Object.entries(storefronts).flatMap(([service, store]) =>
  store.products.map((product) => ({ ...product, service })),
);
const productIds = new Set(products.map((product) => product.id));
const issues = {
  incompleteProducts: [],
  duplicateProductIds: [],
  duplicateProductRecords: [],
  missingImages: [],
  brokenImages: [],
  unsupportedFormats: [],
  duplicateImageAssignments: [],
  invalidMappings: [],
  brokenExternalUrls: [],
  missingManifestMismatches: [],
};
const seenIds = new Map();
const seenRecords = new Map();
const seenImages = new Map();
const counts = Object.fromEntries(
  Object.entries(storefronts).map(([key, store]) => [
    key,
    { products: store.products.length, validImages: 0 },
  ]),
);

function isValidImageSignature(buffer, extension) {
  if (extension === ".jpg" || extension === ".jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (extension === ".png") {
    return buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
  if (extension === ".webp") {
    return buffer.toString("ascii", 0, 4) === "RIFF"
      && buffer.toString("ascii", 8, 12) === "WEBP";
  }
  if (extension === ".avif") {
    return buffer.toString("ascii", 4, 12).includes("ftyp")
      && /avif|avis/.test(buffer.toString("ascii", 8, 16));
  }
  return false;
}

function imageBrief(product) {
  if (product.service === "food") {
    return `Distinct photorealistic editorial photograph of ${product.name} as a prepared dish, served in a natural setting. Match the named dish; no text, logos, or unrelated food.`;
  }
  if (product.service === "quick-commerce") {
    return `Distinct product photograph of ${product.name}. Show the actual unbranded product, or neutral unbranded packaging only; no invented logos, labels, or claims.`;
  }
  return `Distinct studio product photograph of a generic, unbranded ${product.name}. Show the correct item; no invented brand marks, text, or packaging.`;
}

function missingAsset(product) {
  return {
    id: product.id,
    storefront: product.service,
    productName: product.name,
    categorySlug: product.categorySlug,
    recommendedImageDescription: imageBrief(product),
    imagePath: product.image,
  };
}

function checkCompleteness(product) {
  const missing = [];
  if (!product.name?.trim()) missing.push("name");
  if (!product.brandOrVendor?.trim()) missing.push("brandOrVendor");
  if (!product.categorySlug?.trim()) missing.push("categorySlug");
  if (!product.meta?.description?.trim()) missing.push("meta.description");
  if (!Number.isFinite(product.price) || product.price < 0) missing.push("price");
  if (!Number.isFinite(product.mrp) || product.mrp < product.price) missing.push("mrp");
  if (!Array.isArray(product.variants) || product.variants.length === 0) {
    missing.push("variants");
  } else {
    const variantIds = new Set();
    for (const variant of product.variants) {
      if (!variant.id || variantIds.has(variant.id) || !variant.label
        || !Number.isFinite(variant.price) || variant.price < 0) {
        missing.push("valid variants");
        break;
      }
      variantIds.add(variant.id);
    }
  }
  if (missing.length) {
    issues.incompleteProducts.push({ id: product.id, name: product.name, missing });
  }
}

async function validateImage(product, imagePath) {
  if (!imagePath) {
    issues.missingImages.push(missingAsset(product));
    return;
  }

  if (typeof imagePath !== "string") {
    issues.invalidMappings.push({ id: product.id, imagePath });
    issues.missingImages.push(missingAsset(product));
    return;
  }

  const previous = seenImages.get(imagePath) ?? [];
  previous.push({ id: product.id, name: product.name, service: product.service });
  seenImages.set(imagePath, previous);

  if (/^https?:\/\//i.test(imagePath)) {
    try {
      const response = await fetch(imagePath, {
        headers: { Range: "bytes=0-0" },
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
        issues.brokenExternalUrls.push({
          id: product.id,
          name: product.name,
          url: imagePath,
          status: response.status,
          contentType: response.headers.get("content-type"),
        });
        issues.missingImages.push(missingAsset(product));
        return;
      }
      counts[product.service].validImages += 1;
      return;
    } catch (error) {
      issues.brokenExternalUrls.push({
        id: product.id,
        name: product.name,
        url: imagePath,
        error: error.message,
      });
      issues.missingImages.push(missingAsset(product));
      return;
    }
  }

  if (!imagePath.startsWith(`/images/${product.service === "food" ? "food" : product.service === "lifestyle" ? "lifestyle" : "quick-commerce"}/`)) {
    issues.invalidMappings.push({
      id: product.id,
      name: product.name,
      imagePath,
      expectedStorefront: product.service,
    });
  }

  const extension = extname(imagePath).toLowerCase();
  if (!supportedFormats.has(extension)) {
    issues.unsupportedFormats.push({ id: product.id, name: product.name, imagePath });
    issues.missingImages.push(missingAsset(product));
    return;
  }

  const localPath = resolve(root, "public", `.${imagePath}`);
  if (!localPath.startsWith(resolve(root, "public") + sep)) {
    issues.invalidMappings.push({ id: product.id, name: product.name, imagePath });
    issues.missingImages.push(missingAsset(product));
    return;
  }

  try {
    const buffer = await readFile(localPath);
    if (!isValidImageSignature(buffer, extension)) {
      issues.brokenImages.push({ id: product.id, name: product.name, imagePath, reason: "File signature does not match extension" });
      issues.missingImages.push(missingAsset(product));
      return;
    }
    counts[product.service].validImages += 1;
  } catch {
    issues.brokenImages.push({ id: product.id, name: product.name, imagePath, reason: "File does not exist or cannot be read" });
    issues.missingImages.push(missingAsset(product));
  }
}

for (const product of products) {
  checkCompleteness(product);
  if (!product.id?.trim()) {
    issues.invalidMappings.push({ name: product.name, reason: "Product ID is missing" });
  }
  const sameId = seenIds.get(product.id) ?? [];
  sameId.push({ service: product.service, name: product.name });
  seenIds.set(product.id, sameId);

  const recordSignature = JSON.stringify([
    product.service,
    product.categorySlug,
    product.name?.trim().toLocaleLowerCase(),
    product.brandOrVendor?.trim().toLocaleLowerCase(),
    product.price,
    product.mrp,
    product.variants,
  ]);
  if (seenRecords.has(recordSignature)) {
    issues.duplicateProductRecords.push({
      id: product.id,
      name: product.name,
      duplicateOf: seenRecords.get(recordSignature),
    });
  } else {
    seenRecords.set(recordSignature, product.id);
  }

  if (!Object.hasOwn(productPhotos, product.id)) {
    issues.invalidMappings.push({ id: product.id, name: product.name, reason: "No explicit product-ID mapping" });
  } else if ((productPhotos[product.id] ?? null) !== (product.image ?? null)) {
    issues.invalidMappings.push({
      id: product.id,
      name: product.name,
      mapping: productPhotos[product.id],
      catalogImage: product.image,
      reason: "Catalog image does not match the centralized mapping",
    });
  }

  await validateImage(product, product.image);
}

for (const [id, occurrences] of seenIds) {
  if (occurrences.length > 1) {
    issues.duplicateProductIds.push({ id, occurrences });
  }
}

for (const [imagePath, assignments] of seenImages) {
  const distinctProductIds = new Set(assignments.map((assignment) => assignment.id));
  if (distinctProductIds.size > 1) {
    issues.duplicateImageAssignments.push({ imagePath, assignments });
  }
}

for (const [id, imagePath] of Object.entries(productPhotos)) {
  if (!productIds.has(id)) {
    issues.invalidMappings.push({ id, imagePath, reason: "Mapping references an unknown product ID" });
  }
}

const missingManifest = {
  description: "Products without verified product-specific imagery. Do not substitute unrelated images.",
  missingImageCount: issues.missingImages.length,
  assets: issues.missingImages,
};
const manifestPath = resolve(root, "src/data/missingProductImages.json");

if (process.argv.includes("--write-missing-manifest")) {
  await writeFile(manifestPath, `${JSON.stringify(missingManifest, null, 2)}\n`, "utf8");
} else {
  try {
    const savedManifest = JSON.parse(await readFile(manifestPath, "utf8"));
    if (JSON.stringify(savedManifest) !== JSON.stringify(missingManifest)) {
      issues.missingManifestMismatches.push({
        reason: "Saved manifest does not match the catalog's current missing assets",
        savedCount: savedManifest.assets?.length ?? 0,
        currentCount: missingManifest.assets.length,
      });
    }
  } catch (error) {
    issues.missingManifestMismatches.push({
      reason: "Missing-image manifest is unreadable",
      error: error.message,
    });
  }
}

const errorCount = Object.values(issues).reduce((total, items) => total + items.length, 0);
const report = {
  storefronts: Object.fromEntries(
    Object.entries(counts).map(([key, value]) => [
      key,
      { name: storefrontNames.get(key), ...value },
    ]),
  ),
  totals: {
    products: products.length,
    validImages: Object.values(counts).reduce((sum, item) => sum + item.validImages, 0),
    missingImages: issues.missingImages.length,
    duplicateImageAssignments: issues.duplicateImageAssignments.length,
    duplicateProductIds: issues.duplicateProductIds.length,
    duplicateProductRecords: issues.duplicateProductRecords.length,
    errorCount,
  },
  issues,
};

console.log(JSON.stringify(report, null, 2));
if (issues.duplicateProductIds.length
  || issues.duplicateProductRecords.length
  || issues.brokenImages.length
  || issues.unsupportedFormats.length
  || issues.duplicateImageAssignments.length
  || issues.invalidMappings.length
  || issues.brokenExternalUrls.length
  || issues.incompleteProducts.length
  || issues.missingImages.length
  || issues.missingManifestMismatches.length) {
  process.exitCode = 1;
}
