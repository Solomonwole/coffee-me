export default {
  extends: ["@commitlint/config-conventional"],
  parserPreset: { parserOpts: { issuePrefixes: ["CM-"] } },
  rules: { "references-empty": [2, "never"] },
};
