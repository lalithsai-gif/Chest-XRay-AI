import time

def start_timer():
    return time.perf_counter()

def stop_timer(start):
    end=time.perf_counter()
    return round((end-start)*1000,2)