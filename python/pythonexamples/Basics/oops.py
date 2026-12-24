#  CLASS
# A class is a blueprint for creating objects.
class Car:
    def drive(self):
        print("Car is driving.")

my_car = Car()  # Creating an object
my_car.drive()


#  CONSTRUCTOR
# A constructor is a special method called automatically when an object is created.
class Person:
    def __init__(self, name):
        self.name = name  # Instance variable

    def show(self):
        print("Name:", self.name)

p = Person("Vamsi")
p.show()


#  MODULES
# A module is a separate Python file with functions or classes.
# You can import built-in or custom modules.

import math  # Built-in module

print("Square root of 25:", math.sqrt(25))


#  ABSTRACTION
# Abstraction means hiding complex internal details and showing only essential features.
# We use `abc` module with `@abstractmethod` to create abstract classes.

from abc import ABC, abstractmethod

class Vehicle(ABC):  # Abstract class
    @abstractmethod
    def start_engine(self):
        pass

class Car(Vehicle):  # Concrete class
    def start_engine(self):
        print("Car engine started.")

# Can't create object of abstract class Vehicle
my_car = Car()
my_car.start_engine()


#  POLYMORPHISM
# Polymorphism means "many forms" — same method name behaves differently for different classes.

class Dog:
    def sound(self):
        print("Dog barks")

class Cat:
    def sound(self):
        print("Cat meows")

# Polymorphic behavior
def make_sound(animal):
    animal.sound()

d = Dog()
c = Cat()

make_sound(d)
make_sound(c)


#  ENCAPSULATION
# Encapsulation is bundling data and methods, and restricting direct access using private members.

class BankAccount:
    def __init__(self, balance):
        self.__balance = balance  # Private variable

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount

    def get_balance(self):
        return self.__balance

account = BankAccount(1000)
account.deposit(500)
print("Current balance:", account.get_balance())

# print(account.__balance)  #  Will raise error: AttributeError



#  INHERITANCE
# A class can inherit properties and methods from another class.
class Animal:
    def speak(self):
        print("Animal sound")

class Dog(Animal):  # Dog inherits from Animal
    def bark(self):
        print("Dog barks")

d = Dog()
d.speak()
d.bark()


#  MULTIPLE INHERITANCE
# A class can inherit from multiple parent classes.

class A:
    def method_a(self):
        print("Method from class A")

class B:
    def method_b(self):
        print("Method from class B")

class C(A, B):  # Inherits from both A and B
    def method_c(self):
        print("Method from class C")

obj = C()
obj.method_a()
obj.method_b()
obj.method_c()
