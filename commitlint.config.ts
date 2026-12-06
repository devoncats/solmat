import { type UserConfig, RuleConfigSeverity } from "@commitlint/types";

const Configuration: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "scope-enum": [
      RuleConfigSeverity.Error,
      "always",
      [
        // Apps and packages
        "api",
        "web",
        "contracts",
        "auth",
        // API modules
        "db",
        "health",
        "identity",
        "catalog",
        "wms",
        "requests",
        // Cross-cutting
        "ci",
        "config",
        "deps",
      ],
    ],
  },
};

export default Configuration;
