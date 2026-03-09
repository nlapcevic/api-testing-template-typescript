import { setWorldConstructor } from "@cucumber/cucumber";

export class APIWorld {
  api: any;
  requestBody: any;
  response: any;

  constructor() {
    this.api = null;
    this.requestBody = null;
    this.response = null;
  }
}

setWorldConstructor(APIWorld);