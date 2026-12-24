
#VARIABLES
# Variables are used to store data (like numbers, strings, etc.)
# You can assign a value using '='
name = "Vamsi"
age = 25
is_student = True

print("Name:", name)
print("Age:", age)
print("Student:", is_student)


#STRINGS
# A string is a sequence of characters enclosed in quotes
greeting = "Hello, Python!"
print("Greeting message:", greeting)
print("Length of greeting:", len(greeting))  # You can use len() to find string length


#STRING REPLACE
# The replace() method returns a new string where a specified value is replaced
text = "I love Java"
new_text = text.replace("Java", "Python")
print("Original:", text)
print("After replace:", new_text)


#STRING JOIN
# join() method takes a list of strings and joins them into a single string
words = ["Python", "is", "fun"]
sentence = " ".join(words)  # Joining with space
print("Joined sentence:", sentence)


#STRING FIND
# find() method returns the index of the first occurrence of a substring. Returns -1 if not found.
quote = "Learn Python from scratch"
position = quote.find("Python")
print("Position of 'Python':", position)

not_found = quote.find("Java")
print("Position of 'Java':", not_found)  # Will print -1


#STRING SPLIT
# split() breaks a string into a list using a delimiter (default is space)
data = "apple,banana,mango"
fruits = data.split(",")  # Splitting using comma
print("Fruits list:", fruits)


#RANDOM NUMBERS
# random module is used to generate random numbers
import random

# randint(start, end) returns a random integer between start and end (inclusive)
random_num = random.randint(1, 100)
print("Random number between 1 and 100:", random_num)


