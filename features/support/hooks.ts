import dotenv from "dotenv";
import { BeforeAll, AfterAll, Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { request } from "@playwright/test";
import { APIWorld } from "./world.js";
import { setupReportExitHook } from "./reportHelper";

BeforeAll(async function () {
  dotenv.config();
});

Before(async function (this: APIWorld) {
  this.api = await request.newContext({
    baseURL: process.env.TEST_BASE_URL,
    ignoreHTTPSErrors: true,
    extraHTTPHeaders: {
      "Content-Type": "application/json"
    }
  });
});

After(async function () {
  await this.api?.dispose();
});

AfterAll(async function () {
});

setupReportExitHook();