Feature: Users
  Background:
    Given I use DB fixture "users"
    Given I remember as "mobileNumber" following value:
      """
      "+4915908125245"
      """
    Given I mock an axios request with parameters:
      """
      {
        "request": {
          "method": "*",
          "url": "https://api.twilio.com/*"
        },
        "response": {
          "status": 200,
          "body": "{\"test\": \"ok\"}"
        }
      }
      """

    And I authenticate as a user with the following data:
      """
      {
        "id": "b5965f9d-5971-4b02-90eb-537a0a6e07c7",
        "mobileNumber": "{{mobileNumber}}",
        "roles": [
          {
            "type": "user",
            "permissions": []
          },
          {
            "type": "owner",
            "permissions": [
              {
                "vehicleId": "21e67ee2-d516-42e6-9645-46765eadd0ac",
                "acls": []
              }
            ]
          }
        ]
      }
      """


  Scenario: Register User
    When I send a POST request to "/api/user/register" with json:
      """
      {
        "firstName": "lalit",
        "lastName": "singh",
        "dob": "1990-01-01",
        "mobileNumber": "{{mobileNumber}}",
        "email": "user1@email.com",
        "password": "Zkjs-hfnd-4fSk"
      }
      """
    And print last response
    And the response status code should be 201
    And the response should contain json:
      """
      {
        "accessToken": "*",
        "refreshToken": "*"
      }
      """
    And axios mocks should be called
    When look for model "user" by following JSON and remember as "user":
      """
      {
        "firstName": "lalit",
        "lastName": "singh",
        "dob": "1990-01-01",
        "mobileNumber": "{{mobileNumber}}",
        "isEmailVerified": false,
        "isMobileVerified": false
      }
      """
    Then stored value "user" should contain JSON
      """
      {
        "email": "user1@email.com"
      }
      """
    When look for model "temp-token" by following JSON and remember as "verification_token_model":
      """
      {
        "type": "MOBILE_NO_VERIFICATION_TOKEN"
      }
      """
    Then stored value "verification_token_model" should contain JSON
      """
      {
        "type": "MOBILE_NO_VERIFICATION_TOKEN"
      }
      """


