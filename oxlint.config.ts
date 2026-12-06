import base from "@solmat/oxlint-config/oxlint.config";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [base],
  options: {
    typeAware: true,
    typeCheck: true,
  },
});
