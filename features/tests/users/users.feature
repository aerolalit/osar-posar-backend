Feature: Users
  Background:
    Given I use DB fixture "users"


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
