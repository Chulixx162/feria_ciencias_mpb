from rich import print
from time import sleep
import sys
import os

os.system("cls" if os.name == "nt" else "clear")


def printLyrics():
    lines = [
        ("I wanna da-", 0.6),
        ("I wanna dance in the lights", 2),
        ("I wanna ro-", 1.7),
        ("I wanna rock your body", 3),
        ("I wanna go", 1),
        ("I wanna go for a ride", 2.5),
        ("Hop in the music and", 1),
        ("Rock your body", 2),
        ("Rock that body", 1.6),
        ("Come on, Come on", 0.65),
        ("Rock that body", 1),
        ("(Rock your body)", 1),
        ("Rock that body", 1),
        ("Come on, Come on", 1),
        ("Rock that body", 1.5),
    ]

    colors = ["cyan", "green", "yellow", "magenta", "red"]

    for i, (line, total_delay) in enumerate(lines):
        color = colors[i // 3 % len(colors)]
        per_char_delay = total_delay / max(len(line), 1)

        # Escribir letra por letra
        for char in line:
            print(f"[{color}]{char}[/]", end="", flush=True)
            sleep(per_char_delay)
        print()  # Salto de línea al terminar la línea

    print("[bold magenta]¡Gracias por escuchar![/bold magenta]")

printLyrics()
