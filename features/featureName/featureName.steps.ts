import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { APIWorld } from "../support/world.js";
import assert from "assert";
import type { UserData } from "../../requests/apiTestRequests.js";

Given("I want to create a new valid user", function (this: APIWorld) {
  this.requestBody = []; //create a body model
});

When(
  'I send a POST request to {string} with the following data:',
  async function (this: APIWorld, endpoint: string, dataTable: DataTable) {
    const rows = dataTable.hashes();
    const users: UserData[] = rows.map(row => ({
    id: Number(row.id),
    username: row.username,
    firstName: row.firstName,
    lastName: row.lastName,
    email: row.email,
    password: row.password,
    phone: row.phone,
    userStatus: 1
    }));
    this.requestBody = users;
    this.response = await this.api.post(endpoint, {
      data: this.requestBody
    });
  }
);

Then(
  "the response for POST createWithList status code should be {int}",
  function (expectedStatus: number) {
  assert.strictEqual(
    this.response.status(),
    expectedStatus,
    `Expected status ${expectedStatus}, but got ${this.response.status()}`
  );
  }
);

Then(
  "the response for POST createWithList body should contain {string}",
  async function ( expectedString: string) {
  const bodyText = await this.response.text();
  assert.ok(
    bodyText.includes(expectedString),
    `Expected response body to contain "${expectedString}", but it did not.`
  );
  }
);


Given("I have a valid created user", function () { //user is empty in previous steep

});


When(
  "I send a GET request to user\\/username with {string}",
  async function (username: string) {
    const endpoint = "user/" + username;
    this.response = await this.api.get(endpoint);
  }
);


Then("the response for GET Username status code should be {int}", function (expectedStatus:number) {
  assert.strictEqual(
    this.response.status(),
    expectedStatus,
    `Expected status ${expectedStatus}, but got ${this.response.status()}`
  );
});

Then("the response for GET Username body should contain {string}",
  async function (expectedString:string) {
  const bodyText = await this.response.text();
  assert.ok(
    bodyText.includes(expectedString),
    `Expected response body to contain "${expectedString}", but it did not.`
  );
})

Given("a user exists with username {string}", 
  async function (username:string) { //we are checing in this steep is the user present with an API call
    const endpoint = "user/" + username;
    this.response = await this.api.get(endpoint);
    const bodyText = await this.response.text();
    assert.ok(
    bodyText.includes(username),
    `Expected response body to contain "${username}", but it did not.`
  );
});


When(
  "I send a DELETE request to user\\/username with {string}",
  async function (username: string) {
    const endpoint = "user/" + username;
    this.response = await this.api.delete(endpoint);
  }
);


Then("the response for DELETE Username status code should be {int}", function (expectedStatus:number) {
  assert.strictEqual(
    this.response.status(),
    expectedStatus,
    `Expected status ${expectedStatus}, but got ${this.response.status()}`
  );
});


