import time

def start_timer():
    return time.perf()

def stop_timer(start):
    end=time.perf()
    return round((end-start)*1000,2)