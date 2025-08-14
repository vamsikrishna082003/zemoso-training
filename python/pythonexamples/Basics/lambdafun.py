#1.
# def square(a,b):
#     return a+b


square = lambda a,b : a+b

result = square(2,3)
print(result)

#2.
from functools import reduce
# def is_even(n):
#     return n%2==0
# def update(n):
#     return n+n
# def sum(a,b):
#     return a+b
nums = [3,6,2,8,3,9,5,15,4,6]

evens = list(filter(lambda n : n%2==0,nums))

doubles = list(map(lambda n:n+n,evens))

total = reduce(lambda a,b:a+b,doubles)
print(evens)

print(doubles)

print(total)