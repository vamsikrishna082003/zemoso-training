#FUNCTIONS
# A function is a block of code that runs when called.
def greet(name):
    return f"Hello, {name}!"

print(greet("Vamsi"))


#  RANGE FUNCTION
# range(start, stop) generates a sequence of numbers.
for i in range(1, 6):
    print(i)


#  LIST
# A list is an ordered, mutable (changeable) collection of items.
# You can add, remove, or update items.

fruits = ["apple", "banana", "mango"]

# List methods
fruits.append("orange")       # Adds item to the end
fruits.insert(1, "grape")     # Inserts at specific index
fruits.remove("banana")       # Removes specified item
popped = fruits.pop()         # Removes last item and returns it
fruits.reverse()              # Reverses the list
fruits.sort()                 # Sorts alphabetically

print("Final list of fruits:", fruits)
print("Popped item:", popped)


#  TUPLE
# A tuple is an ordered, immutable (unchangeable) collection.
# Once created, values cannot be changed.

colors = ("red", "green", "blue", "green")

# Tuple methods
count_green = colors.count("green")  # Counts how many times 'green' appears
index_blue = colors.index("blue")    # Finds the index of 'blue'

print("Tuple:", colors)
print("Count of 'green':", count_green)
print("Index of 'blue':", index_blue)



#  DICTIONARY
# A dictionary stores data in key-value pairs. Keys must be unique.

student = {
    "name": "Vamsi",
    "age": 22,
    "course": "Python"
}

# Dictionary methods
student["age"] = 23                  # Update value
student["email"] = "vamsi@mail.com" # Add new key-value pair
age = student.get("age")            # Safe way to get value
keys = student.keys()               # Returns all keys
values = student.values()           # Returns all values
items = student.items()             # Returns key-value pairs
student.pop("course")               # Removes 'course'

print("Student details:", student)
print("Age:", age)
print("Keys:", keys)
print("Values:", values)
print("Items:", items)


#  SET
# A set is an unordered, mutable collection of unique elements (no duplicates).

numbers = {1, 2, 3, 4, 4, 2}  # Duplicates will be removed automatically

# Set methods
numbers.add(5)  
print(" After 2 Add: ",numbers)             # Add a new item
numbers.update([6, 7]) 
print("After update with 6,7 ",numbers)      # Add multiple items
numbers.discard(3) 
print(" After Discard 3",numbers)            # Remove an item (no error if not present)
numbers.remove(2) 
print("After remove 2 ",numbers)             # Remove an item (raises error if not found)
numbers.pop()  
print("After pop ",numbers)                # Removes an arbitrary item
numbers.clear()              # Removes all items

print("Final set:", numbers)
