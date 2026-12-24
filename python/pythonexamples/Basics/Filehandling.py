# Step 1: Create and open a file in write mode ('w')
# This will create 'example.txt' if it does not exist
file = open("example.txt", "w")

# Step 2: Write data to the file
file.write("Hello, this is my first file in Python!\n")
file.write("Python will create the file automatically if it doesn't exist.\n")

# Step 3: Close the file
file.close()

# Step 4: Open the file in read mode to verify contents
with open("example.txt", "r") as file:
    content = file.read()
    print("File Contents:\n", content)

