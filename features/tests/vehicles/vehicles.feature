Feature: Vehicles
  Background:
    Given I use DB fixture "users"
    Given I use DB fixture "vehicles"
    Given I remember as "userId" following value:
      """
      "ac031fc5-43d8-4e17-a07b-daa1c3b8ea81"
      """
    Given I remember as "driverId" following value:
      """
      "ac031fc5-43d8-4e17-a07b-daa1c3b8ea85"
      """
    Given I remember as "ownerId" following value:
      """
      "b5965f9d-5971-4b02-90eb-537a0a6e07c7"
      """
    Given I remember as "vehicleId" following value:
      """
      "af8db29f-27a0-45a8-b394-56426efd998f"
      """


  Scenario: Register a new vehicle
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
    When I look for model "vehicle" by JSON and remember it as "vehicle_object"
      """
      {
        "owner": "{{userId}}"
      }
      """
    And print storage key "vehicle_object"
    Then stored value "vehicle_object" should contain JSON
      """
      {
        "plateNumber": "BA 2 KHA 6473"
      }
      """

  Scenario: Assigning driver by user who is not owner of vehicle should be forbidden
    And I authenticate as a user with the following data:
      """
      {
        "id": "{{userId}}",
        "mobileNumber": "+9779808392668",
        "roles": [
          {
            "type": "driver",
            "permissions": []
          },
          {
            "type": "owner",
            "permissions": []
          }
        ]
      }
      """
    When I send a POST request to "/api/user/{{userId}}/vehicles/{{vehicleId}}/assign-driver"
    And print last response
    And the response status code should be 403


  Scenario: Assigning driver by owner to user
    And I authenticate as a user with the following data:
      """
      {
        "id": "{{ownerId}}",
        "mobileNumber": "+9779808392668",
        "roles": [
          {
            "type": "driver",
            "permissions": []
          },
          {
            "type": "owner",
            "permissions": [
              {
                "acls": [],
                "vehicleId": "{{vehicleId}}"
              }
            ]
          }
        ]
      }
      """
    When I send a POST request to "/api/user/{{userId}}/vehicles/{{vehicleId}}/assign-driver"
    And print last response
    And the response status code should be 201
    Then I look for model "user" with id "{{userId}}" and remember as "user_object"
    Then print storage key "user_object"
    Then stored value "user_object" should contain JSON
      """
      {
        "roles": [
          {
            "type": "driver",
            "permissions": [
              {
                "acls": [],
                "vehicleId": "{{vehicleId}}"
              }
            ]
          },
          {
            "type": "owner",
            "permissions": []
          }
        ]
      }
      """
    Then I look for model "vehicle" with id "{{vehicleId}}" and remember as "vehicle_object"
    Then stored value "vehicle_object" should contain JSON
      """
      {
        "driver": "{{userId}}"
      }
      """
