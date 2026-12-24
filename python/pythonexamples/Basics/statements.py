#1. Assignment Statements
# Assigning values to variables using '='
x = 10  # Integer assignment
name = "Vamsi"  # String assignment
is_active = True  # Boolean assignment

print(x, name, is_active)

#2. Conditional Statements (if, elif, else)
# Conditional execution based on if-elif-else
marks = 85

if marks >= 90:
    print("Grade: A")
elif marks >= 75:
    print("Grade: B")  # This will execute
else:
    print("Grade: C")

#3. Looping Statements (for, while)
#a) for loop example:
# Looping through a list using for
fruits = ["apple", "banana", "mango"]

for fruit in fruits:
    print("I like", fruit)


#b) while loop example:
# Looping using while
count = 0

while count < 3:
    print("Count is:", count)
    count += 1  # increment count by 1

#4. Function Definitions
# Defining a function using def
def greet(name):
    print("Hello,", name)

# Calling the function
greet("Vamsi")


#5. Class Definitions
# Creating a class blueprint
class Car:
    # Constructor to initialize object
    def __init__(self, brand, model):
        self.brand = brand
        self.model = model

    # Method to display car info
    def display(self):
        print(f"Car: {self.brand} {self.model}")

# Creating object of class
my_car = Car("Toyota", "Innova")
my_car.display()


#6. Import Statements
# Importing a built-in module
import math

# Using a function from math module
result = math.sqrt(16)  # Square root of 16 = 4
print("Square root of 16 is", result)


#7. Control Flow Statements (break, continue)
#a) break example:
# Stops the loop when item is found
for num in range(1, 6):
    if num == 3:
        break  # Exit loop when num is 3
    print("Number:", num)


#b) continue example:
# Skips number 3 in the loop
for num in range(1, 6):
    if num == 3:
        continue  # Skip the rest of this iteration
    print("Number:", num)



