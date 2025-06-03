
from termcolor import colored

def simple_selection_sort(name):
    arr = []
    for char in name:
        if char != ' ':  # correctly check for spaces
            arr.append(char) 
            
    print(f"\nInput: {' '.join(arr)}\n")
    print("─" * 60)  # separator 60 times
    
    for i in range(len(arr)):
        min_idx = i  # initial element is smallest
        for j in range(i + 1, len(arr)):  # moves to the next index
            if arr[j] < arr[min_idx]:  # checks if index j is less than minimum
                min_idx = j  # if true, make the minimum index to j
        
        # swap the found minimum element with the first unsorted element
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
        
        colored_arr = []
        for idx, char in enumerate(arr):
            if idx == i:
                colored_arr.append(colored(char, 'red'))
            elif idx == min_idx:
                colored_arr.append(colored(char, 'green'))
            else:
                colored_arr.append(char)

        print(f"{i + 1:<2} {min_idx:<2} {' '.join(colored_arr)}")
        print("─" * 60)
    
    print(f"\nFinal Output: {' '.join(arr)}\n")

name = input("Enter a string to sort: ")
simple_selection_sort(name.upper())