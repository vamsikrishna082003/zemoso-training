#1. sort() — Sort the list
# Create a list of prices
prices = [238.11, 237.81, 238.91]

# Sort the prices in ascending order
prices.sort()  # modifies the list in-place

# Print the sorted list
print("Sorted prices:", prices)

#2. type() — Get the type of object

fam = ["liz", 1.73, "emma", 1.68]
print("Type of fam:", type(fam))  # Output: <class 'list'>

fam2 = [["liz", 1.73], ["emma", 1.68]]
print("Type of fam2:", type(fam2))  # Output: <class 'list'>


#3. append() — Add one element to end

months = ['January', 'February', 'March']

# Append 'April' at the end of the list
months.append('April')

print("Months after append:", months)


#4. extend() — Add multiple elements

x = [1, 2, 3]

# Add multiple values using extend
x.extend([4, 5])

print("List after extend:", x)


#5. index() — Get index of value

months = ['January', 'February', 'March']
prices = [238.11, 237.81, 238.91]

# Get index of 'February'
feb_index = months.index('February')

# Access the price for February using the index
print("February index:", feb_index)
print("Price in February:", prices[feb_index])


#6. max() — Get the maximum value

prices = [159.54, 37.13, 71.17]

# Get the maximum value from the list
price_max = max(prices)

print("Maximum price:", price_max)


#7. min() — Get the minimum value


months = ['January', 'February', 'March']
prices = [238.11, 237.81, 238.91]

# Find the minimum price
min_price = min(prices)

# Get the index of minimum price
min_index = prices.index(min_price)

# Use index to find corresponding month
min_month = months[min_index]

print("Month with lowest price:", min_month)


#8. len() — Length of the list

stock_price_1 = [50.23]
stock_price_2 = [75.14, 85.64, 11.28]

print("Length of stock_price_1:", len(stock_price_1))
print("Length of stock_price_2:", len(stock_price_2))


#9. list() — Convert to list

# Convert tuple to list
stocks = ('238.11', '237.81', '238.91')
print("Converted from tuple:", list(stocks))

# Already a list
stocks_1 = ['238.11', '237.81', '238.91']
print("Original list:", list(stocks_1))

# Empty list
print("Empty list:", list())


#10. cmp() — Compare two lists

# This function is removed in Python 3
# So we create our own cmp function
def cmp(a, b):
    return (a > b) - (a < b)

stock_price_1 = [50.23]
stock_price_2 = [75.14]

# Comparing lists
print("Compare stock_price_1 with stock_price_2:", cmp(stock_price_1, stock_price_2))  # -1
print("Compare stock_price_1 with itself:", cmp(stock_price_1, stock_price_1))         # 0
print("Compare stock_price_2 with stock_price_1:", cmp(stock_price_2, stock_price_1))  # 1


#11. filter() — Filter items using condition

# Function that returns True if price > 350
def filter_price(price):
    return price > 350

item_price = [230, 400, 450, 350, 370]

# Filter list using filter() and custom function
filtered_price = filter(filter_price, item_price)

# Convert filtered result to list
print("Filtered prices (function):", list(filtered_price))



