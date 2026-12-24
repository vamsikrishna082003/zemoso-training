#1. Arithmetic Operators
a = 10
b = 3

print(a + b)  # Addition: 10 + 3 = 13
print(a - b)  # Subtraction: 10 - 3 = 7
print(a * b)  # Multiplication: 10 * 3 = 30
print(a / b)  # Division (float): 10 / 3 = 3.333...
print(a % b)  # Modulus (remainder): 10 % 3 = 1
print(a ** b) # Exponentiation: 10^3 = 1000
print(a // b) # Floor Division: 10 // 3 = 3 (removes decimal)


#2. Assignment Operators
x = 5        # Assigns 5 to x
x += 3       # x = x + 3 → x = 8
x -= 2       # x = x - 2 → x = 6
x *= 2       # x = x * 2 → x = 12
x /= 3       # x = x / 3 → x = 4.0
x %= 3       # x = x % 3 → x = 1.0
x **= 2      # x = x ** 2 → x = 1.0
x //= 2      # x = x // 2 → x = 0.0

#3. Comparison Operators (Returns True or False)

a = 10
b = 5

print(a == b)   # False → 10 is not equal to 5
print(a != b)   # True  → 10 is not equal to 5
print(a > b)    # True  → 10 is greater than 5
print(a < b)    # False → 10 is not less than 5
print(a >= 10)  # True  → 10 is greater than or equal to 10
print(b <= 5)   # True  → 5 is less than or equal to 5


#4. Logical Operators
x = True
y = False

print(x and y)  # False → True AND False = False
print(x or y)   # True  → True OR False = True
print(not x)    # False → NOT True = False


# 5. Membership Operators
list1 = [1, 2, 3, 4]

print(2 in list1)      # True  → 2 exists in list
print(5 not in list1)  # True  → 5 does not exist in list

#6. Ternary Operator (Conditional Expression)
a = 10
b = 20

# if a > b, result is "A", else "B"
result = "A" if a > b else "B"
print(result)  # Output: B


# 7. Operator Precedence (How Python decides what to evaluate first)
x = 5 + 3 * 2  # 3*2 = 6 → 5 + 6 = 11
print(x)

x = (5 + 3) * 2  # (5+3) = 8 → 8 * 2 = 16
print(x)


