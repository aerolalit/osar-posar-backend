Feature: Users
  Background:
    Given I use DB fixture "users"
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
        "email": "merchant@example.com",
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
        "mobileNumber": "+4915908125245",
        "email": "aerolalit@gmail.com",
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
