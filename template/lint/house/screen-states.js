/* a screen that reads server data shows its states */
export default {
  meta: { type: "problem", schema: [], messages: { missing: "Show loading and failed states: check {{names}}." } },
  create(context) {
    let reads = false;
    const seen = new Set();

    return {
      ImportDeclaration(node) {
        reads = reads || /\.queries$/.test(node.source.value);
      },
      "MemberExpression > Identifier.property"(node) {
        seen.add(node.name);
      },
      "Property > Identifier.key"(node) {
        seen.add(node.name);
      },
      "Program:exit"(node) {
        const names = [];

        if (!seen.has("isPending")) {
          names.push("isPending");
        }

        if (!seen.has("isError") && !seen.has("isLoadingError")) {
          names.push("isError");
        }

        if (reads && names.length > 0) {
          context.report({ node, messageId: "missing", data: { names: names.join(" and ") } });
        }
      },
    };
  },
};
