module.exports = {
  root: true,
  env: { browser: true, es2023: true },
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  extends: [
    "eslint:recommended",
   
    "prettier",
  ],
  overrides: [
    
    {
      files: ["**/*.{test,spec}.{js,ts,jsx,tsx}"],
      env: { node: true },
     
      globals: {
        describe: "readonly",
        it: "readonly",
        test: "readonly",
        expect: "readonly",
        beforeEach: "readonly",
        afterEach: "readonly",
        vi: "readonly",
      },
    },
    
    {
      files: ["e2e/**/*.{js,ts,tsx}"],
      env: { node: true },
    },
    {
      files: ["tailwind.config.js"],  // 👈 legg til denne
      env: { node: true },
    },
  ],
  rules: {
    
  },
};