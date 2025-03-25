from collections import deque

def course_schedule(n, prerequisites):
    # Initialize graph structures
    adj_list = {i: [] for i in range(n)}
    in_degree = {i: 0 for i in range(n)}

    # Build the graph
    for course, prereq in prerequisites:
        adj_list[prereq].append(course)
        in_degree[course] += 1

    # Find courses with no prerequisites
    queue = deque([i for i in range(n) if in_degree[i] == 0])
    order = []

    # Process courses in topological order
    while queue:
        course = queue.popleft()
        order.append(course)

        for neighbor in adj_list[course]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    return order if len(order) == n else "Scheduling not possible (Cycle detected)"

# Get user input
n = int(input("Enter the number of courses: "))
m = int(input("Enter the number of prerequisite pairs: "))

prerequisites = []
print("Enter prerequisite pairs (course prerequisite):")
for _ in range(m):
    while True:
        try:
            course, prereq = map(int, input().split())
            if 0 <= course < n and 0 <= prereq < n:
                prerequisites.append((course, prereq))
                break  # Exit loop if input is valid
            else:
                print(f"Invalid input: Course numbers must be between 0 and {n-1}. Please re-enter.")
        except ValueError:
            print("Invalid input. Please enter two valid integers.")

print("\nCourse Schedule Order:", course_schedule(n, prerequisites))
