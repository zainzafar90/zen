const MAX_WORDS = 10;
const OWNERLESS_TODO = /\bTODO\b(?!\()/;
const DEAD_CODE = /[;{}]$|^(const|let|return|import|export)\b.*[=(]/;
const TOOL_COMMENT = /^\s*(eslint|@ts-|@vitest-|\/)/;

export default {
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      block: "Write comments as /* */.",
      todo: "Name the owner, TODO(name), or delete it.",
      dead: "Delete commented-out code; git keeps it.",
      long: "Comment is over 10 words. Name the constraint or delete it.",
    },
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (TOOL_COMMENT.test(comment.value)) {
            continue;
          }

          const text = comment.value.trim();
          const problems = [
            [comment.type === "Line", "block"],
            [text.split(/\s+/).length > MAX_WORDS, "long"],
            [OWNERLESS_TODO.test(text), "todo"],
            [DEAD_CODE.test(text), "dead"],
          ];

          for (const [isBroken, messageId] of problems) {
            if (isBroken) {
              context.report({ loc: comment.loc, messageId });
            }
          }
        }
      },
    };
  },
};
