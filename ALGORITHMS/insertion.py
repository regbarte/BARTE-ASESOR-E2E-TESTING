def insertion_sort(arr):
    print(arr)
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        output = f"'{key}'at index {i}"
        
        while j >= 0 and key < arr[j]:
            arr[j + 1] = arr[j]
            j -= 1
         
            output += f"{arr}"
        
        arr[j + 1] = key
        output += f"{arr}"
        
        print(output)

if __name__ == "__main__":
    arr = ['K', 'I', 'M', 'L', 'Y', 'J', 'O', 'H', 'N', 'V', 'E', 'R', 'G', 'A', 'R', 'A']
    insertion_sort(arr)
    print("Sorted:", arr)
