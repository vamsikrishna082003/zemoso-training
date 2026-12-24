#1.IF STATEMENTS
#if statements are used to perform conditional checks.
#If the condition is True, the indented block runs.

number = 5      #int(input("Enter a number: "))

if number > 0:
    print("It's a positive number.")
elif number < 0:
    print("It's a negative number.")
else:
    print("It's zero.")



#2.FOR LOOPS
#A for loop is used to iterate over a sequence (like a list, string, or range).

print("Printing numbers from 1 to 5 using a for loop:")
for i in range(1, 6):  # range(1, 6) means numbers from 1 to 5
    print(i)


#3.WHILE LOOP
#A while loop keeps executing as long as the condition is True.

count = 1
print("Counting from 1 to 5 using while loop:")
while count <= 5:
    print(count)
    count += 1  # Don't forget to update the condition variable to avoid infinite loop!


