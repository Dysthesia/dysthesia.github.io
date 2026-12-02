
// import Scanner for user input
import java.util.Scanner;


public class QuadraticAnalyzer {
    // private static variables so it appears on all methods not just in main method 
    // Quadratic equation of form: ax^2 + bx + c =  0
    // Variables used for the function equation
    // must be double data type to hold decimals
    private static double a;
    private static double b;
    private static double c;
    private static boolean functionReady = false;
    private static Scanner scanner;

    // Main method
    public static void main(String[] args) {

        // Scanner Object for the whole program
        scanner = new Scanner(System.in);
        
        // defining choice as int in advance
        int choice;

        // prompt the user to choose from the options from the menu
        // do-while so it runs once every time

        do {
            // runs the displayMenu method
            displayMenu();
            // since it's predefined, the choice variable here will work
            choice = readMenuChoice(scanner);

            switch (choice) {
                case 1:
                    // Enter coefficients
                    updateQuadratic();
                    break;
                case 2:
                    // Display function
                    displayFunction();
                    break;
                case 3:
                    evaluateFunction();
                    // Evaluate function
                    break;
                case 4:
                    // Analyze roots
                    discriminant();
                    break;
                case 5:
                    // Generate table
                    valueTable();
                    break;
                case 6:
                    // Brief explanation of quadratic functions
                    infoQuadratic();
                    break;
                case 7:
                    // Show WIP message about complex roots
                    wipComplex();
                    break;
                case 8:
                    // Show WIP message about quadratic differentiation
                    wipDifferentiation();
                    break;
                case 9:
                    // Show WIP message about quadratic integration
                    wipIntegration();
                    break;
                case 0:
                    // Exit message
                    // * Added: Confirm that the program is ending.
                    System.out.println("Exiting the Quadratic Function Analyzer...");
                    break;
            }

            // This functions like a pause, so that the main menu doesn't appear immediately,
            if (choice != 0) {
                pressEnterToContinue();
            }
        } while (choice != 0);

        // close the scanner object
        scanner.close();
    }

    // DISPLAY MENU METHOD
    // Method for the text of main menu (needs to be a mehtod since this reoccurs)
    static void displayMenu() {
        // Show Main Menu
        // As a console based program, it still needs to be presentable to the user
        System.out.println("\n====================================");
        System.out.println("QUADRATIC FUNCTION ANALYZER ");
        System.out.println("====================================\n");
        System.out.println("1. Enter or update quadratic function");
        System.out.println("2. Display current function");
        System.out.println("3. Evaluate f(x)");
        System.out.println("4. Analyze discriminants");
        System.out.println("5. Generate value table");
        System.out.println("6. What is a Quadratic Function?");
        // to show that we can update this program in future versions
        System.out.println("7. Complex Roots (coming soon)");
        System.out.println("8. Quadratic Differentiation (coming soon)");
        System.out.println("9. Quadratic Integration (coming soon)");
        System.out.println("0. Exit program");
        System.out.println("====================================\n");

    }
    // Read User Choice for Main Menu
    static int readMenuChoice(Scanner scanner) {
        // define variables
        int choice;
        boolean validChoice;

    do {
        System.out.print("Enter your choice: ");

        if (scanner.hasNextInt()) { //scanner.hasNextInt() means it checks whether the input is an integer to return true, and returns false if not
            choice = scanner.nextInt();

            // if choice is 0-9
            if (choice >= 0 && choice <= 9) {
                validChoice = true; 
            // for negative numbers, floats, and other invalid 
            } else {
                System.out.println("Enter a number from 0 to 9.");
                validChoice = false;
            }
        // else for inputs that are not a whole number 
        } else {
            System.out.println("Invalid input. Enter a whole number.");
            scanner.next();

            // -1 as an invalid number for placeholder + validChoice false for the else statement for invalid input
            choice = -1;
            validChoice = false;
        }

    // while validchoice is false
    } while (!validChoice);

    return choice;
}

    // VALID INPUT METHOD
    // Repeatedly reads a valid real number and removes invalid input
    static double inputValid(String prompt) {
        while (true) {
            System.out.print(prompt);

            if (scanner.hasNextDouble()) {
                return scanner.nextDouble();
            }

            System.out.println("Invalid input. Please enter a number.");
            scanner.next();
        }
    }

    // PRESS ENTER TO CONTINUE METHOD
    // Waits for the user before returning to the main menu
    static void pressEnterToContinue() {
        System.out.println("\nPress Enter to return to the main menu...");

        // The first nextLine clears the newline left by nextInt or nextDouble
        scanner.nextLine();

        // The second nextLine waits for the user's Enter key
        scanner.nextLine();
    }

    // 1. ENTER OR UPDATE QUADRATIC FUNCTION METHOD
    static void updateQuadratic() {
        // The leading coefficient must be nonzero for the function to remain quadratic
        do {
            a = inputValid("Enter a for ax² (cannot be 0): ");
            System.out.println("(" + a + ")x²");

            if (a == 0) {
                System.out.println("The value of a cannot be 0.");
            }
        } while (a == 0);

        // b and c may be any real numbers, including negative values.
        b = inputValid("Enter b for bx: ");
        System.out.println("(" + b + ")x");
        c = inputValid("Enter c: ");
        functionReady = true;

        System.out.println("Quadratic function saved successfully.");
        displayFunction();
    }
    // 2. DISPLAY CURRENT FUNCTION
    static void displayFunction() {
        // * Added: Prevents this feature from using the default values before input.
        if (!functionReady) {
            System.out.println("Please enter a quadratic function first.");
            return;
        }

        System.out.println("Current function:");
        //x² as unicode
        System.out.println("f(x) = (" + a + ")x² + (" + b + ")x + (" + c + ")");
    }
    // 3. EVALUATE f(x)
    static void evaluateFunction() {
        // * Added: Evaluation requires a saved quadratic function.
        if (!functionReady) {
            System.out.println("Please enter a quadratic function first.");
            return;
        }

        double x = inputValid("Enter an x-value: ");
        double result = a * x * x + b * x + c;

        System.out.println("f(" + x + ") = " + result);
    }

    // 4. ANALYZE DISCRIMINANT AND ROOTS
    static void discriminant() {
        // * Added: The discriminant and roots cannot be analyzed without coefficients.
        if (!functionReady) {
            System.out.println("Please enter a quadratic function first.");
            return;
        }

        double discriminant = b * b - 4 * a * c;

        System.out.println("D = b² - 4ac");
        System.out.println("D = " + discriminant);

        // Discriminants are for knowing how many roots/x-intercept a quadratic is 
        // It uses b² - 4ac
        if (discriminant > 0) {
            // Math.sqrt() is for square roots
            double root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
            double root2 = (-b - Math.sqrt(discriminant)) / (2 * a);

            System.out.println("The quadratic has two real roots.");
            System.out.println("x₁ = " + root1);
            System.out.println("x₂ = " + root2);
        } else if (discriminant == 0) {
            double root = -b / (2 * a);

            System.out.println("The quadratic has one repeated real root.");
            System.out.println("x = " + root);
        } else {
            System.out.println("The quadratic has no real roots.");
            System.out.println("Complex root analysis is planned for a future update.");
        }
    }
    // 5. GENERATE VALUE TABLE
    static void valueTable() {
        // A value table requires a saved function 
        if (!functionReady) {
            System.out.println("Please enter a quadratic function first.");
            return;
        }

        double startingX = inputValid("Enter the starting x-value: ");
        int numberOfValues = 0;

        // Must at least contain 1 row
        do {
            System.out.print("Enter the number of values: ");

            if (scanner.hasNextInt()) {
                numberOfValues = scanner.nextInt();

                if (numberOfValues <= 0) {
                    System.out.println("The number of values must be greater than 0.");
                }
            } else {
                System.out.println("Invalid input. Please enter a whole number.");
                scanner.next();
                numberOfValues = 0;
            }
        } while (numberOfValues <= 0);

        double stepSize;

        // Step size for increments for table 
        do {
            stepSize = inputValid("Enter the positive step size: ");

            if (stepSize <= 0) {
                System.out.println("The step size must be greater than 0.");
            }
        } while (stepSize <= 0);

        System.out.println("------------------------------");
        System.out.println("       x              f(x)    ");
        System.out.println("------------------------------");

        // Each loop 
        for (int i = 0; i < numberOfValues; i++) {
            double x = startingX + (i * stepSize);
            double result = a * x * x + b * x + c;

            System.out.println("      " + x + "             " + result);
        }

        System.out.println("------------------------------");
    }

    // 6. WHAT IS A QUADRATIC FUNCTION?
    static void infoQuadratic() {
        // * Added: Provides a short educational explanation for menu option 6.
        System.out.println("A quadratic function has the form f(x) = ax² + bx + c.");
        System.out.println("The coefficient a must not be 0.");
        System.out.println("Its graph is a parabola.");
        System.out.println("If a is positive, the parabola opens upward.");
        System.out.println("If a is negative, the parabola opens downward.");
    }

    // 7. (WIP) COMPLEX ROOTS
    static void wipComplex() {
        System.out.println("7. Complex Roots (coming soon)");
        System.out.println("This feature will analyze quadratics with non-real roots, where roots that include the imaginary number i = √-1.");
        System.out.println("It is planned for a future update.");
    }

    // 8. (WIP) QUADRATIC DIFFERENTIATION
    static void wipDifferentiation() {
        System.out.println("8. Quadratic Differentiation (coming soon)");
        System.out.println("This feature will calculate the derivative of a quadratic function.");
        System.out.println("It is planned for a future update.");

    }

    // 9. (WIP) QUADRATIC INTEGRATION
    static void wipIntegration() {
        System.out.println("9. Quadratic Integration (coming soon)");
        System.out.println("This feature will calculate antiderivatives and possibly definite integrals.");
        System.out.println("It is planned for a future update.");
    } 
}




