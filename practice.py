x = 1
for i in range(-2, 3):
    x += (i + 1) * 2 % 4
    print(x + i)