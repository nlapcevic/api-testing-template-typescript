Feature: apitest


  Scenario Outline: Successfully create a new valid user
    Given I want to create a new valid user
    When I send a POST request to "user/createWithList" with the following data:
      |id    | username        | password      | firstName   | lastName   | email    | phone        |
      |<id>  | <username>      | <password>    | <firstName> | <lastName> | <email>  | <phone>      |
    Then the response for POST createWithList status code should be 200
    And the response for POST createWithList body should contain "ok"

  Examples:
    | id     | username        | password      | firstName | lastName | email                 | phone        |
    | 112234 | standard112234  | secret_sauce  | John      | Doe      | john.doe@test.com     | +38160000001 |
    | 324232 | locked_out_user | secret_sauce  | Emma      | Stone    | emma.stone@test.com   | +38160000002 |
    | 323232 | problem_user    | secret_sauce  | Mark      | Brown    | mark.brown@test.com   | +38160000003 |

  Scenario Outline: Successfully get created user data model
    Given I have a valid created user
    When I send a GET request to user/username with "<username>"
    Then the response for GET Username status code should be 200
    And the response for GET Username body should contain "<username>"

  Examples:
    | username        | 
    | standard112234  |
    | locked_out_user1 |
    | problem_user    |
  
  Scenario Outline: Successfully delete a user
    Given a user exists with username "<username>"
    When I send a DELETE request to user/username with "<username>"
    Then the response for DELETE Username status code should be 200

  Examples:
      | username        |
      | standard112234  |
      | locked_out_user |
      | problem_user    |