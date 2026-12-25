/**
 * Antifragile Design System — Read-Only Pre-Release Figma Plugin API Audit
 *
 * STRICTLY READ-ONLY: Never mutates, renames, binds, or deletes any Figma node or variable.
 * Run via Figma MCP (`use_figma`) or Figma Scripter on the current page or across component pages
 * before every library publish.
 */
async function runAfPreReleaseAudit() {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const localVarIds = new Set();
  const collectionReport = [];

  for (const col of collections) {
    for (const id of col.variableIds) localVarIds.add(id);
    collectionReport.push({
      name: col.name,
      variables: col.variableIds.length,
      modes: col.modes.length,
      modeWarning: col.modes.length > 6 || (col.name.toLowerCase().includes("typo") && col.modes.length > 4),
    });
  }

  let fillTotal = 0, fillBound = 0;
  let strokeTotal = 0, strokeBound = 0;
  let textTotal = 0, textStyled = 0;
  let spacingTotal = 0, spacingBound = 0;
  const danglingBindings = [];
  const usedVarIds = new Set();
  const heavyVariantSets = [];
  const hardcodedHexSamples = [];

  function checkBinding(binding, nodeName, prop) {
    if (!binding) return false;
    const list = Array.isArray(binding) ? binding : [binding];
    let ok = false;
    for (const b of list) {
      if (b && b.id) {
        usedVarIds.add(b.id);
        if (localVarIds.has(b.id)) {
          ok = true;
        } else {
          danglingBindings.push({ node: nodeName, prop, varId: b.id });
        }
      }
    }
    return ok;
  }

  function walk(node) {
    // Skip nested instance children to avoid double-counting
    if (node.id && node.id.startsWith("I")) return;

    if (node.type === "COMPONENT_SET") {
      const count = node.children ? node.children.length : 0;
      if (count > 20) {
        heavyVariantSets.push({ name: node.name, variants: count });
      }
    }

    const bv = node.boundVariables || {};

    if ("fills" in node && Array.isArray(node.fills)) {
      const visibleSolid = node.fills.filter((f) => f.visible !== false && f.type === "SOLID");
      if (visibleSolid.length > 0) {
        fillTotal += visibleSolid.length;
        const boundCount = bv.fills ? bv.fills.length : 0;
        if (checkBinding(bv.fills, node.name, "fills")) {
          fillBound += Math.min(boundCount, visibleSolid.length);
        } else if (hardcodedHexSamples.length < 25) {
          hardcodedHexSamples.push({ node: node.name, prop: "fills" });
        }
      }
    }

    if ("strokes" in node && Array.isArray(node.strokes)) {
      const visibleSolid = node.strokes.filter((s) => s.visible !== false && s.type === "SOLID");
      if (visibleSolid.length > 0) {
        strokeTotal += visibleSolid.length;
        const boundCount = bv.strokes ? bv.strokes.length : 0;
        if (checkBinding(bv.strokes, node.name, "strokes")) {
          strokeBound += Math.min(boundCount, visibleSolid.length);
        } else if (hardcodedHexSamples.length < 25) {
          hardcodedHexSamples.push({ node: node.name, prop: "strokes" });
        }
      }
    }

    if (node.type === "TEXT") {
      textTotal++;
      if (node.textStyleId && node.textStyleId !== "") textStyled++;
    }

    if ("layoutMode" in node && node.layoutMode && node.layoutMode !== "NONE") {
      for (const prop of ["paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "itemSpacing", "counterAxisSpacing"]) {
        if (typeof node[prop] === "number" && node[prop] > 0) {
          spacingTotal++;
          if (checkBinding(bv[prop], node.name, prop)) spacingBound++;
        }
      }
    }

    if ("children" in node && node.children) {
      for (const child of node.children) walk(child);
    }
  }

  walk(figma.currentPage);

  const pct = (a, b) => (b === 0 ? 100 : Math.round((a / b) * 1000) / 10);

  return {
    page: figma.currentPage.name,
    collections: collectionReport,
    coverage: {
      fills: `${fillBound}/${fillTotal} (${pct(fillBound, fillTotal)}%)`,
      strokes: `${strokeBound}/${strokeTotal} (${pct(strokeBound, strokeTotal)}%)`,
      textStyles: `${textStyled}/${textTotal} (${pct(textStyled, textTotal)}%)`,
      spacing: `${spacingBound}/${spacingTotal} (${pct(spacingBound, spacingTotal)}%)`,
    },
    danglingBindingsCount: danglingBindings.length,
    danglingBindingsSample: danglingBindings.slice(0, 15),
    heavyVariantSets,
    hardcodedHexSamples,
  };
}

return runAfPreReleaseAudit();
