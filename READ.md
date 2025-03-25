# PROBLEM SOLVING ASSIGNMENT: Course Scheduling System

## Problem Statement
Priya is a member of the training department of a company who has to prepare a training plan that consists of different courses. Some of these courses require prerequisite courses to be completed. The goal is to prepare a training plan such that all the courses are included in the correct order, ensuring a smooth learning track.

## 1. Problem Identification
- The objective is to determine a valid sequence for completing courses based on prerequisites.
- Certain courses require prior completion of others, creating dependencies that must be managed.
- The system should detect circular dependencies to avoid invalid course sequences.
- The final course schedule should be well-structured and easily interpretable.

## 2. Decomposition
- Identify and list all courses along with their prerequisite relationships.
- Represent courses as nodes and dependencies as directed edges in a graph.
- Detect cycles in the dependency structure to determine if scheduling is possible.
- Apply topological sorting to generate a valid course order.

## 3. Pattern Recognition
- The problem maps to a graph traversal scenario.
- The courses and their prerequisites form a Directed Acyclic Graph (DAG).
- Topological sorting is the ideal approach for determining a valid order of courses.
- If a cycle exists in the graph, no valid course order can be created, making scheduling impossible.

## 4. Abstraction
- Represent courses and prerequisites as a Directed Acyclic Graph (DAG) with nodes as courses and edges as dependencies.
- Use topological sorting to determine a valid order for completing courses.
- Detect and handle cycles, as they indicate an impossible scheduling scenario.
- Generate a clear, structured course sequence to ensure smooth learning progression.

## Algorithm
### Step 1: Input Handling
- Take input for `N` (number of courses) and prerequisite pairs (edges in the graph).

### Step 2: Graph Representation
- Build an adjacency list from the prerequisites.
- Maintain an in-degree array (tracks how many prerequisites each course has).

### Step 3: Identify Courses with No Prerequisites
- Add all courses with in-degree = 0 to a queue (they can be taken first).

### Step 4: Process Courses (Topological Sorting)
- Remove a course from the queue and add it to the schedule.
- Reduce the in-degree of its dependent courses.
- If a course’s in-degree becomes 0, add it to the queue.

### Step 5: Cycle Detection
- If all courses are not processed, a cycle exists, and scheduling is impossible.

### Step 6: Output Course Order
- If a valid order exists, print the sequence; otherwise, report an error.

