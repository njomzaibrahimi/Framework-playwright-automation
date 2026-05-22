Feature: This is the feature file for the Dashboard main page

   Scenario Outline: User tries to login with different email and password combinations
    Given User navigates to the Dashboaord main page
    Then User enters "<email>" in the email field
    Then User enters "<password>" in the password field
    Then User should click the login button
    Then The error messages for "<emailMessage>" and "<passwordMessage>" should be displayed

    Examples:
      | email                    | password      | emailMessage           | passwordMessage           |
      |                          |               | Please enter the email | Please enter the password |
      | njomzaibrahimi@gmai      | password1234. | Incorrect email format |                           |
      | testuser                 | pass1234      | Incorrect email format |                           |
      | arbnor@povio.com         |               |                        | Please enter the password |
      |                          | password1234. | Please enter the email |                           |

 
 Scenario: User navigates to the Dashboaord main page
    Given User navigates to the Dashboaord main page
    Then User enters "arbnor.lumezi@poviolabs.com" in the email field
    Then User enters "password1234." in the password field
    Then User should click the login button






    