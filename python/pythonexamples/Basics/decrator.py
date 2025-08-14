# Step 1: Normal division function
def div(a, b):
    print(a / b)

# Step 2: A wrapper (decorator function) that adds logic
def smart_div(func):
    def inner(a, b):
        # Swap if a < b so that we divide larger by smaller
        if a < b:
            a, b = b, a
        return func(a, b)  # Call the original function
    return inner

# Step 3: Apply the wrapper manually instead of using @decorator
div = smart_div(div)  # Manual decoration

# Step 4: Test the function
div(2, 4)  # Output: 2.0  (because it swaps to 4 / 2)




# def smart_div(func):
#     def inner(a, b):
#         if a < b:
#             a, b = b, a
#         return func(a, b)
#     return inner

# @smart_div
# def div(a, b):
#     print(a / b)

# div(2, 4)  # Output: 2.0
