Feature: Vehicles
  Background:
    Given I use DB fixture "users"
    Given I remember as "userId" following value:
      """
      "ac031fc5-43d8-4e17-a07b-daa1c3b8ea81"
      """

    And I authenticate as a user with the following data:
      """
      {
        "id": "{{userId}}",
        "mobileNumber": "+9779808392668",
        "roles": [
          {
            "type": "user",
            "permissions": []
          },
          {
            "type": "owner",
            "permissions": []
          }
        ]
      }
      """

  Scenario: Register a new vehicle
    When I send a POST request to "/api/user/{{userId}}/vehicles" with json:
      """
      {
        "brand": "TATA",
        "capacity": {
          "height": 7,
          "length": 14,
          "unit": "ft",
          "width": 7.5
        },
        "maxWeight": {
          "value": 1000,
          "unit": "kg"
        },
        "vehicleType": "TRUCK",
        "parkingLoc": {
          "coordinates": [
            27.6894638,
            85.2925134
          ],
          "type": "Point"
        },
        "modelNo": "TATA1143",
        "name": "pashupati ko truck",
        "plateNumber": "BA 2 KHA 6473"
      }
      """
    And print last response
    And the response status code should be 201
    Then I look for model "user" with id "{{userId}}" and remember as "user_object"
    Then stored value "user_object" should contain JSON
      """
      {
        "roles": [
          {
            "permissions": [],
            "type": "driver"
          },
          {
            "permissions": [
              {
                "vehicleId": "*",
                "acls": []
              }
            ],
            "type": "owner"
          }
        ]
      }
      """
    When look for model "vehicle" by following JSON and remember as "vehicle_object":
      """
      {
        "owner": "{{userId}}"
      }
      """
    Then stored value "vehicle_object" should contain JSON
      """
      {
        "plateNumber": "BA 2 KHA 6473"
      }
      """

