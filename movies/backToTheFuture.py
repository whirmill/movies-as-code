from datetime import date

speed_mph = 0
year = date(1985, 10, 26)

while speed_mph < 88:
    speed_mph += 1

year = year.replace(year=1955)  # Great Scott!
