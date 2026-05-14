from pyhive import hive
from config import *

def get_connection():
    conn = hive.Connection(
        host=HIVE_HOST,
        port=HIVE_PORT,
        username=HIVE_USER,
        auth=HIVE_AUTH
    )
    return conn